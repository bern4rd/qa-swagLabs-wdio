# run-tests.ps1 - Orquestrador de Automação SauceLabs Mobile
$ErrorActionPreference = "Stop"

# 1. Garantir ambiente básico (System32 no PATH local do script)
$env:PATH = "C:\Windows\System32;C:\Windows\System32\Wbem;" + $env:PATH

Write-Host "--- INICIANDO ORQUESTRADOR DE TESTES ---" -ForegroundColor Cyan

# 2. Verificar dependências
try {
    Write-Host "[1/6] Verificando dependências..."
    adb version | Out-Null
    npm -v | Out-Null
} catch {
    Write-Error "Dependência não encontrada. Verifique se ADB e Node.js estão instalados."
    exit 1
}

# 3. Ligar o Emulador se necessário
Write-Host "[2/6] Verificando emulador..."
$devices = adb devices | Select-String "\tdevice"
$avdName = "nightwatch-android-11"
$emulatorPath = "$env:LOCALAPPDATA\Android\Sdk\emulator\emulator.exe"

if (-not (Test-Path $emulatorPath)) { $emulatorPath = "emulator" } # Fallback se não achar o moderno

if ($null -eq $devices) {
    Write-Host "Nenhum dispositivo encontrado. Ligando emulador (HEADLESS): $avdName" -ForegroundColor Yellow
    # Flags brutais para invisibilidade: -no-window -no-audio -no-boot-anim -gpu off
    Start-Process $emulatorPath -ArgumentList "-avd $avdName", "-no-window", "-no-audio", "-no-boot-anim", "-gpu off", "-no-snapshot-save"
    
    Write-Host "Aguardando boot do Android no fundo..."
    $booted = $false
    $timeout = 20 # 20 tentativas de 10 segundos = ~3 minutos
    $count = 0
    
    while (-not $booted -and $count -lt $timeout) {
        try {
            $status = adb shell getprop sys.boot_completed 2>$null
            if ($status -match "1") {
                $booted = $true
                Write-Host "`nAndroid acordou! Esticando os braços..." -ForegroundColor Green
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
        Write-Error "O emulador demorou demais para ligar. Abortando."
        exit 1
    }
} else {
    Write-Host "Dispositivo pronto para caça!" -ForegroundColor Green
}

# 4. Limpar resultados antigos
Write-Host "[3/6] Limpando resultados antigos..."
if (Test-Path "./allure-results") { Remove-Item -Recurse -Force "./allure-results" }
if (Test-Path "./allure-report") { Remove-Item -Recurse -Force "./allure-report" }

# 5. Executar SMOKE TEST
Write-Host "[4/6] Executando SMOKE TEST (Login)..." -ForegroundColor Cyan
npm run test:smoke
$smokeExitCode = $LASTEXITCODE

if ($smokeExitCode -ne 0) {
    Write-Host "!!! SMOKE TEST FALHOU !!!" -ForegroundColor Red
    Write-Host "Abortando execução da suíte principal por segurança." -ForegroundColor Yellow
} else {
    Write-Host "--- SMOKE TEST PASSOU ---" -ForegroundColor Green

    # 6. Executar Restante da Suíte
    Write-Host "[5/6] Executando Suíte Principal (E2E)..." -ForegroundColor Cyan
    npm run test:rest
}

# 7. Gerar Relatório Allure
Write-Host "[6/6] Gerando relatório Allure..." -ForegroundColor Cyan
npm run allure:generate

Write-Host "--- PROCESSO CONCLUÍDO ---" -ForegroundColor Cyan
Write-Host "Para abrir o relatório: npm run allure:open"
