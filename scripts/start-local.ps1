$ErrorActionPreference = 'Stop'
$atsCheckRoot = Split-Path -Parent $PSScriptRoot
$atsCheckUrl = 'http://127.0.0.1:4173'

function Test-ATSResumeCheck {
    try {
        $atsCheckResponse = Invoke-WebRequest -Uri $atsCheckUrl -UseBasicParsing -TimeoutSec 1
        if ($atsCheckResponse.Content -notmatch 'ATS Resume Check') {
            throw 'Another application is using port 4173.'
        }
        return $true
    } catch {
        if ($_.Exception.Message -eq 'Another application is using port 4173.') { throw }
        return $false
    }
}

try {
    if (-not (Test-ATSResumeCheck)) {
        $atsCheckNode = (Get-Command node -ErrorAction Stop).Source
        Start-Process -FilePath $atsCheckNode -ArgumentList 'scripts/server.mjs' -WorkingDirectory $atsCheckRoot -WindowStyle Hidden
        $atsCheckReady = $false
        for ($attempt = 0; $attempt -lt 20; $attempt++) {
            if (Test-ATSResumeCheck) { $atsCheckReady = $true; break }
            Start-Sleep -Milliseconds 250
        }
        if (-not $atsCheckReady) { throw 'The local server did not start. Try npm start from the ATS Resume Check folder.' }
    }
    Start-Process $atsCheckUrl
    Write-Host "ATS Resume Check is running at $atsCheckUrl"
} catch {
    Write-Host $_.Exception.Message -ForegroundColor Red
    exit 1
}
