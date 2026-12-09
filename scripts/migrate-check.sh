#!/usr/bin/env bash
set -euo pipefail

repo_root=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)
prisma="$repo_root/node_modules/.bin/prisma"
schema="$repo_root/prisma/schema.prisma"

found_migration=false
for migration in "$repo_root"/prisma/migrations/*/migration.sql; do
  if [[ -f "$migration" ]]; then
    found_migration=true
    break
  fi
done
if [[ "$found_migration" != true ]]; then
  echo "No Prisma migrations found" >&2
  exit 1
fi

if [[ ! -x "$prisma" ]]; then
  echo "Prisma is not installed; run npm ci first" >&2
  exit 1
fi

temp_dir=$(mktemp -d)
trap 'rm -rf -- "$temp_dir"' EXIT
export DATABASE_URL="file:$temp_dir/migrate-check.db"

"$prisma" migrate deploy --config "$repo_root/prisma.config.ts"
"$prisma" migrate diff --config "$repo_root/prisma.config.ts" --from-config-datasource --to-schema "$schema" --exit-code
