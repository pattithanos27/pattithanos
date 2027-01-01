$ErrorActionPreference = "Stop"

$projectRoot = $PSScriptRoot
$nextCli = Join-Path $projectRoot "node_modules\next\dist\bin\next"
$pidFile = Join-Path $projectRoot ".next\dev-server.pid"

if (-not (Test-Path -LiteralPath $pidFile)) {
  Write-Output "No managed portfolio server was found."
  exit 0
}

$storedPidText = (Get-Content -LiteralPath $pidFile -Raw).Trim()
$serverPid = 0
if (-not [int]::TryParse($storedPidText, [ref]$serverPid)) {
  throw "The server PID file is invalid: $pidFile. No process was stopped."
}

$serverProcess = Get-CimInstance -ClassName Win32_Process -Filter "ProcessId = $serverPid" -ErrorAction SilentlyContinue
if (-not $serverProcess) {
  Remove-Item -LiteralPath $pidFile -Force
  Write-Output "Removed a stale PID file; the portfolio server was not running."
  exit 0
}

$isPortfolioServer =
  [string]::Equals(
    [System.IO.Path]::GetFileName($serverProcess.ExecutablePath),
    "node.exe",
    [StringComparison]::OrdinalIgnoreCase
  ) -and
  $serverProcess.CommandLine.IndexOf($nextCli, [StringComparison]::OrdinalIgnoreCase) -ge 0

if (-not $isPortfolioServer) {
  throw "PID $serverPid belongs to a different process. Refusing to stop it."
}

Stop-Process -Id $serverPid -Force
$processExited = $false
for ($attempt = 0; $attempt -lt 10; $attempt++) {
  if (-not (Get-Process -Id $serverPid -ErrorAction SilentlyContinue)) {
    $processExited = $true
    break
  }
  Start-Sleep -Milliseconds 500
}

if (-not $processExited) {
  throw "Portfolio server process $serverPid did not stop."
}

Remove-Item -LiteralPath $pidFile -Force
Write-Output "Portfolio server stopped (PID $serverPid)."
