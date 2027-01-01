$ErrorActionPreference = "Stop"

$projectRoot = $PSScriptRoot
$nextCli = Join-Path $projectRoot "node_modules\next\dist\bin\next"
$stateDirectory = Join-Path $projectRoot ".next"
$pidFile = Join-Path $stateDirectory "dev-server.pid"
$stdoutLog = Join-Path $stateDirectory "dev-server.log"
$stderrLog = Join-Path $stateDirectory "dev-server-error.log"
$port = 3000

if (-not (Test-Path -LiteralPath $nextCli)) {
  throw "Next.js is not installed. Run 'npm ci' from $projectRoot first."
}

$nodeCommand = Get-Command node.exe -ErrorAction SilentlyContinue
if ($nodeCommand) {
  $nodePath = $nodeCommand.Source
} else {
  $nodePath = Join-Path $env:ProgramFiles "nodejs\node.exe"
}

if (-not (Test-Path -LiteralPath $nodePath)) {
  throw "Node.js was not found. Install Node.js LTS or add node.exe to PATH."
}

New-Item -ItemType Directory -Path $stateDirectory -Force | Out-Null

if (Test-Path -LiteralPath $pidFile) {
  $storedPidText = (Get-Content -LiteralPath $pidFile -Raw).Trim()
  $storedPid = 0
  if (-not [int]::TryParse($storedPidText, [ref]$storedPid)) {
    throw "The server PID file is invalid: $pidFile. Remove it only after confirming no portfolio server is running."
  }

  $existingProcess = Get-CimInstance -ClassName Win32_Process -Filter "ProcessId = $storedPid" -ErrorAction SilentlyContinue
  if ($existingProcess) {
    $isPortfolioServer =
      [string]::Equals($existingProcess.ExecutablePath, $nodePath, [StringComparison]::OrdinalIgnoreCase) -and
      $existingProcess.CommandLine.IndexOf($nextCli, [StringComparison]::OrdinalIgnoreCase) -ge 0

    if ($isPortfolioServer) {
      Write-Output "Portfolio server is already running at http://127.0.0.1:$port/ (PID $storedPid)."
      exit 0
    }

    throw "PID $storedPid belongs to a different process. Refusing to start or stop anything."
  }

  Remove-Item -LiteralPath $pidFile -Force
}

$listeners = @(Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue)
if ($listeners.Count -gt 0) {
  $listenerIds = ($listeners | Select-Object -ExpandProperty OwningProcess -Unique) -join ", "
  throw "Port $port is already in use by process ID(s) $listenerIds. No process was stopped."
}

$arguments = '"{0}" dev --hostname 127.0.0.1 --port {1}' -f $nextCli, $port
$serverProcess = Start-Process `
  -FilePath $nodePath `
  -ArgumentList $arguments `
  -WorkingDirectory $projectRoot `
  -PassThru `
  -WindowStyle Hidden `
  -RedirectStandardOutput $stdoutLog `
  -RedirectStandardError $stderrLog

Set-Content -LiteralPath $pidFile -Value $serverProcess.Id -NoNewline
$ready = $false
$lastRequestError = "No response received."

for ($attempt = 0; $attempt -lt 30; $attempt++) {
  if ($serverProcess.HasExited) {
    break
  }

  try {
    $response = Invoke-WebRequest -Uri "http://127.0.0.1:$port/" -UseBasicParsing -TimeoutSec 2
    if ([int]$response.StatusCode -eq 200) {
      $ready = $true
      break
    }
    $lastRequestError = "HTTP status $([int]$response.StatusCode)."
  } catch {
    $lastRequestError = $_.Exception.Message
  }

  Start-Sleep -Seconds 1
}

if (-not $ready) {
  if (-not $serverProcess.HasExited) {
    Stop-Process -Id $serverProcess.Id -Force
  }
  Remove-Item -LiteralPath $pidFile -Force -ErrorAction SilentlyContinue
  throw "The portfolio server did not become ready. Last response: $lastRequestError Check $stderrLog and $stdoutLog."
}

Write-Output "Portfolio server is ready at http://127.0.0.1:$port/ (PID $($serverProcess.Id))."
Write-Output "Logs: $stdoutLog and $stderrLog"
