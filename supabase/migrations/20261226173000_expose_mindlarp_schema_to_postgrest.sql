-- Expose the canonical billing schema to trusted PostgREST server clients.
-- Keep existing API schemas and add mindlarp.
ALTER ROLE authenticator SET pgrst.db_schemas = 'public, graphql_public, chat, mindlarp';
NOTIFY pgrst, 'reload config';
