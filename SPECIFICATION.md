# /sherloc

`/sherloc` is a general method for bounded empirical derivation.

It breaks a question, claim, system, or argument into a dependency-aware proof ledger. Each line separates what is claimed, what was observed, what is inferred, and how confidence changed.

The method is designed to reduce hypothesis-locking. It starts from an `Initial model`, keeps `Alternative models` visible, requires adversarial pressure on active models, and uses `Serendipity` when evidence changes the path.

## Operating Modes

- `compact`: minimal proof ledger for small questions.
- `standard`: default dependency-aware investigation with alternatives, contradictions, Serendipity, and coverage.
- `full`: high-rigor investigation engine with model scoring, evidence registry, adversarial review, experiment queue, assumption ledger, invariant ledger, dependency impact, process quality, reproducibility metadata, and coverage.

Use `full` when the decision is high-impact, the system is complex, alternatives matter, or the user asks for exhaustive, scientific, formal, audit-grade, or nth-depth investigation.

Use `compact` only when the answer is low-impact, reversible, and does not depend on adversarial evidence, changing evidence, or uncertain likelihoods. Use `standard` when ordinary decision quality matters. Use `full` when a wrong answer would be costly, persistent, public, safety-relevant, or hard to reverse.

Mode selection rubric:

```text
Mode check:
Reversibility risk: 1-5
Safety / harm risk: 1-5
Public or organizational exposure: 1-5
Evidence volatility: 1-5
Adversarial or strategic evidence: 1-5
System complexity: 1-5
Total:
Selected mode:
Reason:
```

As a default: `6-12` suggests `compact`, `13-21` suggests `standard`, and `22+` suggests `full`. A score of `5` on safety, adversarial evidence, or irreversibility is enough to justify `full` even if the total is lower.

## Formal Escalation

`/sherloc` is a ledger and control method, not a replacement for formal logic, probability, or decision theory. When a question has the shape of a known formal problem, use the appropriate textbook framework and record that choice in `Evidence standard`, `Confidence method`, `Variable ledger`, or `Reproducibility`.

- Use non-monotonic or defeasible reasoning when new evidence can retract prior conclusions.
- Use belief revision theory when the investigation must update a belief set after new evidence. AGM-style revision is the default reference point.
- Use paraconsistent handling when contradictions are present but should not collapse the whole investigation. Localize the contradiction, quarantine affected claims, and continue outside the affected dependency region.
- Use epistemic, doxastic, or temporal modal framing when the question depends on who believes or knows what, when they knew it, or how belief changed over time.
- Use structured argumentation when claims attack or defend one another. Dung-style argumentation and ASPIC+ are the default references for attack graphs, defeasible rules, preferences, and acceptability semantics.
- Use Bayesian networks or causal DAGs when probabilistic dependence, conditional independence, intervention, or causal explanation matters.
- Use game-theoretic epistemology when evidence sources are strategic, deceptive, or incentive-driven.
- Use lattice or partial-order framing when evidence is incomplete, ordered by informativeness, or combined from partial states.
- Track computational complexity when consistency checking, graph search, belief revision, or model comparison may become intractable.

Do not over-formalize small questions. Escalate only when the formalism changes what can be concluded, what must be tested, or what failure modes matter.

Formalism check:

```text
Formalism check:
Retractable conclusions?
Active contradictions?
Belief, knowledge, or time-indexed belief?
Causal or interventional claims?
Strategic or deceptive evidence sources?
Probabilistic dependence between variables?
Large search, consistency checking, or graph traversal?
Required formalism:
Reason:
```

If all answers are `No`, stay with the ordinary proof ledger. If any answer is `Yes`, choose the lightest formalism that changes the investigation outcome. If the needed rigor exceeds a text ledger, record the external tool or formal method to use instead of simulating it in prose.

## Truth Target

Internal coherence is necessary but not sufficient. A ledger can be consistent and still wrong.

Every empirical investigation should distinguish:

- `Coherence`: whether the claims, dependencies, and updates are internally consistent.
- `Correspondence`: whether the model matches external reality through observation, experiment, prediction, benchmark, or source verification.

The conclusion should not treat coherence as truth. If correspondence evidence is weak or unavailable, say so directly and lower the coverage score.

## Core Structure

```text
Question:
Mode:
Decision target:
Evidence standard:
Depth target:
Stop condition:
Reproducibility target:

Initial model:
Alternative models:
Unknowns:
Dependency graph: (optional in standard, required in full)

Model scorecard:
Evidence registry:
Proof ledger:
Variable ledger:
Outcome tracking:
Adversarial review:
Contradiction ledger:
Serendipity ledger:
Assumption ledger:
Invariant ledger:
Experiment queue:
Dependency impact:
Process quality:
Reproducibility:
Aggregation note:
Coverage summary:

Conclusion:
Remaining uncertainty:
Failure modes:
Disconfirming evidence:
Next action:
```

## Proof Ledger

The machine-readable contract lives in `schemas/proof-ledger.schema.json` (ledger line) and `schemas/sherloc-output.schema.json` (investigation). Validate JSON outputs with `node src/sherloc_validator.mjs <output.json>`. SKILL.md is the concise source of truth; the `.codex/commands/sherloc.md` command and `sherloc.skill` ZIP are generated from it via `node src/build_skill.mjs` — do not hand-edit them.

Each proof line should use this structure:

```text
N. Claim:
   Claim id:
   Depends on:
   Supports model(s):
   Weakens model(s):
   Depth:
   Basis:
   Prediction:
   Test / inspection:
   Execution command:
   Cost:
   Evidence type:
   Base rate / reference class:
   Confidence method:
   Observation:
   Inference:
   Status:
   Confidence before:
   Confidence after:
```

Do not mix observation and inference. Observations are raw evidence. Inferences are interpretations of evidence.

Use `Execution command` to provide a literal, runnable shell command, script, or query when the evidence is technical (e.g., code analysis, log trace, benchmark). If not applicable, write `N/A`.

Use `Base rate / reference class` for empirical claims about likelihood, frequency, normality, rarity, risk, prevalence, or forecast outcomes. If no defensible reference class is available, write `Unavailable` and explain the consequence in `Inference`.

Use `Confidence method` to state how confidence changed. Acceptable methods are `qualitative judgment`, `calibrated probability`, `Bayesian update`, `likelihood ratio`, `benchmark outcome`, `mathematical proof`, or `assumption`. For high-impact empirical claims, prefer calibrated probability or an explicit likelihood-ratio-style explanation. Do not present numeric confidence as precise unless the method justifies it.

## Variable Ledger

Use a variable ledger when the problem is complex, stateful, algorithmic, mathematical, or design-heavy. Its default purpose is to sketch key variables and domains so claims are not ambiguous. It is not a substitute for a formal specification language.

```text
Variable ledger:
V1:
  Name:
  Concept:
  Type:
  Domain / range:
  Unit:
  Initial value:
  State dependencies:
  Constraints:
  Transition / update rule:
  Observability:
  Linked claims:
```

For systems with changing state, also define:

```text
Optional state sketch:
State variables:
Actions / transitions:
Legal states:
Illegal states:
Objective / utility:
Evaluation function:
Terminal conditions:
Complexity bound:
```

General decomposition pattern:

- `Entities`: the objects, agents, components, or concepts in the system.
- `State variables`: quantities or labels that describe the system at a point in time or under a condition.
- `Parameters`: fixed or externally chosen values that affect behavior.
- `Relations`: dependencies, ordering, containment, attack/support, causation, or equivalence between variables.
- `Constraints`: rules that define valid and invalid states.
- `Transitions`: operations or events that move the system from one state to another.
- `Observations`: measurable or inspectable outputs.
- `Objective / evaluation`: the criterion used to judge success, fit, utility, truth, cost, or risk.
- `Terminal conditions`: states where reasoning, search, or action stops.
- `Complexity bound`: the expected size, branching, tractability, or approximation limit.

Use variables to expose hidden assumptions. If a claim depends on an undefined variable, mark that claim `Open` or `Assumption`.

If the investigation requires machine-checkable transition rules, exhaustive state search, invariant verification, or satisfiability checking, use an external formal tool or modeling language and cite that artifact in `Reproducibility`.

## Dependency Graph

In `full` mode, include a Mermaid.js flowchart to visualize the derivation path. In `standard` mode it is optional — include it when the dependency structure is what discriminates between models.

- **Structure**: `flowchart TD`
- **Nodes**: Claim IDs (e.g., `1`, `2.1`).
- **Edges**: `A --> B` where B `Depends on` A.
- **Styling**: 
  - `Established` / `Supports`: green stroke.
  - `Falsified` / `Contradicts`: red stroke.
  - `Quarantined`: yellow stroke.
  - `Open` / `Pending`: dashed border.

Example:
```mermaid
flowchart TD
    M0[Initial Model] --> 1
    1[Claim 1: Established] --> 1.1[Claim 1.1: Pending]
    style 1 stroke:#0f0
    style 1.1 stroke-dasharray: 5 5
```

## Confidence Calibration

To prevent "confidence inflation" and ensure rigor in qualitative assessments, map `qualitative judgment` to the following subjective probability ranges:

| Label | Subjective Probability | Rationale / Betting Odds |
| :--- | :--- | :--- |
| **High** | > 90% | Virtual certainty. Would bet at 9:1 odds. Supported by direct, reproducible evidence. |
| **Medium** | 60% - 90% | Probable. More likely than not, but significant unknowns or adversarial paths remain. |
| **Low** | < 60% | Speculative. Insufficient evidence or evenly balanced by counter-arguments. |

If an investigation uses a specific probability framework (e.g., Brier-scored forecasts), that framework's definitions override this table.

## Status Labels

- `Open`: plausible but untested.
- `Pending`: a test or inspection has been identified but not completed.
- `Supports`: evidence raises confidence in the claim.
- `Contradicts`: evidence conflicts with the claim.
- `Falsified`: the claim should be abandoned or rewritten.
- `Inconclusive`: the evidence does not decide the claim.
- `Assumption`: necessary but unproven.
- `Quarantined`: locally contradictory, tainted by a contradicted dependency, or unsafe to use until resolved.
- `Established`: sufficiently proven for the decision target.
- `Serendipity`: a pivot caused by contradiction, a better branch, or a hidden variable.

## Evidence Types

Use the most specific applicable type: `mathematical proof`, `calculation`, `experiment`, `observation`, `source citation`, `simulation`, `static analysis`, `benchmark`, `trace`, `expert testimony`, or `assumption`.

## Cost

Use `very low`, `low`, `medium`, `high`, or `very high`. Prefer low-cost tests when they discriminate between models.

## Confidence

Confidence may be qualitative (`low`, `medium`, `high`) or numeric (`0.00` to `1.00`), but one investigation should use one scale consistently.

When using numeric confidence:

- Record the prior or starting confidence for each model.
- State the reason for every material update.
- Keep model confidences comparable across alternatives when they are mutually exclusive.
- Do not update only the favored model; update relevant alternatives too.

When using qualitative confidence, explain what moved the confidence before/after fields. Qualitative labels are acceptable for speed, but they are not calibrated probabilities.

Use `calibrated probability` only when there is a calibration basis, such as past forecast performance, benchmark results, scored predictions, or a known empirical frequency. Otherwise use `qualitative judgment`, `Bayesian update`, or `likelihood ratio` and state the limits.

## Depth

- `Depth 0`: top-level model or claim.
- `Depth 1`: direct evidence, definitions, tests, or reasons.
- `Depth 2`: proof obligations behind depth-1 lines.
- `Depth n`: continue recursively until the requested bound.

If no depth is specified, default to depth 2. At the depth limit, mark unexpanded subclaims as `Open`, `Pending`, or `Assumption`.

## Full Mode Ledgers

### Model Scorecard

```text
Model scorecard:
M0:
  Description:
  Prior confidence:
  Prior rationale:
  Current confidence:
  Update rationale:
  Supporting lines:
  Weakening lines:
  Open obligations:
  Status:
```

Model status: `active`, `weakened`, `falsified`, `merged`, `superseded`, or `unresolved`.

### Evidence Registry

```text
Evidence registry:
E1:
  Type:
  Source / method:
  Date observed:
  Validity period:
  Revision history:
  Observation:
  Reliability:
  Cost:
  Reproducible:
  Linked claims:
```

Reliability: `low`, `medium`, or `high`.

Use `Date observed` and `Validity period` for empirical or source-based evidence. Mathematical proofs and static definitions may use `Timeless unless premises change`. If evidence is stale, superseded, ambiguous, or later clarified, record that in `Revision history` and update affected proof lines through `Dependency impact`.

### Outcome Tracking

Use outcome tracking when claims are forecastable, testable later, or used for calibration.

```text
Outcome tracking:
OT1:
  Claim / forecast:
  Resolution condition:
  Due date / review date:
  Predicted outcome:
  Confidence at prediction:
  Calibration basis:
  Actual outcome:
  Score / error:
  Update required:
```

If a proof line uses `calibrated probability`, include `Calibration basis` here or in the proof line. If no future resolution is possible, do not call the confidence calibrated.

### Adversarial Review

```text
Adversarial review:
AR1:
  Target claim/model:
  Challenge:
  Strongest opposing evidence:
  Missing evidence:
  Alternative explanation:
  Bias risk:
  Result:
  Required update:
```

In `standard` mode, include at least one adversarial challenge against the active model when alternatives are plausible. In `full` mode, adversarially challenge each active model or each major conclusion. The challenge should be the strongest reasonable objection, not a token counterargument.

### Variable Ledger

In `full` mode, include a variable ledger when the investigation concerns a system, algorithm, model, design, state machine, or mathematical structure. In `standard` mode, include only the variables needed to prevent ambiguity.

### Assumption Ledger

```text
Assumption ledger:
AS1:
  Assumption:
  Used by:
  Risk if false:
  How to test:
  Status:
```

### Invariant Ledger

```text
Invariant ledger:
I1:
  Invariant:
  Scope:
  Evidence:
  Violations:
  Status:
```

### Experiment Queue

```text
Experiment queue:
X1:
  Question resolved:
  Test:
  Expected observations by model:
  Cost:
  Risk:
  Priority:
```

### Dependency Impact

```text
Dependency impact:
Changed line:
Affected lines:
Impact:
Quarantined lines:
Required updates:
```

When a claim is contradicted, stale, or based on a failed dependency:

1. Mark the claim `Quarantined` if it cannot yet be resolved.
2. Mark direct dependents `Quarantined` or lower their status to `Open`.
3. Continue reasoning outside the affected dependency region.
4. Resolve by replacing, falsifying, or re-establishing the quarantined claim.

Quarantine is the practical paraconsistent mechanism: contradictions are localized instead of allowing one conflict to invalidate the whole investigation.

### Reproducibility

```text
Reproducibility:
Inputs:
Methods:
Tools:
Versions:
Commands:
Artifacts:
```

## Contradiction Ledger

```text
C1:
Conflicts with:
Observation:
Reason:
Consequence:
```

If a depended-on line fails, mark dependent lines as suspect, open, or falsified.

## Serendipity Ledger

```text
S1:
Triggered by:
Changed from:
Changed to:
Pivot threshold:
Why this follows:
Next discriminating test:
```

Use `Serendipity` when at least one of these is true:

- New evidence contradicts a dependency required by the active model.
- An alternative model now explains the evidence materially better than the current model.
- A hidden variable changes which test is most discriminating.
- The active path remains possible but no longer resolves the decision target efficiently.

The pivot threshold can be qualitative or numeric, but it must be explicit. Examples: `Alternative M2 now has stronger support and fewer open obligations than M0`, or `M2 exceeds M0 by at least 0.15 confidence after E4`.

## Process Quality

```text
Process quality:
PQ1:
  Reasoning risks:
  Bias checks:
  Reviewer / adversary:
  Time spent:
  Interruptions / constraints:
  Confidence in process:
  Required follow-up:
```

Use process quality to make reasoning conditions visible. A complete ledger can still be weak if the process was rushed, one-sided, interrupted, unreviewed, or motivated by a preferred conclusion.

## Coverage Summary

```text
Coverage summary:
Claims established:
Claims supported:
Claims contradicted:
Claims falsified:
Claims open:
Claims assumed:
Unknowns unresolved:
Coverage score:
```

Coverage score is a rough judgment based on the share and importance of established or supported claims relative to unresolved, assumed, contradicted, or falsified claims.

## Aggregation

Do not count proof lines mechanically. Combine evidence by relevance, reliability, independence, depth, and whether it discriminates between models.

```text
Aggregation note:
Method:
Strongest supporting lines:
Strongest weakening lines:
Independent evidence count:
Correlated or duplicate evidence:
Decisive unresolved dependencies:
Reason for final model ranking:
```

Acceptable aggregation methods include `qualitative weighing`, `Bayesian update`, `likelihood ratio`, `argumentation semantics`, `benchmark score`, `causal model comparison`, or `formal proof`. If two investigators could reasonably aggregate the same evidence differently, record that as remaining uncertainty.

## Rules

1. Do not skip from model to conclusion.
2. Separate observation from inference.
3. Track dependencies between claims.
4. Keep alternative models visible until evidence eliminates them.
5. Every major claim needs evidence, a source, a test, a calculation, or an explicit `Assumption` label.
6. Prefer the lowest-cost discriminating test.
7. Respect the requested `n-depth`.
8. Record contradictions as they appear.
9. Actively challenge the leading model with adversarial review when alternatives are plausible.
10. Use a consistent confidence scale and state how confidence changed.
11. Include base rates or reference classes for empirical likelihood claims, or mark them unavailable.
12. Timestamp empirical evidence and update stale or revised evidence through dependency impact.
13. Use `Serendipity` when the investigation changes course, and state the pivot threshold.
14. Check process quality so a complete-looking ledger does not hide weak reasoning.
15. Turn core concepts into variables when the problem is complex, stateful, algorithmic, mathematical, or design-heavy.
16. Escalate to a textbook formalism when the problem requires belief revision, defeasible reasoning, contradiction tolerance, modality, causal structure, strategic evidence, or computational bounds.
17. Separate coherence from correspondence; do not treat an internally consistent ledger as empirical truth.
18. Track outcomes for forecastable claims and do not claim calibration without a calibration basis.
19. Quarantine locally contradictory or dependency-tainted claims until resolved.
20. State how evidence is aggregated into model ranking or final status.
21. End with coverage, uncertainty, failure modes, and disconfirming evidence.
22. In `full` mode, assign ids to models, claims, evidence, variables, assumptions, invariants, contradictions, Serendipity events, adversarial reviews, process checks, outcome checks, and experiments.
23. In `full` mode, update model confidence through the scorecard, not only through individual proof lines.
24. In `full` mode, maintain a reproducibility trail for tools, commands, sources, inputs, and artifacts.

## Agent Prompt

```text
Run /sherloc.

Investigate the question as a bounded empirical derivation. Default to standard mode and depth 2 unless specified.

Start with: Question, Mode, Decision target, Evidence standard, Depth target, Stop condition, Reproducibility target, Initial model, Alternative models, Unknowns.

If mode is standard or full, include a 'Dependency graph:' section using Mermaid.js (flowchart TD) to map the derivation path. Style nodes based on status (green for established, red for falsified).

If mode is unclear, run the mode check. If formalism is unclear, run the formalism check.

Maintain a dependency-aware proof ledger. For each proof line include: Claim id, Depends on, Supports/Weakens model(s), Depth, Basis, Prediction, Test/inspection, Execution command, Cost, Evidence type, Base rate/reference class when relevant, Confidence method, Observation, Inference, Status, Confidence before/after.

Use 'Execution command' to provide runnable code/commands for technical evidence. Use the Confidence Calibration table to map qualitative labels to probabilities (High > 90%, Medium 60-90%, Low < 60%).

Use a variable sketch only when it prevents ambiguity. Use external formal tools when machine-checkable state, invariants, satisfiability, or exhaustive search are required.

Track contradictions, quarantine tainted claims, and propagate dependency impact. Use Serendipity only with an explicit pivot threshold.

Adversarially challenge the leading model when alternatives are plausible. Timestamp empirical evidence. Track outcomes for forecastable claims.

Separate coherence from correspondence. Do not treat a consistent ledger as empirical truth.

State the aggregation method used to rank models or reach final status.

In full mode, include model scorecard, evidence registry, outcome tracking when relevant, adversarial review, assumption ledger, invariant ledger, experiment queue, dependency impact, process quality, reproducibility metadata, aggregation note, and coverage summary.

End with Coverage summary, Conclusion, Remaining uncertainty, Failure modes, Disconfirming evidence, Process quality, and Next action.
```
