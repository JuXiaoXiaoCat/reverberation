@echo off
chcp 65001 >nul
echo ========================================
echo   回响 - 内网穿透部署（临时分享）
echo   适合：给朋友快速体验
echo ========================================
echo.

where ngrok >nul 2>&1
if %errorlevel% neq 0 (
    echo [提示] 未检测到 ngrok，正在下载...
    echo.
    echo 请手动下载 ngrok：
    echo   1. 打开 https://ngrok.com/download
    echo   2. 选择 Windows 64-bit
    echo   3. 解压到本目录
    echo   4. 注册账号获取免费 authtoken
    echo   5. 重新运行此脚本
    echo.
    echo 替代方案 - 使用国内免费穿透工具：
    echo   cpolar: https://www.cpolar.com (国内速度快)
    echo   natapp: https://natapp.cn
    echo.
    pause
    exit /b
)

:: 检查服务器是否启动
curl -s http://localhost:8000 >nul 2>&1
if %errorlevel% neq 0 (
    echo [启动] 本地服务器未运行，正在启动...
    start "" python -m http.server 8000
    timeout /t 2 /nobreak >nul
)

echo [部署] 启动 ngrok 穿透...
ngrok http 8000

echo.
echo ========================================
echo   ngrok 会显示一个公网地址，例如：
echo   https://xxxx-xx-xx-xx.ngrok-free.app
echo   把这个地址发给朋友即可访问！
echo.
echo   注意：免费版每次重启地址会变
echo   如需固定地址，请使用 cpolar（国内服务）
echo ========================================
pause
