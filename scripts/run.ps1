# Clones (or updates) the repo in the temp folder, starts the portal and opens it in the browser.
# Usage: irm https://raw.githubusercontent.com/icacp/claude-certifications/master/scripts/run.ps1 | iex
& {
  $ErrorActionPreference = 'Stop'
  $repo = 'https://github.com/icacp/claude-certifications.git'
  $dir = if ($env:CC_DIR) { $env:CC_DIR } else { Join-Path ([IO.Path]::GetTempPath()) 'claude-certifications' }
  $port = if ($env:PORT) { $env:PORT } else { '12345' }
  $url = "http://localhost:$port"

  if (-not (Get-Command git -ErrorAction SilentlyContinue)) { throw 'git is required: https://git-scm.com/downloads' }
  if (-not (Get-Command node -ErrorAction SilentlyContinue)) { throw 'Node.js 18+ is required: https://nodejs.org/' }
  $major = [int](node -p "process.versions.node.split('.')[0]")
  if ($major -lt 18) { throw "Node.js 18+ is required (found $(node --version))" }

  if (Test-Path (Join-Path $dir '.git')) {
    Write-Host "Updating $dir"
    git -C $dir pull --ff-only --quiet
    if ($LASTEXITCODE -ne 0) { Write-Host 'Could not update, using the existing copy' }
  } else {
    Write-Host "Cloning into $dir"
    git clone --depth 1 --quiet $repo $dir
    if ($LASTEXITCODE -ne 0) { throw 'git clone failed' }
  }

  $env:PORT = $port
  $server = Start-Process node -ArgumentList 'server.js' -WorkingDirectory $dir -NoNewWindow -PassThru
  try {
    $up = $false
    for ($i = 0; $i -lt 50 -and -not $up -and -not $server.HasExited; $i++) {
      try { Invoke-WebRequest "http://127.0.0.1:$port/" -UseBasicParsing -TimeoutSec 1 | Out-Null; $up = $true }
      catch { Start-Sleep -Milliseconds 200 }
    }
    if ($up) { Start-Process $url } else { Write-Host "Open $url in your browser" }
    Write-Host 'Press Ctrl+C to stop'
    $server.WaitForExit()
  } finally {
    if (-not $server.HasExited) { Stop-Process -Id $server.Id -Force }
  }
}
