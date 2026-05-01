import unittest

from fastapi.testclient import TestClient

import main


class AuthApiTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.client = TestClient(main.app)

    def setUp(self) -> None:
        main.reset_demo_state()

    def test_password_login_success(self) -> None:
        response = self.client.post(
            "/api/auth/login/password",
            json={"account": "demo@wordapp.local", "password": "test123456"},
        )

        self.assertEqual(response.status_code, 200)
        body = response.json()
        self.assertEqual(body["code"], 0)
        self.assertEqual(body["data"]["login_type"], "password")
        self.assertEqual(body["data"]["user"]["phone"], "13800000000")

    def test_password_login_rejects_wrong_password(self) -> None:
        response = self.client.post(
            "/api/auth/login/password",
            json={"account": "demo@wordapp.local", "password": "bad-pass"},
        )

        self.assertEqual(response.status_code, 401)
        self.assertIn("Invalid account or password", response.json()["message"])

    def test_send_code_and_login_for_new_user(self) -> None:
        send_response = self.client.post("/api/auth/send-code", json={"phone": "13900000000"})
        self.assertEqual(send_response.status_code, 200)
        debug_code = send_response.json()["data"]["debug_code"]

        login_response = self.client.post(
            "/api/auth/login/code",
            json={"phone": "13900000000", "code": debug_code},
        )

        self.assertEqual(login_response.status_code, 200)
        body = login_response.json()
        self.assertEqual(body["data"]["login_type"], "code")
        self.assertTrue(body["data"]["is_new_user"])
        self.assertEqual(body["data"]["user"]["nickname"], "User0000")

    def test_send_code_respects_cooldown(self) -> None:
        first_response = self.client.post("/api/auth/send-code", json={"phone": "13900000000"})
        second_response = self.client.post("/api/auth/send-code", json={"phone": "13900000000"})

        self.assertEqual(first_response.status_code, 200)
        self.assertEqual(second_response.status_code, 429)


if __name__ == "__main__":
    unittest.main()
