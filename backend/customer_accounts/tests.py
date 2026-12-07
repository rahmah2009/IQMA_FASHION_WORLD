from django.core import mail
from django.test import TestCase, override_settings
from rest_framework.test import APIClient


@override_settings(
    EMAIL_BACKEND="django.core.mail.backends.locmem.EmailBackend",
    NEW_ACCOUNT_NOTIFICATION_EMAIL="muhammad.rahmah002@gmail.com",
)
class CustomerRegistrationNotificationTests(TestCase):
    def setUp(self):
        self.client = APIClient()

    def test_registration_sends_notification_to_configured_recipient(self):
        response = self.client.post(
            "/api/auth/register/",
            {
                "username": "new_customer_test",
                "email": "newcustomer@example.com",
                "password": "SecureTestPass!829",
                "password_confirm": "SecureTestPass!829",
            },
            format="json",
        )

        self.assertEqual(response.status_code, 201)
        self.assertEqual(len(mail.outbox), 1)
        message = mail.outbox[0]
        self.assertEqual(message.to, ["muhammad.rahmah002@gmail.com"])
        self.assertIn("new_customer_test", message.body)
        self.assertIn("newcustomer@example.com", message.body)
        self.assertNotIn("SecureTestPass!829", message.body)
        self.assertNotIn(response.data["token"], message.body)
