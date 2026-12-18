#!/usr/bin/env python3
"""Python runner and input validator for res-historical-analogy-case-comparison."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "472",
  "slug": "res-historical-analogy-case-comparison",
  "title": "Structured Base-Rate Case Comparison Without False Analogies",
  "description": "Evaluates strategic decisions using structured reference-class forecasting and historical case comparisons while explicitly auditing structural differences to prevent false analogies.",
  "category": "Research, Learning & Critical Thinking",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Focal Situation or Bet",
      "detail": "The current project, market, or strategic scenario being analyzed."
    },
    {
      "field": "Candidate Analogies or Reference Class",
      "detail": "Proposed historical comparisons or the broader category of similar initiatives."
    },
    {
      "field": "Target Outcome Variable",
      "detail": "What you are forecasting (e.g., time to profitability, adoption rate, regulatory outcome, cost overrun)."
    },
    {
      "field": "Key Context Variables",
      "detail": "Macro environment, technology maturity, competitive intensity, and capital availability."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Define the Reference Class",
      "actions": [
        "Specify an objective reference class (e.g., 'enterprise SaaS vertical expansions' or 'urban rail infrastructure projects') with at least 5-10 historical instances.",
        "Include both successes and forgotten failures to avoid survivorship bias."
      ]
    },
    {
      "stepTitle": "Extract Empirical Base Rates",
      "actions": [
        "Document typical outcomes across the reference class (median, range, failure rate, overrun multiple).",
        "Establish the unadjusted outside-view baseline forecast."
      ]
    },
    {
      "stepTitle": "Perform Structural Similarity vs. Disanalogy Audit",
      "actions": [
        "Build a side-by-side comparison matrix across 5-7 structural dimensions (unit economics, distribution, regulation, tech readiness, timing).",
        "Score each dimension as Strong Match, Partial Match, or Critical Disanalogy."
      ]
    },
    {
      "stepTitle": "Adjust Forecast Conservatively",
      "actions": [
        "Adjust from the outside-view baseline only where verifiable structural differences justify it.",
        "Explain why any 'this time is different' claim is backed by hard mechanism changes rather than optimism."
      ]
    },
    {
      "stepTitle": "Document Lessons and Warning Signals",
      "actions": [
        "Extract actionable operational lessons from how historical cases succeeded or failed.",
        "Define early indicators that show whether you are tracking the success or failure trajectory."
      ]
    }
  ],
  "rules": [
    "Survivorship Guardrail: Any reference class containing only famous winners is invalid; include at least 3 failed or stalled peers.",
    "Disanalogy Requirement: Every case comparison must list at least 2 structural differences that weaken the analogy.",
    "Inside-View Restraint: Do not adjust more than 25% away from the reference-class median without explicit causal proof."
  ],
  "pitfalls": [
    "Cherry-picking one famous outlier success ('Apple did it') while ignoring 99 failed attempts.",
    "Comparing eras with fundamentally different distribution economics or regulatory regimes without adjustment.",
    "Using historical analogies as persuasive rhetoric rather than diagnostic tools."
  ],
  "checklist": [
    "Defined reference class including both successes and failures.",
    "Outside-view base-rate summary (median, range, failure rate).",
    "Structural similarity and disanalogy comparison matrix.",
    "Calibrated forecast with early trajectory indicators."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
