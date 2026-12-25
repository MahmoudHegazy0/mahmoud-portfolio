
@echo off
title Mahmoud Hegazy Portfolio
cd /d "%~dp0"
set "PATH=C:\Program Files\nodejs;%PATH%"

where node >nul 2>nul
if errorlevel 1 (
  echo [!] Node.js is not found. Please install Node.js LTS from https://nodejs.org
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo [+] Installing dependencies for the first time...
  call npm.cmd install
)

echo [+] Starting portfolio server...
start "" http://127.0.0.1:5173/mahmoud-portfolio/
call npm.cmd run dev -- --host 127.0.0.1 --port 5173
pause
