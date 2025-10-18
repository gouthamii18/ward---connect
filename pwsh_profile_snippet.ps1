# PowerShell profile snippet - put this in your PowerShell profile to alias npm to npm.cmd
# Example: Add-Content -Path $PROFILE -Value "`nSet-Alias npm 'C:\Program Files\nodejs\npm.cmd'"

# Alias npm to npm.cmd (prevents ExecutionPolicy errors for the npm.ps1 shim)
try {
    Set-Alias npm 'C:\Program Files\nodejs\npm.cmd' -Scope CurrentUser -Force
} catch {
    Write-Host 'Unable to set alias automatically. Add the following line to your PowerShell profile:' -ForegroundColor Yellow
    Write-Host "Set-Alias npm 'C:\Program Files\nodejs\npm.cmd'" -ForegroundColor Cyan
}
