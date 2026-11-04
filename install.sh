#!/usr/bin/env sh
# Sherloc installer (POSIX) — mirrors install.ps1.
# Usage: ./install.sh [Codex|Claude|Gemini|Cursor]
set -eu
REPO="$(cd "$(dirname "$0")" && pwd)"
ONLY="${1:-}"
ok() { echo "  $1: OK $2"; }
fail() { echo "  $1: FAILED $2"; exit 1; }

install_skill_dir() {
  dest="$1"
  mkdir -p "$dest"
  cp "$REPO/SKILL.md" "$dest/"
  mkdir -p "$dest/references" "$dest/schemas"
  cp "$REPO/references/"*.md "$dest/references/"
  cp "$REPO/schemas/"*.json "$dest/schemas/"
  head -3 "$dest/SKILL.md" | grep -q "name: sherloc" || fail "$2" "copy"
  ok "$2" "$dest/SKILL.md"
}

echo "--- Sherloc install ---"
[ -z "$ONLY" ] || [ "$ONLY" = Codex ] && {
  mkdir -p "$HOME/.codex/commands"
  if [ -f "$REPO/.codex/commands/sherloc.md" ]; then
    cp "$REPO/.codex/commands/sherloc.md" "$HOME/.codex/commands/"
    ok Codex "$HOME/.codex/commands/sherloc.md"
  else
    echo "  Codex: SKIPPED (run 'node src/build_skill.mjs' first)"
  fi
}
[ -z "$ONLY" ] || [ "$ONLY" = Claude ] && install_skill_dir "$HOME/.claude/skills/sherloc" Claude
[ -z "$ONLY" ] || [ "$ONLY" = Gemini ] && install_skill_dir "$HOME/.gemini/skills/sherloc" Gemini
[ -z "$ONLY" ] || [ "$ONLY" = Cursor ] && {
  mkdir -p "$REPO/.cursor/rules"
  { printf -- '---\nalwaysApply: false\ndescription: Sherloc bounded empirical derivation (standard mode, depth 2 default).\n---\n\n'; cat "$REPO/SKILL.md"; } > "$REPO/.cursor/rules/sherloc.mdc"
  ok Cursor ".cursor/rules/sherloc.mdc"
}
echo "Done. Verify with: node --test tests/"
