import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
