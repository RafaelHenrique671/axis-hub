#!/usr/bin/env bash
set -euo pipefail

FILES=("index.html" "masteradm.html" "api/config.js")
FAIL=0

check_absent() {
  local label="$1"
  local pattern="$2"
  for f in "${FILES[@]}"; do
    if [[ -f "$f" ]] && grep -Eiq "$pattern" "$f"; then
      echo "FAIL [$label] found in $f"
      FAIL=1
    fi
  done
}

check_absent "fake-demo-buttons" 'data-demo='
check_absent "hardcoded-fake-passwords" 'pass\s*:\s*"(admin|adm[1-9])"'
check_absent "demo-password-hint" 'senha é igual ao usuário'
check_absent "supabase-service-role" 'service_role|sb_secret_'
check_absent "prefilled-personal-email" 'value="[^"]+@gmail\.com"'

if [[ "$FAIL" -ne 0 ]]; then
  echo "Security check FAILED. Remove fake logins, personal emails, or secrets before deploying."
  exit 1
fi

echo "Security check PASSED for: ${FILES[*]}"
