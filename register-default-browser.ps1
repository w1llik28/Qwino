param([switch]$Unregister)
$ErrorActionPreference = 'Stop'
$AppName = 'Qwino'
$DisplayName = 'Qwino'
$Exe = Join-Path $env:LOCALAPPDATA 'Programs\Qwino\Qwino.exe'
if (-not (Test-Path $Exe)) { $Exe = Join-Path (Split-Path -Parent $MyInvocation.MyCommand.Path) 'release\win-unpacked\Qwino.exe' }
$Classes = 'HKCU:\Software\Classes'
$AppKey = "$Classes\$AppName"
$Registered = 'HKCU:\Software\RegisteredApplications'
$CapabilitiesPath = 'Software\Clients\StartMenuInternet\Qwino\Capabilities'

if ($Unregister) {
    foreach ($key in @('http','https','.html','.htm','.pdf')) { Remove-ItemProperty "$Classes\$key\OpenWithProgids" -Name $AppName -ErrorAction SilentlyContinue }
    Remove-ItemProperty $Registered -Name $DisplayName -ErrorAction SilentlyContinue
    Remove-Item "$Classes\$AppName" -Recurse -Force -ErrorAction SilentlyContinue
    Remove-Item 'HKCU:\Software\Clients\StartMenuInternet\Qwino' -Recurse -Force -ErrorAction SilentlyContinue
    Write-Host 'Qwino registration removed. Windows may still require choosing another default in Settings.'
    exit 0
}

if (-not (Test-Path $Exe)) { throw 'Qwino was not found. Run setup.ps1 and npm run dist:dir first, or install the generated setup package.' }
$command = '"' + $Exe + '" "%1"'
New-Item "$AppKey\shell\open\command" -Force | Out-Null
Set-Item "$AppKey" -Value "URL:Qwino"
New-ItemProperty "$AppKey" -Name 'URL Protocol' -Value '' -PropertyType String -Force | Out-Null
Set-Item "$AppKey\shell\open\command" -Value $command
foreach ($ext in @('.html','.htm','.pdf')) {
    $openWith = "$Classes\$ext\OpenWithProgids"
    New-Item $openWith -Force | Out-Null
    New-ItemProperty $openWith -Name $AppName -Value '' -PropertyType String -Force | Out-Null
}
foreach ($scheme in @('http','https')) {
    $openWith = "$Classes\$scheme\OpenWithProgids"
    New-Item $openWith -Force | Out-Null
    New-ItemProperty $openWith -Name $AppName -Value '' -PropertyType String -Force | Out-Null
}
$capKey = "HKCU:\$CapabilitiesPath"
New-Item "$capKey\FileAssociations" -Force | Out-Null
New-Item "$capKey\URLAssociations" -Force | Out-Null
Set-Item $capKey -Value $DisplayName
New-Item 'HKCU:\Software\Clients\StartMenuInternet\Qwino\shell\open\command' -Force | Out-Null
Set-Item 'HKCU:\Software\Clients\StartMenuInternet\Qwino\shell\open\command' -Value ('"' + $Exe + '"')
New-ItemProperty 'HKCU:\Software\Clients\StartMenuInternet\Qwino' -Name 'LocalizedString' -Value $DisplayName -PropertyType String -Force | Out-Null
foreach ($ext in @('.html','.htm','.pdf')) { New-ItemProperty "$capKey\FileAssociations" -Name $ext -Value $AppName -PropertyType String -Force | Out-Null }
foreach ($scheme in @('http','https')) { New-ItemProperty "$capKey\URLAssociations" -Name $scheme -Value $AppName -PropertyType String -Force | Out-Null }
New-ItemProperty $Registered -Name $DisplayName -Value $CapabilitiesPath -PropertyType String -Force | Out-Null
Write-Host 'Registration complete. Open Windows Settings > Apps > Default apps, choose Qwino, then assign HTTP and HTTPS.' -ForegroundColor Green
