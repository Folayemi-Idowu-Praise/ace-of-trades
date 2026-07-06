/*
# Create consultation_requests table (single-tenant, no auth)

## Purpose
Stores consultation requests submitted by prospective clients via the
"Ace of Trades" website's "Request Consultation" form. There is no sign-in
flow on this site, so submissions are written by the anon-key client.

## New Tables
- `consultation_requests`
  - `id` (uuid, primary key, auto-generated)
  - `full_name` (text, not null) — the prospect's full name
  - `email` (text, not null) — the prospect's contact email
  - `service_type` (text, not null) — selected service discipline
  - `message` (text, nullable) — optional prospect message / details
  - `status` (text, not null, default 'new') — internal triage state
  - `created_at` (timestamptz, default now()) — submission timestamp

## Security
- Row Level Security ENABLED on `consultation_requests`.
- The site has no authentication; the anon-key client must be able to
  INSERT new consultation requests. Public write access is intentional
  and documented here.
- INSERT allowed for `anon, authenticated` with no ownership constraint
  (any site visitor may submit a request).
- SELECT / UPDATE / DELETE restricted to `authenticated` only, so the
  business owner (signed in via Supabase dashboard / authenticated
  context) can review and manage requests, while anon visitors cannot
  read or alter submitted requests.

## Notes
1. Re-running this migration is safe — all statements are idempotent.
2. `service_type` is a free-text field constrained by the form dropdown
   values (Bespoke Building Maintenance, Elite Cleaning & Detailing,
   Facility & Asset Management, Other). A CHECK constraint enforces the
   allowed values to keep the dataset clean.
3. An index on `created_at` supports chronological sorting in any future
   admin review view.
*/

CREATE TABLE IF NOT EXISTS consultation_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  service_type text NOT NULL CHECK (
    service_type IN (
      'Bespoke Building Maintenance',
      'Elite Cleaning & Detailing',
      'Facility & Asset Management',
      'Other'
    )
  ),
  message text,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE consultation_requests ENABLE ROW LEVEL SECURITY;

-- Allow any site visitor (anon or authenticated) to submit a request.
DROP POLICY IF EXISTS "anon_insert_consultation_requests" ON consultation_requests;
CREATE POLICY "anon_insert_consultation_requests"
ON consultation_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);

-- Allow authenticated owner/staff to review submitted requests.
DROP POLICY IF EXISTS "auth_select_consultation_requests" ON consultation_requests;
CREATE POLICY "auth_select_consultation_requests"
ON consultation_requests FOR SELECT
TO authenticated
USING (true);

-- Allow authenticated owner/staff to update request status.
DROP POLICY IF EXISTS "auth_update_consultation_requests" ON consultation_requests;
CREATE POLICY "auth_update_consultation_requests"
ON consultation_requests FOR UPDATE
TO authenticated
USING (true) WITH CHECK (true);

-- Allow authenticated owner/staff to delete requests.
DROP POLICY IF EXISTS "auth_delete_consultation_requests" ON consultation_requests;
CREATE POLICY "auth_delete_consultation_requests"
ON consultation_requests FOR DELETE
TO authenticated
USING (true);

CREATE INDEX IF NOT EXISTS consultation_requests_created_at_idx
ON consultation_requests (created_at DESC);
