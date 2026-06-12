# /sherloc

Run a bounded empirical derivation.

## Method

Break the question into a dependency-aware proof ledger. Start from an `Initial model`, keep `Alternative models` visible, separate `Observation` from `Inference`, and track confidence movement.

Modes:

- `compact`: minimal ledger for small questions.
- `standard`: default dependency-aware investigation.
- `full`: audit-grade investigation with model scorecard, evidence registry, assumption ledger, invariant ledger, experiment queue, dependency impact, reproducibility metadata, and coverage.

Use `n-depth` to bound recursive proof obligations. If no depth is specified, default to depth 2.

Use `Serendipity` as the named pivot when evidence contradicts the active model, reveals a better branch, or exposes a hidden variable.

## Output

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
Dependency graph: (For standard and full modes - Mermaid.js flowchart TD)

Model scorecard:
Evidence registry:
Proof ledger:
1. Claim:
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
   Observation:
   Inference:
   Status:
   Confidence before:
   Confidence after:

Contradiction ledger:
Serendipity ledger:
Assumption ledger:
Invariant ledger:
Experiment queue:
Dependency impact:
Coverage summary:

Conclusion:
Remaining uncertainty:
Failure modes:
Disconfirming evidence:
Next action:
```

## Status

Use only these status labels:

- `Open`
- `Pending`
- `Supports`
- `Contradicts`
- `Falsified`
- `Inconclusive`
- `Assumption`
- `Established`
- `Serendipity`

## Rules

1. Do not skip from model to conclusion.
2. Separate observation from inference.
3. Track dependencies with `Depends on`.
4. Keep alternative models visible until evidence eliminates them.
5. Every major claim needs evidence, a source, a test, a calculation, or an explicit `Assumption` label.
6. Prefer the lowest-cost discriminating test.
7. Use `Execution command` for literal, runnable code/commands on technical claims.
8. Map qualitative confidence: High (>90%), Medium (60-90%), Low (<60%).
9. Respect the requested depth.
10. Mark unexpanded depth-limit claims as `Open`, `Pending`, or `Assumption`.
11. Track contradictions continuously.
12. End with coverage, uncertainty, failure modes, and disconfirming evidence.
13. In `full` mode, assign ids to models, claims, evidence, assumptions, invariants, contradictions, Serendipity events, and experiments.
14. In `full` mode, maintain model scores and a reproducibility trail.
