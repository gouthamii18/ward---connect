@echo off
rem dev.cmd - launch the Vite dev server using cmd.exe (avoids PowerShell execution policy issues)
echo Starting dev server (this runs npm inside cmd.exe)...
call npm run dev
