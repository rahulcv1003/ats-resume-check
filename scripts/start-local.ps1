$ErrorActionPreference = 'Stop'
$studioRoot = Split-Path -Parent $PSScriptRoot
$studioUrl = 'http://127.0.0.1:4173'

function Test-Studio {
    try {
        $studioResponse = Invoke-WebRequest -Uri $studioUrl -UseBasicParsing -TimeoutSec 1
        if ($studioResponse.Content -notmatch 'Resume Studio') {
            throw 'Another application is using port 4173.'
        }
        return $true
    } catch {
        if ($_.Exception.Message -eq 'Another application is using port 4173.') { throw }
        return $false
    }
}

try {
    if (-not (Test-Studio)) {
        $studioNode = (Get-Command node -ErrorAction Stop).Source
        Start-Process -FilePath $studioNode -ArgumentList 'scripts/server.mjs' -WorkingDirectory $studioRoot -WindowStyle Hidden
        $studioReady = $false
        for ($attempt = 0; $attempt -lt 20; $attempt++) {
            if (Test-Studio) { $studioReady = $true; break }
            Start-Sleep -Milliseconds 250
        }
        if (-not $studioReady) { throw 'The local server did not start. Try npm start from the Resume Studio folder.' }
    }
    Start-Process $studioUrl
    Write-Host "Resume Studio is running at $studioUrl"
} catch {
    Write-Host $_.Exception.Message -ForegroundColor Red
    exit 1
}
