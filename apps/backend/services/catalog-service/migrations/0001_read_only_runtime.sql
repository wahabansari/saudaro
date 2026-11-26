-- The catalog is public marketplace content that only the migrator role (seed, future admin tooling) writes.
-- The runtime role catalog_svc is therefore read-only: bootstrapServiceRoles grants DML by default, so take it back
-- for the existing tables and for every table the migrator creates later.
REVOKE INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA "catalog" FROM "catalog_svc";
--> statement-breakpoint
ALTER DEFAULT PRIVILEGES FOR ROLE "catalog_migrator" IN SCHEMA "catalog" REVOKE INSERT, UPDATE, DELETE ON TABLES FROM "catalog_svc";
