"""Regression checks for the selected access rules, using anonymous requests only."""
import json
import os
import urllib.error
import urllib.request
import unittest
import uuid


class SelectedAccessRules(unittest.TestCase):
    def request(self, path, payload=None):
        headers = {"apikey": os.environ["TEST_SUPABASE_KEY"],
                   "Authorization": "Bearer " + os.environ["TEST_SUPABASE_KEY"],
                   "Content-Type": "application/json"}
        request = urllib.request.Request(os.environ["TEST_SUPABASE_URL"] + "/rest/v1/" + path,
                                        data=json.dumps(payload).encode() if payload is not None else None,
                                        headers=headers)
        try:
            with urllib.request.urlopen(request) as response:
                return response.status, json.loads(response.read() or "null")
        except urllib.error.HTTPError as error:
            return error.code, json.loads(error.read())

    def test_visits_cannot_be_inserted_directly(self):
        status, _ = self.request("profile_visits", {"entity_type": "hospital", "entity_id": str(uuid.uuid4()), "visitor_id": str(uuid.uuid4())})
        self.assertGreaterEqual(status, 400)

    def test_visit_action_rejects_unknown_provider(self):
        status, _ = self.request("rpc/record_profile_visit", {"p_entity_type": "hospital", "p_entity_id": str(uuid.uuid4())})
        self.assertGreaterEqual(status, 400)

    def test_guest_cannot_impersonate_consent(self):
        status, _ = self.request("cookie_consents", {"user_id": str(uuid.uuid4()), "session_id": str(uuid.uuid4()), "necessary": True, "analytics": False, "marketing": False})
        self.assertGreaterEqual(status, 400)

    def test_public_clinics_are_verified(self):
        status, rows = self.request("polyclinics?select=id,is_verified")
        self.assertEqual(status, 200)
        self.assertTrue(all(row["is_verified"] is True for row in rows))

    def test_public_medicines_belong_to_verified_pharmacies(self):
        status, pharmacies = self.request("pharmacies?select=id,is_verified")
        self.assertEqual(status, 200)
        verified = {row["id"] for row in pharmacies if row["is_verified"] is True}
        status, medicines = self.request("pharmacy_medicines?select=id,pharmacy_id")
        self.assertEqual(status, 200)
        self.assertTrue(all(row["pharmacy_id"] in verified for row in medicines))

    def test_public_reviews_exclude_patient_identifiers(self):
        status, rows = self.request("rpc/public_doctor_reviews", {"_doctor_id": os.environ["TEST_DOCTOR_ID"]})
        self.assertEqual(status, 200)
        for row in rows:
            self.assertEqual(set(row), {"id", "rating", "review_text", "created_at"})


if __name__ == "__main__":
    unittest.main()