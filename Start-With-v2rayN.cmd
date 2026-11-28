@echo off
setlocal
cd /d "%~dp0"
set "HTTP_PROXY=http://127.0.0.1:10808"
set "HTTPS_PROXY=http://127.0.0.1:10808"
set "NO_PROXY=localhost,127.0.0.1"
set "NODE_USE_ENV_PROXY=1"
call Start.cmd
