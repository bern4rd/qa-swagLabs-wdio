# run-tests.ps1 - SauceLabs Mobile Automation Orchestrator
$ErrorActionPreference = "Stop"

# 1. Ensure basic environment (System32 in local script PATH)
$env:PATH = "C:\Windows\System32;C:\Windows\System32\Wbem;" + $env:PATH

Write-Host "--- STARTING TEST ORCHESTRATOR ---" -ForegroundColor Cyan

# 2. Verify dependencies
try {
    Write-Host "[1/6] Verifying dependencies..."
    adb version | Out-Null
    npm -v | Out-Null
} catch {
    Write-Error "Dependency not found. Check if ADB and Node.js are installed."
    exit 1
}

# 3. Start Emulator if necessary
Write-Host "[2/6] Verifying emulator..."
$devices = adb devices | Select-String "\tdevice"
$avdName = "nightwatch-android-11"
$emulatorPath = "$env:LOCALAPPDATA\Android\Sdk\emulator\emulator.exe"

if (-not (Test-Path $emulatorPath)) { $emulatorPath = "emulator" } # Fallback if modern path not found

if ($null -eq $devices) {
    Write-Host "No device found. Starting emulator (HEADLESS): $avdName" -ForegroundColor Yellow
    # Stealth flags: -no-window -no-audio -no-boot-anim -gpu off
    Start-Process $emulatorPath -ArgumentList "-avd $avdName", "-no-window", "-no-audio", "-no-boot-anim", "-gpu off", "-no-snapshot-save"
    
    Write-Host "Waiting for Android background boot..."
    $booted = $false
    $timeout = 20 # 20 attempts of 10 seconds = ~3 minutes
    $count = 0
    
    while (-not $booted -and $count -lt $timeout) {
        try {
            $status = adb shell getprop sys.boot_completed 2>$null
            if ($status -match "1") {
                $booted = $true
                Write-Host "`nAndroid is awake! Stretching arms..." -ForegroundColor Green
                Start-Sleep -Seconds 10
            } else {
                Write-Host "." -NoNewline
                Start-Sleep -Seconds 10
                $count++
            }
        } catch {
            Write-Host "." -NoNewline
            Start-Sleep -Seconds 10
            $count++
        }
    }
    
    if (-not $booted) {
        Write-Error "Emulator took too long to start. Aborting."
        exit 1
    }
} else {
    Write-Host "Device ready for hunting!" -ForegroundColor Green
}

# 4. Clean old results
Write-Host "[3/6] Cleaning old results..."
if (Test-Path "./allure-results") { Remove-Item -Recurse -Force "./allure-results" }
if (Test-Path "./allure-report") { Remove-Item -Recurse -Force "./allure-report" }

# 5. Execute SMOKE TEST
Write-Host "[4/6] Running SMOKE TEST (Login)..." -ForegroundColor Cyan
npm run test:smoke
$smokeExitCode = $LASTEXITCODE

if ($smokeExitCode -ne 0) {
    Write-Host "!!! SMOKE TEST FAILED !!!" -ForegroundColor Red
    Write-Host "Aborting main suite execution for safety." -ForegroundColor Yellow
} else {
    Write-Host "--- SMOKE TEST PASSED ---" -ForegroundColor Green

    # 6. Run remaining Suite
    Write-Host "[5/6] Running Main Suite (E2E)..." -ForegroundColor Cyan
    npm run test:rest
}

# 7. Generate Allure Report
Write-Host "[6/6] Generating Allure report..." -ForegroundColor Cyan
npm run allure:generate

Write-Host "--- PROCESS COMPLETE ---" -ForegroundColor Cyan
Write-Host "To open report: npm run allure:open"
