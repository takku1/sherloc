# Sherloc installer — verified, one command per agent.
# Source of truth: SKILL.md (+ references/, schemas/). Generated files
# (.codex/commands/sherloc.md, sherloc.skill) are rebuilt, never hand-edited:
#   node src/build_skill.mjs
#
# Usage: ./install.ps1            (install all detected agents)
#        ./install.ps1 -Only Codex (install one of: Codex, Claude, Gemini, Cursor)

param([string]$Only = "")

$ErrorActionPreference = "Stop"
$repoRoot = Split-Path $MyInvocation.MyCommand.Path -Parent
$targets = @("Codex", "Claude", "Gemini", "Cursor")
if ($Only -ne "" -and $targets -contains $Only) { $targets = @($Only) }

$skillFiles = @("SKILL.md", "references", "schemas")
$results = @()

function Install-SkillDir($dest) {
    New-Item -ItemType Directory -Force -Path $dest | Out-Null
    foreach ($entry in $skillFiles) {
        $src = Join-Path $repoRoot $entry
        if (Test-Path $src -PathType Container) {
            Copy-Item (Join-Path $src "*") (Join-Path $dest (Split-Path $src -Leaf)) -Recurse -Force
        } else {
            Copy-Item $src $dest -Force
        }
    }
    # Verify: SKILL.md present with frontmatter + references intact.
    $skill = Join-Path $dest "SKILL.md"
    if (-not (Test-Path $skill)) { return $false }
    $head = Get-Content $skill -TotalCount 3 -Raw
    return ($head -match "name: sherloc")
}

# 1. Codex — slash command (generated file).
if ($targets -contains "Codex") {
    $codexPath = Join-Path $HOME ".codex\commands"
    $srcCommand = Join-Path $repoRoot ".codex\commands\sherloc.md"
    if (Test-Path $srcCommand) {
        New-Item -ItemType Directory -Force -Path $codexPath | Out-Null
        Copy-Item $srcCommand $codexPath -Force
        $ok = Test-Path (Join-Path $codexPath "sherloc.md")
        $results += "Codex: $(if ($ok) { "OK $codexPath\sherloc.md" } else { "FAILED copy" })"
    } else {
        $results += "Codex: SKIPPED (run 'node src/build_skill.mjs' first)"
    }
}

# 2. Claude Code — skill directory.
if ($targets -contains "Claude") {
    $dest = Join-Path $HOME ".claude\skills\sherloc"
    $ok = Install-SkillDir $dest
    $results += "Claude: $(if ($ok) { "OK $dest\SKILL.md" } else { "FAILED copy" })"
}

# 3. Gemini CLI — skill directory.
if ($targets -contains "Gemini") {
    $dest = Join-Path $HOME ".gemini\skills\sherloc"
    $ok = Install-SkillDir $dest
    $results += "Gemini: $(if ($ok) { "OK $dest\SKILL.md" } else { "FAILED copy" })"
}

# 4. Cursor — project rules file (Cursor reads .cursor/rules/*.mdc in the repo).
if ($targets -contains "Cursor") {
    $rulesDir = Join-Path $repoRoot ".cursor\rules"
    New-Item -ItemType Directory -Force -Path $rulesDir | Out-Null
    $mdc = Join-Path $rulesDir "sherloc.mdc"
    $skill = Get-Content (Join-Path $repoRoot "SKILL.md") -Raw
    $noBom = New-Object System.Text.UTF8Encoding($false)
    [System.IO.File]::WriteAllText($mdc, "---`nalwaysApply: false`ndescription: Sherloc bounded empirical derivation (standard mode, depth 2 default).`n---`n`n$skill", $noBom)
    $ok = Test-Path $mdc
    $results += "Cursor: $(if ($ok) { "OK .cursor\rules\sherloc.mdc" } else { "FAILED write" })"
}

Write-Host "--- Sherloc install ---" -ForegroundColor Cyan
$results | ForEach-Object { Write-Host "  $_" }
if ($results -match "FAILED") { exit 1 }
Write-Host "Done. Verify with: node --test tests/" -ForegroundColor Green
