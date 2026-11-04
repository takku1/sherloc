# Proof foundations (why this core)

Full mechanized proof (Lean/Rocq, Calculus of Inductive Constructions) gives
the strongest guarantees but the highest agent friction: lemma decomposition,
kernel-checked proofs, slow tactic loops. Sherloc v2 standardizes on the
lightweight end, escalating only when the formalism changes the outcome:

1. **Design by Contract** (Meyer): preconditions, postconditions, invariants
   as plain asserts. Lowest friction, runtime-only, immediate counterexamples.
2. **Property-based testing** (QuickCheck tradition): boolean properties plus
   generators; failures shrink to minimal counterexamples. Probabilistic, not
   exhaustive — the fastest empirical loop.
3. **Hoare logic / refinement types (optional)**: `{P} S {Q}` triples and
   `{v: T | pred}` annotations as comments. Decidable, fast, no toolchain
   required; record the external tool in `Reproducibility` when machine
   checking is genuinely needed.

The retained `references/formalisms.md` catalog (defeasible, AGM revision,
paraconsistent, modal, ASPIC+/Dung, Bayesian/causal, game-theoretic, lattice,
complexity) stays lazy-loaded: consult it only when a formalism check answers
`Yes`, and record the choice in `Evidence standard`.
