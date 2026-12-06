import html
import secrets

from django.conf import settings
from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.db import IntegrityError, transaction
from django.db.migrations.recorder import MigrationRecorder
from django.http import HttpResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods


PAGE = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>IQMA — Secure admin setup</title>
<style>
body{font:16px system-ui,sans-serif;background:#f7f3f5;color:#29232a;margin:0;padding:24px}
main{max-width:440px;margin:7vh auto;background:white;padding:28px;border-radius:16px;box-shadow:0 8px 30px #24102012}
h1{font-size:1.4rem}p{line-height:1.5;color:#5d535c}
label{display:block;margin:16px 0 6px;font-weight:600}
input{box-sizing:border-box;width:100%;padding:12px;border:1px solid #cfc5ce;border-radius:8px;font:inherit}
button{margin-top:22px;padding:13px 18px;background:#8d426f;color:white;border:0;border-radius:8px;font:inherit;font-weight:700;width:100%}
small{color:#6d626b}
</style></head>
<body><main><h1>IQMA secure admin setup</h1>
<p>This one-time page creates the first Django superuser. Keep the setup token and password private.</p>
<form method="post" autocomplete="off">
<label for="token">One-time setup token</label><input id="token" name="token" type="password" required autocomplete="off">
<label for="username">Admin username</label><input id="username" name="username" required maxlength="150" autocomplete="username">
<label for="email">Admin email</label><input id="email" name="email" type="email" required autocomplete="email">
<label for="password">Password</label><input id="password" name="password" type="password" required autocomplete="new-password">
<label for="confirm">Confirm password</label><input id="confirm" name="confirm" type="password" required autocomplete="new-password">
<button type="submit">Create admin account</button></form>
<p><small>After successful setup, remove ADMIN_BOOTSTRAP_TOKEN from the Render service environment immediately.</small></p>
</main></body></html>"""


def page(message="", code=200):
    body = PAGE if not message else PAGE.replace(
        "<form method=\"post\"",
        f"<p role=\"alert\">{html.escape(message)}</p><form method=\"post\"",
    )
    response = HttpResponse(body, status=code, content_type="text/html; charset=utf-8")
    response["Cache-Control"] = "no-store, max-age=0"
    response["Pragma"] = "no-cache"
    response["X-Content-Type-Options"] = "nosniff"
    response["X-Frame-Options"] = "DENY"
    response["Content-Security-Policy"] = "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'"
    response["Referrer-Policy"] = "no-referrer"
    return response


@csrf_exempt
@require_http_methods(["GET", "POST"])
def bootstrap_admin(request):
    token = getattr(settings, "ADMIN_BOOTSTRAP_TOKEN", "")
    if not token or len(token) < 32:
        return page("Admin setup is disabled. Configure a strong ADMIN_BOOTSTRAP_TOKEN in Render.", 404)

    User = get_user_model()
    if User.objects.filter(is_superuser=True).exists():
        return page("Admin setup is already closed because a superuser exists.", 410)

    if request.method == "GET":
        return page()

    supplied = request.POST.get("token", "")
    if not secrets.compare_digest(token, supplied):
        return page("The setup token is invalid.", 403)

    username = request.POST.get("username", "").strip()
    email = request.POST.get("email", "").strip()
    password = request.POST.get("password", "")
    confirm = request.POST.get("confirm", "")

    if not username or not email or not password:
        return page("Complete every field.", 400)
    if password != confirm:
        return page("The passwords do not match.", 400)

    candidate = User(username=username, email=email)
    try:
        validate_password(password, user=candidate)
    except ValidationError as exc:
        return page(" ".join(exc.messages), 400)

    try:
        with transaction.atomic():
            # Lock an existing migration row so concurrent first-admin requests
            # serialize even when the superuser table is still empty.
            lock_row = MigrationRecorder.Migration.objects.select_for_update().order_by("id").first()
            if lock_row is None:
                return page("Admin setup is temporarily unavailable. Contact the site administrator.", 503)
            if User.objects.filter(is_superuser=True).exists():
                return page("Admin setup has already been completed.", 410)
            User.objects.create_superuser(username=username, email=email, password=password)
    except IntegrityError:
        return page("That username or email may already be in use. Check the account and try again.", 400)

    return page("Admin account created successfully. Now remove ADMIN_BOOTSTRAP_TOKEN from Render Environment. Do not reuse this setup page.", 200)
