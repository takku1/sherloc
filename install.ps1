# Sherloc Installation Script for AI Agents

$ErrorActionPreference = "Stop"

Write-Host "--- Sherloc Setup ---" -ForegroundColor Cyan

$homeDir = [System.Environment]::GetFolderPath("UserProfile")
$currentDir = Get-Location

# 1. Codex Setup
$codexPath = Join-Path $homeDir ".codex\commands"
if (Test-Path $codexPath) {
    Write-Host "[+] Found Codex at $codexPath" -ForegroundColor Green
    $srcCommand = Join-Path $currentDir ".codex\commands\sherloc.md"
    if (Test-Path $srcCommand) {
        Copy-Item $srcCommand $codexPath -Force
        Write-Host "    -> Installed /sherloc command to Codex."
    }
} else {
    Write-Host "[-] Codex directory not found. Skipping Codex setup." -ForegroundColor Yellow
}

# 2. Gemini CLI Setup
$geminiPath = Join-Path $homeDir ".gemini"
if (Test-Path $geminiPath) {
    Write-Host "[+] Found Gemini CLI at $geminiPath" -ForegroundColor Green
    $skillSrc = Join-Path $currentDir "sherloc.skill"
    if (Test-Path $skillSrc) {
        # Assuming Gemini CLI looks for skills in a specific place, 
        # for now we just acknowledge it and suggest manual activation if needed.
        # Often skills are activated via 'gemini activate-skill' or similar.
        Write-Host "    -> Sherloc skill found. Use 'gemini activate-skill sherloc' if applicable."
    }
}

# 3. Cursor / Claude Setup
$cursorPath = Join-Path $homeDir ".cursor"
if (Test-Path $cursorPath) {
    Write-Host "[+] Found Cursor at $cursorPath" -ForegroundColor Green
    Write-Host "    -> Tip: Add the content of SKILL.md to your project's .cursorrules for Claude to use Sherloc."
}

# 4. Credential Check
Write-Host "`n--- Credential Check ---" -ForegroundColor Cyan
Write-Host "Checking for API keys in Windows Credential Manager..."

$creds = cmdkey /list | Select-String "GEMINI_API_KEY|CLAUDE_API_KEY|OPENAI_API_KEY"
if ($creds) {
    Write-Host "[+] Found existing credentials:" -ForegroundColor Green
    $creds | ForEach-Object { Write-Host "    $($_.ToString().Trim())" }
} else {
    Write-Host "[-] No specific AI API keys found in Windows Credentials." -ForegroundColor Yellow
    Write-Host "    You can add one using: cmdkey /add:GEMINI_API_KEY /user:YOUR_NAME /pass:YOUR_KEY"
}

Write-Host "`nSetup Complete. Happy Auditing with Sherloc!" -ForegroundColor Cyan
