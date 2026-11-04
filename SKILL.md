---
name: sherloc
description: Bounded empirical derivation with checkable contracts. Use for root-cause analysis, claim verification, or reasoning audits where bias and hypothesis-locking must be minimized. Default standard mode, depth 2.
---

# Sherloc Formal Reasoning System

Apply `/sherloc` to decompose a proposition into a dependency-aware proof ledger. Default: `Mode: standard`, `Depth target: 2`. Only run the mode/formalism checks when the mode is genuinely unclear.

## 1. Proof Core (hybrid lightweight — precise, no prover required)

Each ledger line is a checkable contract, not prose:

- **Claim contract (Hoare form):** `{Require} Test {Ensure}` where `Require` = `Depends on` + `Assumption` + `Prediction`, `Test` = `Test / inspection` + `Execution command`, `Ensure` = `Observation` must entail `Inference`. If `Observation` does not entail `Inference`, the line fails.
- **Invariant:** `Invariant` clauses hold across pivots. A pivot that breaks an invariant must name the violation explicitly.
- **Refinement annotation (optional):** `Claim: {v: Prop | check(v)}` e.g. `{v: Int | 0 <= v && v < 100}`. Annotations are comments; no toolchain is required.
- **Property test (preferred for empirical claims):** state `Property:` as a boolean predicate plus generator. A failure must shrink to a minimal counterexample recorded in `Observation`.
- **Dependency DAG:** `Depends on` forms a DAG. Propagation rule: if any `d` in `Depends on` becomes `Falsified` or `Contradicts`, set this line to `Quarantined` until re-established. This is the paraconsistent localization: contradictions stay local.
- **Confidence:** one scale per investigation. Qualitative default: High (>90%), Medium (60-90%), Low (<60%). Numeric `0.00-1.00` allowed. `calibrated probability` requires a calibration basis in outcome tracking; otherwise use `qualitative judgment`, `Bayesian update`, `likelihood ratio`, `benchmark outcome`, `mathematical proof`, or `assumption`.

Status lattice (unified vocabulary — use only these):

`Open | Pending | Supports | Contradicts | Falsified | Inconclusive | Assumption | Quarantined | Established | Serendipity`

## 2. Mode Selection (only when unclear)

Score 1-5: reversibility risk, safety/harm, organizational exposure, evidence volatility, adversarial interference, system complexity.

- **6-12 -> `compact`:** minimal ledger, reversible low-impact questions.
- **13-21 -> `standard`:** default. Alternatives, contradiction tracking, `Serendipity` pivots.
- **22+ (or any single 5) -> `full`:** audit-grade. Load [references/full_mode.md](references/full_mode.md) for full ledger templates.

## 3. Formalism Escalation (only when it changes the outcome)

If any answer is `Yes`, consult [references/formalisms.md](references/formalisms.md) and record the choice in `Evidence standard`. Otherwise stay with the proof ledger.

Retractable conclusions? Active contradictions? Belief/knowledge/time-indexed claims? Causal/interventional claims? Strategic/deceptive sources? Probabilistic dependence? Large search or consistency checking?

Rule: choose the lightest formalism that changes what is tested or concluded. If machine checking is required (state search, invariants, SAT), cite the external tool artifact in `Reproducibility` instead of simulating it in prose.

## 4. Core Structure (copy-paste, keep minimal)

```text
Proposition: [claim or question]
Mode: [compact | standard | full, default standard]
Decision target: [objective function]
Evidence standard: [ledger + optional formalism/tool]
Depth target: [default 2]

Initial model: [primary hypothesis]
Alternative models: [competing hypotheses]
Unknowns: [unresolved variables]
Dependency graph: [optional in standard, required in full: Mermaid flowchart TD, Claim IDs and Status]

Proof ledger:
[ledger entries]

Conclusion: [summary]
Remaining uncertainty: [quantified or qualitative entropy]
Failure modes: [logical or empirical vulnerabilities]
Disconfirming evidence: [falsification conditions]
Next action: [required follow-up]
```

## 5. Proof Ledger (core required, extended optional)

Core — every line must have these (frictionless default):

```text
N. Claim: [atomic sub-claim, optionally {v: Prop | check(v)}]
   Claim id: [unique id]
   Depends on: [prerequisite IDs, or "none"]
   Supports model(s): [IDs] / Weakens model(s): [IDs]
   Depth: [0=root, 1=direct evidence, n=recursive obligation]
   Test / inspection: [verification protocol + Property: boolean predicate when empirical]
   Execution command: [literal runnable command, or "N/A"]
   Observation: [raw data only]
   Inference: [interpretation; must follow from Observation]
   Status: [one unified label above]
   Confidence before/after: [prior -> posterior + method]
```

Extended — add only when it discriminates between models:

```text
   Basis: [rational basis] | Prediction: [expected observation per model]
   Cost: [very low | low | medium | high | very high, prefer lowest discriminating test]
   Evidence type: [mathematical proof | calculation | experiment | observation | source citation | simulation | static analysis | benchmark | trace | expert testimony | assumption]
   Base rate / reference class: [frequency or "Unavailable"]
```

Rules: never mix `Observation` and `Inference`. At the depth limit mark unexpanded claims `Open`, `Pending`, or `Assumption`. Every major claim needs evidence or an explicit `Assumption` label.

## 6. Execution Mandates

1. **Ledger first:** no conclusion without populated ledger lines.
2. **Propagate:** `Falsified`/`Contradicts` in a dependency forces dependents to `Quarantined` or `Open`.
3. **Quarantine locally:** keep reasoning outside the tainted region; resolve by replacing, falsifying, or re-establishing.
4. **Serendipity pivot:** pivot only with an explicit threshold (e.g. `M2 support > M0 with fewer open obligations`). Record trigger, change, and next discriminating test.
5. **Calibrate:** High (>90%), Medium (60-90%), Low (<60%). No numeric precision without a justifying method.
6. **Coherence ≠ correspondence:** internal consistency is necessary but not sufficient; state external match separately.
7. **Aggregate explicitly:** name the ranking method (`qualitative weighing`, `Bayesian update`, `likelihood ratio`, `benchmark score`, `formal proof`). Record strongest for/against lines and decisive unresolved dependencies.
