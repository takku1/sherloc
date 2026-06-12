# Full Mode Ledgers

When the Mode Selection Rubric scores 22+ (or a 5 in safety, adversarial evidence, or irreversibility), use `full` mode. Inject these specific ledgers into the Core Structure before the Proof Ledger.

## Variable Ledger
Use when the problem is complex, stateful, algorithmic, mathematical, or design-heavy. Its default purpose is to sketch key variables and domains so claims are not ambiguous.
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

If the investigation requires machine-checkable transition rules, exhaustive state search, invariant verification, or satisfiability checking, use an external formal tool or modeling language and cite that artifact in `Reproducibility`.

## Model Scorecard
Tracks the evolving confidence of each competing model. Update model confidence through the scorecard, not only through individual proof lines.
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
  Status: [active | weakened | falsified | merged | superseded | unresolved]
```

## Evidence Registry
Tracks external sources, validity periods, and reproducibility.
```text
Evidence registry:
E1:
  Type:
  Source / method:
  Date observed:
  Validity period:
  Revision history:
  Observation:
  Reliability: [low | medium | high]
  Cost:
  Reproducible:
  Linked claims:
```

## Outcome Tracking
Use when claims are forecastable, testable later, or used for calibration. Do not call a probability calibrated without a calibration basis.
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

## Adversarial Review
Actively challenge each active model or each major conclusion with the strongest reasonable objection, not a token counterargument.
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

## Additional Required Ledgers for Full Mode

Include these sections in your response to track process and edge cases:

```text
Assumption ledger:
AS1:
  Assumption:
  Used by:
  Risk if false:

Invariant ledger:
I1:
  Invariant:
  Scope:
  Violations:

Dependency impact:
Changed line:
Affected lines:
Impact:
Quarantined lines:
Required updates:

Aggregation note:
Method:
Strongest supporting lines:
Strongest weakening lines:
Independent evidence count:
Correlated or duplicate evidence:
Decisive unresolved dependencies:
Reason for final model ranking:

Process quality:
PQ1:
  Reasoning risks:
  Bias checks:
  Reviewer / adversary:
  Time spent:
  Interruptions / constraints:
  Confidence in process:
  Required follow-up:

Reproducibility:
Inputs:
Methods:
Tools/Commands:
Versions:
Artifacts:

Coverage summary:
Claims established:
Claims supported:
Claims contradicted:
Claims falsified:
Claims open/assumed:
Unknowns unresolved:
Coverage score:
```
