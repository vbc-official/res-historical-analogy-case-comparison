#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
