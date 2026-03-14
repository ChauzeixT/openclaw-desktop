@echo off
chcp 65001 >nul
echo ========================================
echo   OpenClaw Desktop 开机自启配置
echo ========================================
echo.

REM 检查是否以管理员运行
net session >nul 2>&1
if %errorlevel% neq 0 (
    echo [错误] 请以管理员身份运行此脚本
    echo 右键选择"以管理员身份运行"
    pause
    exit /b 1
)

echo [1/2] 创建开机自启任务...

REM 删除旧任务（如果存在）
schtasks /delete /tn "OpenClaw Desktop" /f 2>nul

REM 创建新任务 - 开机启动
schtasks /create /tn "OpenClaw Desktop" ^
    /tr "D:\openclaw_DIY\openclaw-desktop\run.bat" ^
    /sc onlogon ^
    /delay 0000:30 ^
    /f

if %errorlevel% equ 0 (
    echo [OK] 任务创建成功
) else (
    echo [错误] 任务创建失败
    pause
    exit /b 1
)

echo.
echo [2/2] 验证任务...
schtasks /query /tn "OpenClaw Desktop" | findstr "OpenClaw"
if %errorlevel% equ 0 (
    echo [OK] 任务已配置
) else (
    echo [错误] 验证失败
)

echo.
echo ========================================
echo   配置完成！
echo   重启电脑后自动启动 OpenClaw Desktop
echo ========================================
echo.
echo 如需取消自启，请运行:
echo   schtasks /delete /tn "OpenClaw Desktop" /f
echo.
pause
