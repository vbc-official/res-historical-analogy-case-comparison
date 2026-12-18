#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="472"
SKILL_SLUG="res-historical-analogy-case-comparison"
REPO_URL="https://github.com/vbc-official/res-historical-analogy-case-comparison.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Focal Situation or Bet" "The current project, market, or strategic scenario being analyzed."
  printf '  - %s: %s\n' "Candidate Analogies or Reference Class" "Proposed historical comparisons or the broader category of similar initiatives."
  printf '  - %s: %s\n' "Target Outcome Variable" "What you are forecasting (e.g., time to profitability, adoption rate, regulatory outcome, cost overrun)."
  printf '  - %s: %s\n' "Key Context Variables" "Macro environment, technology maturity, competitive intensity, and capital availability."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Defined reference class including both successes and failures."
  printf '%s\n' "2. [ ] Outside-view base-rate summary (median, range, failure rate)."
  printf '%s\n' "3. [ ] Structural similarity and disanalogy comparison matrix."
  printf '%s\n' "4. [ ] Calibrated forecast with early trajectory indicators."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
