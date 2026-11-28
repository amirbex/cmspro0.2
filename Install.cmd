@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js is not installed. Install Node 24 LTS first. & pause & exit /b 1)
where npm.cmd >nul 2>nul || (echo npm is not available. & pause & exit /b 1)
echo Installing locked dependencies. Internet is required.
call npm ci
if errorlevel 1 (echo Installation failed. Check internet or proxy. & pause & exit /b 1)
echo Installation complete. Run Start.cmd next.
pause
