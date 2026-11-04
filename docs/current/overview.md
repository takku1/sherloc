# Sherloc overview

Sherloc is a formal reasoning system for **bounded empirical derivation**.
An agent decomposes a proposition into a dependency-aware proof ledger where
each line is a checkable contract: `{Require} Test {Ensure}`.

- `Require` = `Depends on` + assumptions + prediction.
- `Test` = verification protocol + literal `Execution command`.
- `Ensure` = `Observation` must entail `Inference`. Otherwise the line fails.

Defaults: `standard` mode, depth 2. Front-loaded scoring is skipped unless the
mode is genuinely unclear. If a dependency is `Falsified` or `Contradicts`,
dependents become `Quarantined` until resolved — contradictions stay local
instead of collapsing the investigation.
