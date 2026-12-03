$ErrorActionPreference = "Stop"
$projectRoot = Split-Path -Parent $PSScriptRoot
$dataDir = Join-Path $projectRoot ".local-postgres\data"
$logFile = Join-Path $projectRoot ".local-postgres\postgres.log"
$pgCtl = $null
$pgDirs = Get-ChildItem "C:\Program Files\PostgreSQL" -Directory -ErrorAction SilentlyContinue | Sort-Object { try { [int]$_.Name } catch { 0 } } -Descending
foreach ($dir in $pgDirs) {
  $candidate = Join-Path $dir.FullName "bin\pg_ctl.exe"
  if (Test-Path -LiteralPath $candidate) {
    $pgCtl = $candidate
    break
  }
}
if (-not $pgCtl -and ($cmd = Get-Command "pg_ctl.exe" -ErrorAction SilentlyContinue)) {
  $pgCtl = $cmd.Source
}
if (-not $pgCtl) { throw "PostgreSQL (pg_ctl.exe) not found in 'C:\Program Files\PostgreSQL' or PATH." }

if (-not (Test-Path -LiteralPath (Join-Path $dataDir "PG_VERSION"))) { throw "Local IRILLIC database is not initialized. Run scripts\bootstrap-local-db.ps1 first." }

$client = New-Object Net.Sockets.TcpClient
try { $client.Connect("127.0.0.1", 5433); Write-Host "IRILLIC PostgreSQL is already running on port 5433."; exit 0 }
catch { } finally { $client.Dispose() }
& $pgCtl -D $dataDir -l $logFile -o '"-p 5433 -h 127.0.0.1"' start
if ($LASTEXITCODE -ne 0) { throw "IRILLIC PostgreSQL could not be started. See $logFile" }
Write-Host "IRILLIC PostgreSQL started on 127.0.0.1:5433."
