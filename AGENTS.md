# Project rules
- Dashboard analytics use the shared organization-scoped timeseries RPC and realtime refresh, not generated numbers, so displayed activity matches persisted records.
- Public availability uses directory_doctor_slots: verified doctors, actual schedules, Tanzania timezone, and overlap checks; never read private appointments from directory screens.
- Claim approval records insurance_approved receivables, not bank settlement; manual mobile references never mark paid.
- Demo seed activity is persisted and additive per button press; facility seed remains idempotent.
