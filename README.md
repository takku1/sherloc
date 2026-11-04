# Sherloc

Sherloc is a formal reasoning system for **bounded empirical derivation**. It provides a structured methodology for logical auditing, root-cause analysis, and verification of complex claims while minimizing cognitive bias and hypothesis-locking.

## Core Concepts

- **Proof Ledger**: A dependency-aware log that separates observation (raw data) from inference (interpretation).
- **Multi-Model Evaluation**: Maintains a primary model and competing alternative models simultaneously.
- **Adversarial Pressure**: Actively challenges active models to ensure rigor.
- **Serendipity Pivots**: Formal mechanism for changing direction when empirical evidence invalidates core dependencies.
- **Quarantine**: Localizes contradictions to prevent logical collapse of the entire investigation.

## Operating Modes

Sherloc scales its rigor based on the impact and complexity of the task:

- **Compact**: For low-impact, reversible investigations.
- **Standard**: The default mode for dependency-aware reasoning with alternative models.
- **Full**: Maximum rigor for high-impact, safety-critical, or complex system audits.

## Usage

Sherloc is designed to be used by AI agents (Claude, Gemini, Codex) as a specialized skill or set of instructions.

### Prompting
You can invoke the system by asking an agent to "Run /sherloc" on a specific question or proposition.

## Repository Structure

- `SPECIFICATION.md`: The full technical specification of the Sherloc method.
- `SKILL.md`: The single source of truth (concise skill definition). Defaults: standard mode, depth 2.
- `sherloc.skill`: Generated skill artifact (ZIP of `SKILL.md` + `references/`). Rebuild with `node src/build_skill.mjs`, never hand-edit.
- `.codex/commands/`: Generated command definitions for Codex agents (do not hand-edit).
- `references/`: Detailed documentation on formalisms and full-mode ledgers.

## Installation

`install.ps1` (Windows) and `install.sh` (POSIX) set up Sherloc for Codex, Claude, Gemini, and Cursor with verification. Validate outputs with `node src/sherloc_validator.mjs`; run tests with `node --test tests/`.

```powershell
./install.ps1
```

## License
MIT (or as specified in the repository)
