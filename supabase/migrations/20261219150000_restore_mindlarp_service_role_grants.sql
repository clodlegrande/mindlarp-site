-- Restore the canonical server-side access grants for the MindLarp schema.
-- The base billing_prerequisites migration is absent from the live migration
-- ledger, while later billing migrations created only their own table grants.
-- Keep all browser-facing roles denied; server code uses the service-role key.

grant usage on schema mindlarp to service_role;
revoke all on schema mindlarp from anon, authenticated;

grant all privileges on all tables in schema mindlarp to service_role;
grant all privileges on all sequences in schema mindlarp to service_role;

revoke all privileges on all tables in schema mindlarp from anon, authenticated;
revoke all privileges on all sequences in schema mindlarp from anon, authenticated;

alter default privileges in schema mindlarp
  grant all privileges on tables to service_role;
alter default privileges in schema mindlarp
  grant all privileges on sequences to service_role;
alter default privileges in schema mindlarp
  revoke all privileges on tables from anon, authenticated;
alter default privileges in schema mindlarp
  revoke all privileges on sequences from anon, authenticated;
