# deploy-gitee.ps1 - Deploy to Gitee Pages
$ErrorActionPreference = "Continue"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Deploy to Gitee Pages" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

Set-Location $PSScriptRoot

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "[ERROR] Git not found. Install: https://git-scm.com" -ForegroundColor Red
    Read-Host "Press Enter"
    exit 1
}

# Step 1: Ensure on main branch
Write-Host "[1/3] Checking branch..." -ForegroundColor Yellow
$currentBranch = git rev-parse --abbrev-ref HEAD 2>$null
if ($currentBranch -ne "main") {
    Write-Host "  Switching to main..." -ForegroundColor Gray
    git branch -M main
}
Write-Host "  On branch: main" -ForegroundColor Green

# Step 2: Push
Write-Host ""
$username = Read-Host "Enter Gitee username"
$repoName = Read-Host "Enter repo name"
if ([string]::IsNullOrWhiteSpace($repoName)) { $repoName = "reverberation" }

Write-Host ""
Write-Host "[2/3] Pushing to Gitee..." -ForegroundColor Yellow

git remote remove origin 2>$null
git remote add origin "https://gitee.com/$username/$repoName.git"
git push -u origin main

if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    Write-Host "[FAIL] Push failed." -ForegroundColor Red
    Write-Host "  1. Create repo first: https://gitee.com/projects/new"
    Write-Host "  2. For auth, use token: https://gitee.com/profile/personal_access_tokens"
    Write-Host "  3. Or set remote URL with token: https://USERNAME:TOKEN@gitee.com/$username/$repoName.git"
    Read-Host "Press Enter"
    exit 1
}

# Step 3: Pages setup guide
Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "  Push successful!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "[3/3] Enable Gitee Pages (manual steps):" -ForegroundColor Yellow
Write-Host ""
Write-Host "  1. Complete real-name verification first:"
Write-Host "     https://gitee.com/profile/realname"
Write-Host "     (Gitee Pages requires real-name verified account)"
Write-Host ""
Write-Host "  2. After verification, enable Pages:"
Write-Host "     https://gitee.com/$username/$repoName/pages"
Write-Host "     Branch: main, Directory: /"
Write-Host ""
Write-Host "  3. Your URL will be:" -ForegroundColor Cyan
Write-Host "     https://$username.gitee.io/$repoName/" -ForegroundColor Yellow
Write-Host ""
Write-Host "  ALTERNATIVE (no real-name needed):"
Write-Host "  Use cpolar tunnel - see share-tunnel.ps1"
Write-Host "  Download: https://www.cpolar.com"
Write-Host ""
Read-Host "Press Enter"
