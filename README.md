# Structured Base-Rate Case Comparison Without False Analogies (So sánh tình huống lịch sử theo tỷ lệ nền, tránh ngụy biện tương đồng)

> **Category / Danh mục:** Research, Learning & Critical Thinking | **Repository:** `vbc-official/res-historical-analogy-case-comparison` | **License:** MIT

- **EN:** Evaluates strategic decisions using structured reference-class forecasting and historical case comparisons while explicitly auditing structural differences to prevent false analogies.
- **VI:** **So sánh tình huống lịch sử theo tỷ lệ nền, tránh ngụy biện tương đồng** - Đánh giá quyết định chiến lược bằng phương pháp dự báo lớp tham chiếu và đối chiếu các tiền lệ lịch sử, đồng thời kiểm tra khác biệt cấu trúc để tránh suy diễn sai lệch.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Structured Base-Rate Case Comparison Without False Analogies** (**So sánh tình huống lịch sử theo tỷ lệ nền, tránh ngụy biện tương đồng**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Forecasting timelines, adoption curves, or failure risks by comparing against historical precedents.
- Testing whether a popular historical analogy ('We are the Uber of X' or 'This is just like 2008') holds up under scrutiny.
- Combining 'outside view' base rates with 'inside view' specifics.

**Sample Prompts (EN / VI):**
- *"Use `res-historical-analogy-case-comparison` to execute Structured Base-Rate Case Comparison Without False Analogies for my current project."*
- *"Áp dụng skill `res-historical-analogy-case-comparison` (So sánh tình huống lịch sử theo tỷ lệ nền, tránh ngụy biện tương đồng) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Structured Base-Rate Case Comparison Without False Analogies."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Outside View First: Anchor expectations in a broad reference class of comparable cases before adjusting for unique strengths.
- Structural Over Surface Similarity: Match cases on underlying incentives, unit economics, and regulatory physics, not superficial aesthetics.
- Disanalogy Discipline: Every historical comparison must give equal weight to where the analogy *breaks*.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Focal Situation or Bet** | The current project, market, or strategic scenario being analyzed. |
| **Candidate Analogies or Reference Class** | Proposed historical comparisons or the broader category of similar initiatives. |
| **Target Outcome Variable** | What you are forecasting (e.g., time to profitability, adoption rate, regulatory outcome, cost overrun). |
| **Key Context Variables** | Macro environment, technology maturity, competitive intensity, and capital availability. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Focal Situation or Bet": "<The current project, market, or strategic scenar>",
  "Candidate Analogies or Reference Class": "<Proposed historical comparisons or the broader c>",
  "Target Outcome Variable": "<What you are forecasting (e.g., time to profitab>",
  "Key Context Variables": "<Macro environment, technology maturity, competit>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Define the Reference Class
  - Specify an objective reference class (e.g., 'enterprise SaaS vertical expansions' or 'urban rail infrastructure projects') with at least 5-10 historical instances.
  - Include both successes and forgotten failures to avoid survivorship bias.

### Step 2: Extract Empirical Base Rates
  - Document typical outcomes across the reference class (median, range, failure rate, overrun multiple).
  - Establish the unadjusted outside-view baseline forecast.

### Step 3: Perform Structural Similarity vs. Disanalogy Audit
  - Build a side-by-side comparison matrix across 5-7 structural dimensions (unit economics, distribution, regulation, tech readiness, timing).
  - Score each dimension as Strong Match, Partial Match, or Critical Disanalogy.

### Step 4: Adjust Forecast Conservatively
  - Adjust from the outside-view baseline only where verifiable structural differences justify it.
  - Explain why any 'this time is different' claim is backed by hard mechanism changes rather than optimism.

### Step 5: Document Lessons and Warning Signals
  - Extract actionable operational lessons from how historical cases succeeded or failed.
  - Define early indicators that show whether you are tracking the success or failure trajectory.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Survivorship Guardrail: Any reference class containing only famous winners is invalid; include at least 3 failed or stalled peers.
- Disanalogy Requirement: Every case comparison must list at least 2 structural differences that weaken the analogy.
- Inside-View Restraint: Do not adjust more than 25% away from the reference-class median without explicit causal proof.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Cherry-picking one famous outlier success ('Apple did it') while ignoring 99 failed attempts.
- [!] Comparing eras with fundamentally different distribution economics or regulatory regimes without adjustment.
- [!] Using historical analogies as persuasive rhetoric rather than diagnostic tools.

### Verification Checklist
- [ ] Defined reference class including both successes and failures.
- [ ] Outside-view base-rate summary (median, range, failure rate).
- [ ] Structural similarity and disanalogy comparison matrix.
- [ ] Calibrated forecast with early trajectory indicators.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/res-historical-analogy-case-comparison.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\res-historical-analogy-case-comparison` (Windows) or `~/.gemini/config/plugins/res-historical-analogy-case-comparison` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/res-historical-analogy-case-comparison/` into `.agents/skills/res-historical-analogy-case-comparison` or `.claude/skills/res-historical-analogy-case-comparison`.

### Repository Layout / Cấu trúc tệp
```text
res-historical-analogy-case-comparison/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/res-historical-analogy-case-comparison/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
