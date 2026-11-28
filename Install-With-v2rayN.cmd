@echo off
setlocal
cd /d "%~dp0"
set "HTTP_PROXY=http://127.0.0.1:10808"
set "HTTPS_PROXY=http://127.0.0.1:10808"
set "NO_PROXY=localhost,127.0.0.1"
set "npm_config_proxy=http://127.0.0.1:10808"
set "npm_config_https_proxy=http://127.0.0.1:10808"
set "NODE_USE_ENV_PROXY=1"
call Install.cmd
