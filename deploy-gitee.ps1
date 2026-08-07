# deploy-gitee.ps1 - Deploy to Gitee Pages (China CDN)
# Usage: Right-click -> PowerShell -> Run
# Or: powershell -ExecutionPolicy Bypass -File deploy-gitee.ps1

$ErrorActionPreference = "Continue"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Deploy to Gitee Pages (China CDN)" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

Set-Location $PSScriptRoot

# Check Git
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "[ERROR] Git not found. Install: https://git-scm.com" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

# Init repo
if (-not (Test-Path ".git")) {
    Write-Host "[1/3] Init Git repo..." -ForegroundColor Yellow
    git init
    git add .
    git commit -m "feat: reverberation v1.0"
} else {
    Write-Host "[1/3] Git repo exists" -ForegroundColor Green
}

Write-Host ""
$username = Read-Host "Enter your Gitee username"
$repoName = Read-Host "Enter repo name (default: reverberation)"
if ([string]::IsNullOrWhiteSpace($repoName)) { $repoName = "reverberation" }

Write-Host ""
Write-Host "[2/3] Push to Gitee..." -ForegroundColor Yellow

git remote remove origin 2>$null
git remote add origin "https://gitee.com/$username/$repoName.git"
git branch -M main
git push -u origin main

if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    Write-Host "[FAIL] Push failed. Possible reasons:" -ForegroundColor Red
    Write-Host "  1. Create repo first: https://gitee.com/projects/new"
    Write-Host "  2. Configure auth: https://gitee.com/help/articles/4188"
    Write-Host "  3. For HTTPS auth, use: https://USERNAME:PASSWORD@gitee.com/..."
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "  Push successful!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps on Gitee:"
Write-Host "  1. Open: https://gitee.com/$username/$repoName/pages"
Write-Host "  2. Select 'main' branch -> '/' directory"
Write-Host "  3. Click Start"
Write-Host ""
Write-Host "Your URL (China CDN):" -ForegroundColor Cyan
Write-Host "  https://$username.gitee.io/$repoName/" -ForegroundColor Yellow
Write-Host ""
Read-Host "Press Enter to exit"
