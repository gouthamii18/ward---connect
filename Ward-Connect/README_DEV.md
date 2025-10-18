Windows PowerShell may block execution of npm scripts via the npm.ps1 shim due to execution policies.
If you see an error like "npm.ps1 cannot be loaded because running scripts is disabled on this system", use one of the following options:

1) Run the included dev.cmd from the project root (recommended for Windows users):

   dev.cmd

2) Use the provided PowerShell launcher from the repo root (recommended for developers who use PowerShell):

   .\dev-windows.ps1

   This script calls `npm.cmd` (not the PowerShell shim) so it does not require changing execution policy.

3) Run npm via cmd.exe explicitly:

   cmd /c "npm run dev"

4) If you prefer to change PowerShell policy (affects your system):

   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser

Options 1 or 2 are safe and do not modify system policies. The new `dev-windows.ps1` launcher is included at the repository root so other developers who clone the repo can run the dev server from PowerShell without errors.
