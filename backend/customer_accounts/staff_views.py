import hashlib
import secrets
from datetime import timedelta

from django.conf import settings
from django.contrib.auth import get_user_model
from django.contrib.auth.models import Group
from django.core.exceptions import ValidationError
from django.core.validators import validate_email
from django.contrib.auth.password_validation import validate_password
from django.db import transaction
from django.utils import timezone
from rest_framework import status
from rest_framework.authtoken.models import Token
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import StaffInvitation


def invitation_payload(item):
    return {
        "id": item.id, "email": item.email, "role": item.role,
        "created_at": item.created_at, "expires_at": item.expires_at,
        "used": item.used_at is not None, "revoked": item.revoked_at is not None,
    }


class SuperAdminOnly(IsAuthenticated):
    def has_permission(self, request, view):
        return super().has_permission(request, view) and bool(
            request.user and request.user.is_active and request.user.is_superuser
        )


class StaffManagementView(APIView):
    permission_classes = [SuperAdminOnly]

    def get(self, request):
        User = get_user_model()
        staff = User.objects.filter(is_staff=True).order_by("username")
        return Response({
            "staff": [{
                "id": user.id, "username": user.username, "email": user.email,
                "is_active": user.is_active, "is_superuser": user.is_superuser,
                "role": "owner" if user.is_superuser else ("admin" if user.groups.filter(name="IQMA Admins").exists() else "staff"),
                "date_joined": user.date_joined,
            } for user in staff],
            "invitations": [invitation_payload(item) for item in StaffInvitation.objects.all()[:50]],
        })

    def post(self, request):
        email = str(request.data.get("email", "")).strip().lower()
        role = str(request.data.get("role", "staff")).strip().lower()
        if role not in {"owner", "admin", "staff"}:
            return Response({"detail": "Choose a valid staff role."}, status=status.HTTP_400_BAD_REQUEST)
        try:
            validate_email(email)
        except ValidationError:
            return Response({"detail": "Enter a valid email address."}, status=status.HTTP_400_BAD_REQUEST)

        raw_token = secrets.token_urlsafe(40)
        invitation = StaffInvitation.objects.create(
            email=email, role=role,
            token_hash=hashlib.sha256(raw_token.encode()).hexdigest(),
            created_by=request.user,
            expires_at=timezone.now() + timedelta(hours=48),
        )
        frontend = getattr(settings, "IQMA_FRONTEND_URL", "https://iqma-fashion-world.vercel.app").rstrip("/")
        return Response({
            "invitation": invitation_payload(invitation),
            "invite_url": f"{frontend}/staff/accept-invite?token={raw_token}",
            "message": "Invitation created. Share this private link; it expires in 48 hours and can be used once.",
        }, status=status.HTTP_201_CREATED)


class StaffInvitationRevokeView(APIView):
    permission_classes = [SuperAdminOnly]

    def post(self, request, pk):
        item = StaffInvitation.objects.filter(pk=pk, used_at__isnull=True, revoked_at__isnull=True).first()
        if not item:
            return Response({"detail": "Active invitation not found."}, status=status.HTTP_404_NOT_FOUND)
        item.revoked_at = timezone.now()
        item.save(update_fields=["revoked_at"])
        return Response({"message": "Invitation revoked."})


class StaffAccountStatusView(APIView):
    permission_classes = [SuperAdminOnly]

    def patch(self, request, pk):
        User = get_user_model()
        target = User.objects.filter(pk=pk, is_staff=True).first()
        if not target:
            return Response({"detail": "Staff account not found."}, status=status.HTTP_404_NOT_FOUND)
        if target.pk == request.user.pk:
            return Response({"detail": "You cannot deactivate your own account here."}, status=status.HTTP_400_BAD_REQUEST)
        active = request.data.get("is_active")
        if not isinstance(active, bool):
            return Response({"detail": "is_active must be true or false."}, status=status.HTTP_400_BAD_REQUEST)
        if target.is_superuser and not active and User.objects.filter(is_superuser=True, is_active=True).count() <= 1:
            return Response({"detail": "The last active owner account cannot be deactivated."}, status=status.HTTP_400_BAD_REQUEST)
        target.is_active = active
        target.save(update_fields=["is_active"])
        if not active:
            Token.objects.filter(user=target).delete()
        return Response({"id": target.id, "is_active": target.is_active})


class AcceptStaffInvitationView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        raw_token = str(request.data.get("token", ""))
        username = str(request.data.get("username", "")).strip()
        email = str(request.data.get("email", "")).strip().lower()
        password = request.data.get("password", "")
        confirm = request.data.get("confirm_password", "")
        if not raw_token or not username or not email or not password:
            return Response({"detail": "Complete all required fields."}, status=status.HTTP_400_BAD_REQUEST)
        if password != confirm:
            return Response({"detail": "Passwords do not match."}, status=status.HTTP_400_BAD_REQUEST)

        digest = hashlib.sha256(raw_token.encode()).hexdigest()
        with transaction.atomic():
            item = StaffInvitation.objects.select_for_update().filter(token_hash=digest).first()
            now = timezone.now()
            if not item or item.used_at or item.revoked_at or item.expires_at <= now:
                return Response({"detail": "This invitation is invalid, expired, or already used."}, status=status.HTTP_400_BAD_REQUEST)
            if email.casefold() != item.email.casefold():
                return Response({"detail": "Use the email address this invitation was issued to."}, status=status.HTTP_400_BAD_REQUEST)

            User = get_user_model()
            if User.objects.filter(username=username).exists():
                return Response({"detail": "That username is already taken."}, status=status.HTTP_400_BAD_REQUEST)
            try:
                validate_email(email)
                user = User(
                    username=username, email=email, is_staff=True,
                    is_superuser=item.role == "owner",
                )
                validate_password(password, user=user)
                user.set_password(password)
                user.full_clean(exclude=["last_login"])
            except ValidationError as exc:
                return Response({"detail": " ".join(exc.messages)}, status=status.HTTP_400_BAD_REQUEST)
            user.save()
            if item.role == "admin":
                group, _ = Group.objects.get_or_create(name="IQMA Admins")
                user.groups.add(group)
            elif item.role == "staff":
                group, _ = Group.objects.get_or_create(name="IQMA Staff")
                user.groups.add(group)
            item.used_at = now
            item.save(update_fields=["used_at"])
            token, _ = Token.objects.get_or_create(user=user)

        return Response({
            "message": "Your IQMA staff account has been created. You can now sign in.",
            "token": token.key,
            "user": {
                "id": user.id, "username": user.username, "email": user.email,
                "is_staff": user.is_staff, "is_superuser": user.is_superuser,
                "role": item.role,
            },
        }, status=status.HTTP_201_CREATED)
