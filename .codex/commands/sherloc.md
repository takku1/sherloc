# /sherloc

Run a bounded empirical derivation. Default: standard mode, depth 2.

## Method

Break the question into a dependency-aware proof ledger. Start from an `Initial model`, keep `Alternative models` visible, separate `Observation` from `Inference`, and track confidence movement.

Modes: `compact` (minimal) | `standard` (default) | `full` (audit-grade with scorecard, registries, reproducibility, coverage). Use `n-depth` to bound recursion; default 2.

Each line is a contract `{Require} Test {Ensure}`: `Require` = Depends on + Assumption + Prediction, `Test` = Test/inspection + Execution command, `Ensure` = Observation must entail Inference. Prefer the lowest-cost discriminating test; empirical claims should state a boolean `Property:` with a generator and shrink failures to a minimal counterexample.

Dependency rule: if a prerequisite becomes `Falsified` or `Contradicts`, mark dependents `Quarantined` or `Open` until resolved.

Use `Serendipity` as the named pivot only with an explicit threshold (e.g. alternative now has stronger support with fewer open obligations).

## Output

```text
Question:
Mode: [default standard]
Decision target:
Evidence standard:
Depth target: [default 2]
Stop condition:
Reproducibility target:

Initial model:
Alternative models:
Unknowns:
Dependency graph: [optional in standard, required in full — Mermaid flowchart TD]

Model scorecard:
Evidence registry:
Proof ledger:
1. Claim: [optionally {v: Prop | check(v)}]
   Claim id:
   Depends on:
   Supports model(s):
   Weakens model(s):
   Depth:
   Test / inspection: [incl. Property: when empirical]
   Execution command: [literal runnable command, or N/A]
   Cost: [very low | low | medium | high | very high]
   Evidence type:
   Observation: [raw data]
   Inference: [must follow from Observation]
   Status:
   Confidence before/after: [prior -> posterior + method]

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
- `Quarantined`
- `Established`
- `Serendipity`

## Rules

1. Default standard mode, depth 2 unless specified.
2. Do not skip from model to conclusion; no conclusion without ledger lines.
3. Separate observation from inference.
4. Track dependencies with `Depends on`; propagate failures to `Quarantined`/`Open`.
5. Keep alternative models visible until evidence eliminates them.
6. Every major claim needs evidence or an explicit `Assumption` label.
7. Prefer the lowest-cost discriminating test; give runnable `Execution command` for technical claims.
8. Map qualitative confidence: High (>90%), Medium (60-90%), Low (<60%); no calibrated claim without a basis.
9. Respect the requested depth; mark unexpanded depth-limit claims `Open`/`Pending`/`Assumption`.
10. Track contradictions continuously; quarantine locally, continue outside the tainted region.
11. End with coverage, uncertainty, failure modes, and disconfirming evidence.
12. In `full` mode, assign ids to models, claims, evidence, assumptions, invariants, contradictions, Serendipity events, and experiments; maintain scores and a reproducibility trail.
13. Separate coherence (internal consistency) from correspondence (external match).
14. State the aggregation method used to rank models.

_Generated from SKILL.md — do not hand-edit. See schemas/proof-ledger.schema.json for the machine-readable contract._
