// Canonical list of service disciplines offered on the consultation form.
// Must stay in sync with the `service_type` CHECK constraint in
// supabase/migrations/20260704224918_create_consultation_requests.sql —
// changing this list requires a matching migration.
export const SERVICE_OPTIONS = [
  'Bespoke Building Maintenance',
  'Elite Cleaning & Detailing',
  'Facility & Asset Management',
  'Other',
] as const;

export type ServiceType = (typeof SERVICE_OPTIONS)[number];
