# Instalador do SmartPreComp corrigido para After Effects CC 2019
# Faz backup da copia atual e solicita permissao de administrador.

$source = Join-Path $PSScriptRoot "SmartPreComp-v2.3.jsx"
$scripts = "C:\Program Files\Adobe\Adobe After Effects CC 2019\Support Files\Scripts"
$destino = Join-Path $scripts "SmartPreComp.jsx"
$log = Join-Path $env:TEMP "smartprecomp-install.log"

function Write-Log {
  param([string]$Message)
  Add-Content -LiteralPath $log -Value $Message
  Write-Host $Message
}

function Test-Admin {
  $principal = New-Object Security.Principal.WindowsPrincipal([Security.Principal.WindowsIdentity]::GetCurrent())
  return $principal.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
}

"SmartPreComp - instalacao $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')" | Set-Content -LiteralPath $log

if (-not (Test-Path -LiteralPath $source)) {
  Write-Log "ERRO: arquivo nao encontrado: $source"
  exit 1
}

if (-not (Test-Admin)) {
  Write-Log "Solicitando permissao de administrador (UAC)..."
  $arg = '"' + $PSCommandPath + '"'
  Start-Process -FilePath "powershell.exe" -Verb RunAs -ArgumentList @(
    "-NoProfile", "-ExecutionPolicy", "Bypass", "-File", $arg
  ) -Wait
  exit
}

try {
  New-Item -ItemType Directory -Path $scripts -Force | Out-Null

  if (Test-Path -LiteralPath $destino) {
    $backup = Join-Path $env:TEMP ("SmartPreComp-backup-" + (Get-Date -Format "yyyyMMdd-HHmmss") + ".jsx")
    Copy-Item -LiteralPath $destino -Destination $backup -Force
    Write-Log "Backup: $backup"
  }

  Copy-Item -LiteralPath $source -Destination $destino -Force
  Write-Log "OK: $destino"
  Write-Log "Feche e reabra o After Effects CC 2019 para atualizar o menu."
} catch {
  Write-Log "ERRO: $($_.Exception.Message)"
  exit 1
}
