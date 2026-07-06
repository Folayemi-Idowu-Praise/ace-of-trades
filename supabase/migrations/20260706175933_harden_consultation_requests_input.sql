/*
# Harden consultation_requests input constraints

## Purpose
The `consultation_requests` table accepts anonymous inserts (see the prior
migration) with no authentication in front of it. This migration adds
defensive length and format constraints so that endpoint can't be used to
store abusive payloads — multi-megabyte text blobs, empty/whitespace-only
names, or malformed email addresses — without changing who is allowed to
write.

## Changes
- `full_name`: 1-200 characters after trimming surrounding whitespace.
- `email`: 1-254 characters (RFC 5321 practical limit) and must match a
  basic `local@domain.tld` shape.
- `message`: optional, capped at 5,000 characters when present.

## Notes
1. Re-running this migration is safe — each constraint is dropped by name
   before being re-added.
2. `service_type` is unchanged here; its allowed values are defined in the
   original migration and mirrored in src/lib/serviceOptions.ts on the
   frontend. Any change to the allowed set must update both places.
3. This is a defense-in-depth measure only. It does not add rate limiting —
   an anon key inherently allows unlimited request volume, so spam/flood
   protection (honeypot, CAPTCHA, WAF rules) must be handled at the
   application or edge layer.
*/

ALTER TABLE consultation_requests DROP CONSTRAINT IF EXISTS full_name_length_chk;
ALTER TABLE consultation_requests
  ADD CONSTRAINT full_name_length_chk CHECK (char_length(btrim(full_name)) BETWEEN 1 AND 200);

ALTER TABLE consultation_requests DROP CONSTRAINT IF EXISTS email_length_chk;
ALTER TABLE consultation_requests
  ADD CONSTRAINT email_length_chk CHECK (char_length(email) BETWEEN 1 AND 254);

ALTER TABLE consultation_requests DROP CONSTRAINT IF EXISTS email_format_chk;
ALTER TABLE consultation_requests
  ADD CONSTRAINT email_format_chk CHECK (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$');

ALTER TABLE consultation_requests DROP CONSTRAINT IF EXISTS message_length_chk;
ALTER TABLE consultation_requests
  ADD CONSTRAINT message_length_chk CHECK (message IS NULL OR char_length(message) <= 5000);
