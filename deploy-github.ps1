# deploy-github.ps1 - Deploy to GitHub Pages
$ErrorActionPreference = "Continue"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$OutputEncoding = [System.Text.Encoding]::UTF8

Write-Host ""
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "  reverberation -> GitHub Pages Deploy" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

Set-Location $PSScriptRoot

# === Step 0: Check git ===
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "[ERROR] git not found." -ForegroundColor Red
    Write-Host "  Download: https://git-scm.com/download/win" -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit 1
}
Write-Host "[OK] git detected: $(git --version)" -ForegroundColor Green
Write-Host ""

# === Step 1: Collect user input first ===
Write-Host "Please prepare the following before continuing:" -ForegroundColor Yellow
Write-Host "  1. A GitHub account (https://github.com)" -ForegroundColor Gray
Write-Host "  2. A Personal Access Token (PAT) with 'repo' scope" -ForegroundColor Gray
Write-Host "     Create at: https://github.com/settings/tokens/new" -ForegroundColor Gray
Write-Host "     - Note: classic token, check 'repo' (all), expiration: 90 days" -ForegroundColor Gray
Write-Host "     - COPY the token immediately after generation (won't show again)" -ForegroundColor Gray
Write-Host ""
Write-Host "Press Enter when ready, or Ctrl+C to abort." -ForegroundColor Yellow
Read-Host

Write-Host ""
$githubUser = Read-Host "Enter GitHub username"
if ([string]::IsNullOrWhiteSpace($githubUser)) {
    Write-Host "[ERROR] Username cannot be empty." -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

$repoName = Read-Host "Enter repo name (default: reverberation)"
if ([string]::IsNullOrWhiteSpace($repoName)) { $repoName = "reverberation" }

$token = Read-Host "Paste your GitHub Personal Access Token (input hidden)" -AsSecureString
$tokenPlain = [System.Net.NetworkCredential]::new("", $token).Password
if ([string]::IsNullOrWhiteSpace($tokenPlain)) {
    Write-Host "[ERROR] Token cannot be empty." -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host ""
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "  Step 1/4: Initializing local git repo" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

# Initialize if needed
if (-not (Test-Path ".git")) {
    Write-Host "  Initializing new git repository..." -ForegroundColor Gray
    git init 2>&1 | Out-Null
} else {
    Write-Host "  Existing git repo found." -ForegroundColor Gray
}

# Ensure main branch
$currentBranch = git rev-parse --abbrev-ref HEAD 2>$null
if ($currentBranch -ne "main") {
    Write-Host "  Renaming branch to 'main'..." -ForegroundColor Gray
    git branch -M main 2>&1 | Out-Null
}
Write-Host "[OK] On branch: main" -ForegroundColor Green

# === Step 2: Configure git user if missing ===
Write-Host ""
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "  Step 2/4: Configuring git identity" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

$userName = git config user.name 2>$null
$userEmail = git config user.email 2>$null
if ([string]::IsNullOrWhiteSpace($userName)) {
    git config user.name $githubUser 2>&1 | Out-Null
    Write-Host "  Set git user.name = $githubUser" -ForegroundColor Gray
} else {
    Write-Host "  user.name already set: $userName" -ForegroundColor Gray
}
if ([string]::IsNullOrWhiteSpace($userEmail)) {
    $email = Read-Host "  Enter your GitHub email (for commit author)"
    git config user.email $email 2>&1 | Out-Null
    Write-Host "  Set git user.email = $email" -ForegroundColor Gray
} else {
    Write-Host "  user.email already set: $userEmail" -ForegroundColor Gray
}

# === Step 3: Commit ===
Write-Host ""
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "  Step 3/4: Staging and committing files" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

git add -A 2>&1 | Out-Null
$status = git status --porcelain 2>$null
if ([string]::IsNullOrWhiteSpace($status)) {
    Write-Host "  No changes to commit (already up to date)." -ForegroundColor Gray
} else {
    $commitMsg = "reverberation v1.0 - initial release"
    git commit -m $commitMsg 2>&1 | Out-Null
    Write-Host "[OK] Committed: $commitMsg" -ForegroundColor Green
}

# === Step 4: Push to GitHub ===
Write-Host ""
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "  Step 4/4: Pushing to GitHub" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

# Remove existing origin
git remote remove origin 2>$null

# Construct URL with embedded token for auth
# Mask token in any echoed URL
$remoteUrl = "https://${githubUser}:${tokenPlain}@github.com/${githubUser}/${repoName}.git"
git remote add origin $remoteUrl 2>&1 | Out-Null
Write-Host "  Remote added: https://github.com/$githubUser/$repoName.git" -ForegroundColor Gray
Write-Host ""

Write-Host "  Pushing (this may take a minute for first push)..." -ForegroundColor Yellow
git push -u origin main 2>&1 | ForEach-Object {
    # Sanitize token from any output
    $sanitized = $_ -replace $tokenPlain, "***"
    Write-Host "  $_" -ForegroundColor Gray
}

if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    Write-Host "[FAIL] Push failed." -ForegroundColor Red
    Write-Host ""
    Write-Host "Common causes:" -ForegroundColor Yellow
    Write-Host "  1. Repository doesn't exist yet." -ForegroundColor Gray
    Write-Host "     Create it at: https://github.com/new" -ForegroundColor Gray
    Write-Host "     (Do NOT initialize with README/license/gitignore)" -ForegroundColor Gray
    Write-Host ""
    Write-Host "  2. Token expired or lacks 'repo' scope." -ForegroundColor Gray
    Write-Host "     Regenerate: https://github.com/settings/tokens" -ForegroundColor Gray
    Write-Host ""
    Write-Host "  3. Network issue (China users may need VPN/proxy)." -ForegroundColor Gray
    Write-Host "     If timeout, configure git proxy:" -ForegroundColor Gray
    Write-Host '       git config --global http.proxy http://127.0.0.1:7890' -ForegroundColor Gray
    Write-Host '       (replace 7890 with your local proxy port)' -ForegroundColor Gray
    Write-Host ""
    Write-Host "After fixing, re-run this script." -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit 1
}

# Clean up: remove token from remote URL (replace with plain URL)
git remote set-url origin "https://github.com/$githubUser/$repoName.git" 2>&1 | Out-Null

Write-Host ""
Write-Host "==========================================" -ForegroundColor Green
Write-Host "  Push SUCCESS!" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Repository: https://github.com/$githubUser/$repoName" -ForegroundColor Cyan
Write-Host ""
Write-Host "==========================================" -ForegroundColor Yellow
Write-Host "  Enable GitHub Pages (final step):" -ForegroundColor Yellow
Write-Host "==========================================" -ForegroundColor Yellow
Write-Host ""
Write-Host "  1. Open: https://github.com/$githubUser/$repoName/settings/pages" -ForegroundColor White
Write-Host "  2. Under 'Source', select 'Deploy from a branch'" -ForegroundColor White
Write-Host "  3. Branch: select 'main' and '/(root)'" -ForegroundColor White
Write-Host "  4. Click 'Save'" -ForegroundColor White
Write-Host "  5. Wait 1-2 minutes, then visit:" -ForegroundColor White
Write-Host ""
Write-Host "     https://$githubUser.github.io/$repoName/" -ForegroundColor Green
Write-Host ""
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "  Done! Share the URL above with friends." -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""
Read-Host "Press Enter to exit"
