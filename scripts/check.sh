#!/usr/bin/env bash
# The repo's check. The shared roles' gates call this, so it exits non-zero on any failure.
# Run from the repo root: bash scripts/check.sh
set -u
fail=0

# Design-system gate: hex colours, pixel font sizes, imports, lint, format and build.
bash scripts/sc-check-frontend.sh || fail=1

# Tests.
npm run test --silent || { echo "FAIL: npm run test"; fail=1; }

[ $fail -eq 0 ] && echo "check.sh passed."
exit $fail
