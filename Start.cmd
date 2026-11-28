@echo off
setlocal
cd /d "%~dp0"
if not exist "node_modules\vite\bin\vite.js" (echo Run Install.cmd first. & pause & exit /b 1)
echo Open http://127.0.0.1:5173/ in your browser. Keep this window open.
call npm run dev
pause
