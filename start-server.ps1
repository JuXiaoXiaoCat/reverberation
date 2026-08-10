# start-server.ps1 - Start local HTTP server
$ErrorActionPreference = "Continue"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Reverberation - Start Server" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

Set-Location $PSScriptRoot

$port = 8000
$serverStarted = $false

# Try Python
if (Get-Command python -ErrorAction SilentlyContinue) {
    Write-Host "Starting with Python..." -ForegroundColor Yellow
    Write-Host "URL: http://localhost:$port" -ForegroundColor Green
    Write-Host "Press Ctrl+C to stop" -ForegroundColor Gray
    Write-Host ""
    python -m http.server $port
    $serverStarted = $true
}
elseif (Get-Command python3 -ErrorAction SilentlyContinue) {
    Write-Host "Starting with Python3..." -ForegroundColor Yellow
    Write-Host "URL: http://localhost:$port" -ForegroundColor Green
    Write-Host "Press Ctrl+C to stop" -ForegroundColor Gray
    python3 -m http.server $port
    $serverStarted = $true
}
elseif (Get-Command node -ErrorAction SilentlyContinue) {
    Write-Host "Starting with Node.js npx..." -ForegroundColor Yellow
    Write-Host "URL: http://localhost:$port" -ForegroundColor Green
    Write-Host "Press Ctrl+C to stop" -ForegroundColor Gray
    npx http-server -p $port
    $serverStarted = $true
}
else {
    Write-Host "[ERROR] Python or Node.js not found" -ForegroundColor Red
    Write-Host "Install Python: https://python.org"
    Write-Host "Or Install Node.js: https://nodejs.org"
}

if (-not $serverStarted) {
    Read-Host "Press Enter to exit"
}
