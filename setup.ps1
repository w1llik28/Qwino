$ErrorActionPreference = 'Stop'
$Project = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $Project

function Find-NodePackageManager {
    $npmCmd = Get-Command npm.cmd -ErrorAction SilentlyContinue
    if ($npmCmd) { return $npmCmd.Source }
    $candidates = @(
        "$env:ProgramFiles\nodejs\npm.cmd",
        "$env:LOCALAPPDATA\Programs\nodejs\npm.cmd"
    )
    foreach ($candidate in $candidates) { if (Test-Path $candidate) { return $candidate } }
    return $null
}

$npmPath = Find-NodePackageManager
if (-not $npmPath) {
    $winget = Get-Command winget.exe -ErrorAction SilentlyContinue
    if (-not $winget) { throw 'Node.js LTS is missing and winget was not found. Install Node.js LTS from https://nodejs.org/ and run setup.ps1 again.' }
    Write-Host 'Installing Node.js LTS (winget may request Windows permission)...' -ForegroundColor Cyan
    & $winget.Source install --id OpenJS.NodeJS.LTS --exact --accept-package-agreements --accept-source-agreements
    if ($LASTEXITCODE -ne 0) { throw "Node.js installation failed (winget exit $LASTEXITCODE). Install Node.js LTS manually, then rerun setup.ps1." }
    $env:Path = "$env:ProgramFiles\nodejs;$env:LOCALAPPDATA\Programs\nodejs;$env:Path"
    $npmPath = Find-NodePackageManager
    if (-not $npmPath) { throw 'Node.js was installed but npm.cmd is not visible yet. Close this window, reopen PowerShell, and run setup.ps1 again.' }
}

Write-Host 'Installing Qwino dependencies (Chromium runtime included)...' -ForegroundColor Cyan
& $npmPath install
if ($LASTEXITCODE -ne 0) { throw "Dependency installation failed (npm exit $LASTEXITCODE). Check your internet connection and rerun setup.ps1." }
Write-Host 'Setup complete. Run .\start.ps1 to launch Qwino.' -ForegroundColor Green
