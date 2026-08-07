# deploy-github.ps1 - Deploy to GitHub Pages
$ErrorActionPreference = "Continue"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Deploy to GitHub Pages" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

Set-Location $PSScriptRoot

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "[ERROR] Git not found. Install: https://git-scm.com" -ForegroundColor Red
    Read-Host "Press Enter"
    exit 1
}

if (-not (Test-Path ".git")) {
    Write-Host "[1/3] Init Git repo..." -ForegroundColor Yellow
    git init
    git add .
    git commit -m "feat: reverberation v1.0"
} else {
    Write-Host "[1/3] Git repo exists" -ForegroundColor Green
}

Write-Host ""
$username = Read-Host "Enter your GitHub username"
$repoName = Read-Host "Enter repo name (default: reverberation)"
if ([string]::IsNullOrWhiteSpace($repoName)) { $repoName = "reverberation" }

Write-Host ""
Write-Host "[2/3] Push to GitHub..." -ForegroundColor Yellow

git remote remove origin 2>$null
git remote add origin "https://github.com/$username/$repoName.git"
git branch -M main
git push -u origin main

if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    Write-Host "[FAIL] Push failed." -ForegroundColor Red
    Write-Host "  1. Create repo: https://github.com/new"
    Write-Host "  2. Use Personal Access Token: https://github.com/settings/tokens/new"
    Write-Host "  3. Command: git remote set-url origin https://${username}:TOKEN@github.com/$username/$repoName.git"
    Read-Host "Press Enter"
    exit 1
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "  Success!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Next:"
Write-Host "  1. Open: https://github.com/$username/$repoName/settings/pages"
Write-Host "  2. Source: Deploy from a branch"
Write-Host "  3. Branch: main / root"
Write-Host ""
Write-Host "Your URL:" -ForegroundColor Cyan
Write-Host "  https://$username.github.io/$repoName/" -ForegroundColor Yellow
Write-Host ""
Read-Host "Press Enter"
