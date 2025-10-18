<#
dev-windows.ps1
Safe launcher to start the Ward-Connect frontend dev server from PowerShell.
This calls the npm.cmd executable (not the npm.ps1 shim) so it avoids ExecutionPolicy issues.

Usage: run this from the repository root in PowerShell:
  .\dev-windows.ps1

#>

param(
    [string]$project = "Ward-Connect"
)

try {
    $scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
    Push-Location (Join-Path $scriptDir $project)
    Write-Host "Starting dev server in: " (Get-Location)

    # Ensure dependencies are installed (calls npm.cmd which is not blocked by PowerShell)
    & npm.cmd install

    # Run the dev server via npm.cmd
    & npm.cmd run dev
} finally {
    Pop-Location
}
