#!/usr/bin/env bash
# Frontend design-system gate. Run from the repo root. Exits non-zero with a list of findings.
# Use as a command gate on sc-designer and sc-frontend-dev (on failure: loop),
# and in the script step after the dev step.
set -u
fail=0
report() { echo "FAIL: $1"; echo "$2" | head -20; echo; fail=1; }

src_files=$(git ls-files 'src/*.ts' 'src/*.tsx' 'src/*.css' 2>/dev/null)
[ -z "$src_files" ] && { echo "No tracked files under src/"; exit 1; }
non_theme=$(echo "$src_files" | grep -v '^src/styles/index.css$')

hits=$(echo "$non_theme" | xargs grep -nE '#[0-9a-fA-F]{3,8}\b' 2>/dev/null | grep -vE '^\S+:[0-9]+:\s*(//|\*)')
[ -n "$hits" ] && report "Hex colour outside src/styles/index.css (use a token)" "$hits"

hits=$(echo "$non_theme" | xargs grep -nE 'text-\[[0-9.]+px\]|font-size:\s*[0-9.]+px' 2>/dev/null)
[ -n "$hits" ] && report "Pixel font size (use a type-* role)" "$hits"

hits=$(echo "$src_files" | grep -v '^src/components/' | xargs grep -nE "from ['\"]@axtra-helix/design-system" 2>/dev/null)
[ -n "$hits" ] && report "Design system imported outside src/components/ (use the wrapper)" "$hits"

hits=$(echo "$src_files" | xargs grep -nE '^\s*export default' 2>/dev/null)
[ -n "$hits" ] && report "export default (named exports only)" "$hits"

hits=$(echo "$src_files" | grep -v '^src/lib/api.ts$' | xargs grep -nE '\bfetch\(' 2>/dev/null)
[ -n "$hits" ] && report "fetch() outside src/lib/api.ts" "$hits"

hits=$(echo "$non_theme" | xargs grep -nE '\bdark:' 2>/dev/null)
[ -n "$hits" ] && report "Dark-mode variant (light theme only)" "$hits"

hits=$(node -e 'const p=require("./package.json");for(const k of ["dependencies","devDependencies"])for(const [n,v] of Object.entries(p[k]||{}))if(n!=="@axtra-helix/design-system"&&/^[~^]/.test(v))console.log(n+": "+v)' 2>/dev/null)
[ -n "$hits" ] && report "Unpinned dependency version in package.json" "$hits"

npm run lint --silent || { echo "FAIL: npm run lint"; fail=1; }
npm run format:check --silent || { echo "FAIL: npm run format:check"; fail=1; }
npm run build --silent || { echo "FAIL: npm run build"; fail=1; }

[ $fail -eq 0 ] && echo "Frontend gate passed."
exit $fail
