import { execFileSync, spawnSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { afterEach, describe, expect, it } from "vitest";

const root = process.cwd();
const prisma = join(root, "node_modules/.bin/prisma");
const temporaryDirectories: string[] = [];

function temporaryDirectory(): string {
  const directory = mkdtempSync(join(tmpdir(), "laboratory-migration-test-"));
  temporaryDirectories.push(directory);
  return directory;
}

function isolatedCheckout(): string {
  const directory = temporaryDirectory();
  cpSync(join(root, "prisma"), join(directory, "prisma"), { recursive: true });
  cpSync(join(root, "prisma.config.ts"), join(directory, "prisma.config.ts"));
  cpSync(join(root, "scripts"), join(directory, "scripts"), { recursive: true });
  symlinkSync(join(root, "node_modules"), join(directory, "node_modules"), "dir");
  return directory;
}

afterEach(() => {
  for (const directory of temporaryDirectories.splice(0)) {
    rmSync(directory, { recursive: true, force: true });
  }
});

describe("Prisma migration", () => {
  it("checks a fresh database without modifying the application's database", () => {
    const directory = temporaryDirectory();
    const existingDatabase = join(directory, "existing.db");
    const databaseUrl = `file:${existingDatabase}`;
    execFileSync(prisma, ["db", "execute", "--stdin", "--config", join(root, "prisma.config.ts")], {
      input: "CREATE TABLE sentinel (id INTEGER PRIMARY KEY); INSERT INTO sentinel VALUES (42);",
      env: { ...process.env, DATABASE_URL: databaseUrl },
    });
    const before = readFileSync(existingDatabase);
    const check = spawnSync(join(root, "scripts/migrate-check.sh"), {
      env: { ...process.env, DATABASE_URL: databaseUrl },
      encoding: "utf8",
    });
    expect(check.status, check.stderr).toBe(0);
    expect(readFileSync(existingDatabase)).toEqual(before);
  }, 45_000);

  it("fails when the migration history is missing", () => {
    const directory = isolatedCheckout();
    rmSync(join(directory, "prisma/migrations"), { recursive: true });
    const check = spawnSync(join(directory, "scripts/migrate-check.sh"), { encoding: "utf8" });
    expect(check.status).not.toBe(0);
    expect(check.stderr).toContain("No Prisma migrations found");
  }, 45_000);

  it("fails when the migration history does not match the schema", () => {
    const directory = isolatedCheckout();
    const schema = join(directory, "prisma/schema.prisma");
    const original = readFileSync(schema, "utf8");
    // Change only the throwaway checkout; no application schema is modified.
    writeFileSync(schema, `${original}\nmodel Drift {\n  id Int @id\n}\n`);
    const check = spawnSync(join(directory, "scripts/migrate-check.sh"), { encoding: "utf8" });
    expect(check.status).not.toBe(0);
    expect(`${check.stdout}${check.stderr}`).toContain("Drift");
  }, 45_000);

  it("applies, rolls back, and reapplies the baseline", () => {
    const directory = temporaryDirectory();
    const databaseUrl = `file:${join(directory, "roundtrip.db")}`;
    const env = { ...process.env, DATABASE_URL: databaseUrl };
    const schema = join(root, "prisma/schema.prisma");
    const config = join(root, "prisma.config.ts");
    const deploy = ["migrate", "deploy", "--config", config];
    expect(execFileSync(prisma, deploy, { env, encoding: "utf8" })).toContain("Applying migration");
    execFileSync(prisma, ["db", "execute", "--config", config, "--file", join(root, "prisma/rollbacks/20261209000000_init.sql")], { env });
    expect(execFileSync(prisma, deploy, { env, encoding: "utf8" })).toContain("Applying migration");
    execFileSync(prisma, ["migrate", "diff", "--config", config, "--from-config-datasource", "--to-schema", schema, "--exit-code"], { env });
  }, 45_000);

  it("retains the baseline history when another migration is still recorded", () => {
    const directory = temporaryDirectory();
    const databasePath = join(directory, "guard.db");
    const databaseUrl = `file:${databasePath}`;
    const env = { ...process.env, DATABASE_URL: databaseUrl };
    const config = join(root, "prisma.config.ts");
    execFileSync(prisma, ["migrate", "deploy", "--config", config], { env });
    const db = new DatabaseSync(databasePath);
    try {
      db.exec("INSERT INTO _prisma_migrations (id, checksum, migration_name) VALUES ('later', 'test', 'later_migration')");
      execFileSync(prisma, ["db", "execute", "--config", config, "--file", join(root, "prisma/rollbacks/20261209000000_init.sql")], { env });
      const row = db.prepare("SELECT COUNT(*) AS count FROM _prisma_migrations WHERE migration_name = ?").get("20261209000000_init");
      expect(row?.count).toBe(1);
    } finally {
      db.close();
    }
  }, 45_000);
});
