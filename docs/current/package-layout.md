# Package layout (single source of truth)

- `SKILL.md` — the source. Everything else derives from it.
- `references/` — lazy detail: `formalisms.md`, `full_mode.md`.
- `schemas/` — machine-readable contract: `proof-ledger.schema.json`,
  `sherloc-output.schema.json`.
- `src/` — `sherloc_validator.mjs` (canonical validator, no dependencies),
  `build_skill.mjs` (regenerates the two files below).
- `tests/` — `validator.test.mjs` (`node --test tests/`).
- `.codex/commands/sherloc.md` — **generated**, do not hand-edit.
- `sherloc.skill` — **generated** ZIP of `SKILL.md` + `references/`.
- `SPECIFICATION.md` — normative long-form spec, aligned with SKILL.md.
- `install.ps1` / `install.sh` — verified installs for Codex, Claude, Gemini, Cursor.
- `docs/` — `STATUS.md` (project state) + `current/` (active docs).

Regenerate after any SKILL.md change:

```sh
node src/build_skill.mjs
node --test tests/
```
