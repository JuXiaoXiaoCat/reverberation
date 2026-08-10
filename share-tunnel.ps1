# share-tunnel.ps1 - Share via Ngrok/Cpolar tunnel
$ErrorActionPreference = "Continue"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Share via Tunnel (Temp Sharing)" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

Set-Location $PSScriptRoot

# Check server
try {
    $response = Invoke-WebRequest -Uri "http://localhost:8000" -TimeoutSec 2 -ErrorAction Stop
    Write-Host "[OK] Local server running on port 8000" -ForegroundColor Green
} catch {
    Write-Host "[START] Starting local server..." -ForegroundColor Yellow
    Start-Process python -ArgumentList "-m","http.server","8000" -WorkingDirectory $PSScriptRoot -WindowStyle Hidden
    Start-Sleep -Seconds 2
}

Write-Host ""
Write-Host "Select tunnel tool:"
Write-Host "  1. Ngrok (international)"
Write-Host "  2. Cpolar (China, recommended)"
Write-Host "  3. Natapp (China)"
Write-Host ""
$choice = Read-Host "Enter 1/2/3"

switch ($choice) {
    "1" {
        if (Get-Command ngrok -ErrorAction SilentlyContinue) {
            Write-Host "Starting ngrok..." -ForegroundColor Yellow
            ngrok http 8000
        } else {
            Write-Host "[MISSING] ngrok not installed." -ForegroundColor Red
            Write-Host "Download: https://ngrok.com/download"
            Write-Host "Register and get authtoken: https://ngrok.com"
            Write-Host "Then run: ngrok http 8000"
        }
    }
    "2" {
        if (Get-Command cpolar -ErrorAction SilentlyContinue) {
            Write-Host "Starting cpolar..." -ForegroundColor Yellow
            cpolar http 8000
        } else {
            Write-Host "[MISSING] cpolar not installed." -ForegroundColor Red
            Write-Host "Download: https://www.cpolar.com"
            Write-Host "Register free account"
            Write-Host "Then run: cpolar http 8000"
        }
    }
    "3" {
        if (Get-Command natapp -ErrorAction SilentlyContinue) {
            Write-Host "Starting natapp..." -ForegroundColor Yellow
            natapp -authtoken=YOUR_TOKEN
        } else {
            Write-Host "[MISSING] natapp not installed." -ForegroundColor Red
            Write-Host "Download: https://natapp.cn"
        }
    }
    default {
        Write-Host "Invalid choice." -ForegroundColor Red
    }
}

Write-Host ""
Read-Host "Press Enter to exit"
