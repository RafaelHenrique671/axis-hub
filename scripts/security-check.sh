#!/usr/bin/env bash
set -euo pipefail

CLIENT_FILES=("index.html" "masteradm.html" "redefinir-senha.html")
ALL_FILES=("index.html" "masteradm.html" "redefinir-senha.html" "api/config.js" "api/invite-merchant.js")
FAIL=0

check_absent() {
  local label="$1"
  local pattern="$2"
  shift 2
  for f in "$@"; do
    if [[ -f "$f" ]] && grep -Eiq "$pattern" "$f"; then
      echo "FAIL [$label] found in $f"
      FAIL=1
    fi
  done
}

check_absent "fake-demo-buttons" 'data-demo=' "${CLIENT_FILES[@]}"
check_absent "hardcoded-fake-passwords" 'pass\s*:\s*"(admin|adm[1-9])"' "${CLIENT_FILES[@]}"
check_absent "demo-password-hint" 'senha é igual ao usuário' "${CLIENT_FILES[@]}"
check_absent "client-service-role" 'service_role|sb_secret_' "${CLIENT_FILES[@]}"
check_absent "hardcoded-secret-key" 'sb_secret_[A-Za-z0-9_-]+' "${ALL_FILES[@]}"
check_absent "prefilled-personal-email" 'value="[^"]+@gmail\.com"' "${CLIENT_FILES[@]}"

if [[ "$FAIL" -ne 0 ]]; then
  echo "Security check FAILED. Remove fake logins, personal emails, or secrets before deploying."
  exit 1
fi

echo "Security check PASSED for: ${ALL_FILES[*]}"
