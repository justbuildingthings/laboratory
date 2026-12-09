-- The baseline creates no domain tables. Remove only its history entry after
-- all later migrations have been rolled back.
DELETE FROM "_prisma_migrations"
WHERE "migration_name" = '20261209000000_init'
  AND NOT EXISTS (
    SELECT 1 FROM "_prisma_migrations"
    WHERE "migration_name" <> '20261209000000_init'
      AND "rolled_back_at" IS NULL
  );
