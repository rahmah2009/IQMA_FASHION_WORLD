from rest_framework.permissions import IsAuthenticated


class IsIQMAAdmin(IsAuthenticated):
    """Allow the owner and explicitly assigned IQMA admins, not ordinary staff."""
    def has_permission(self, request, view):
        user = request.user
        return super().has_permission(request, view) and bool(
            user and user.is_active and (
                user.is_superuser or user.groups.filter(name="IQMA Admins").exists()
            )
        )
