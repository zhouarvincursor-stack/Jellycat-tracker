@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo 正在启动本地服务（需已安装 Node 或可联网下载 npx 依赖）...
start "plushie-serve" cmd /k "echo 关闭本窗口即停止服务 & npx --yes serve@14 . -l 5173"
timeout /t 2 /nobreak >nul
start "" "http://127.0.0.1:5173"
