# SauceLabs Mobile Automation - WebdriverIO

Projeto de automação mobile para o aplicativo da SauceLabs (Android) utilizando **WebdriverIO**, **Appium** e **PowerShell**.

## 🚀 Funcionalidades
- **Orquestrador Robusto**: Script `run-tests.ps1` que gerencia o ciclo de vida completo.
- **Headless Mode**: Emulador Android inicia automaticamente em modo invisível.
- **Smoke Test Integrado**: Validação de Login antes de rodar a suíte completa.
- **Relatórios**: Allure Report integrado com evidências.

## 🛠️ Pré-requisitos
- Node.js instalado.
- Android SDK configurado (variável `ANDROID_HOME` e `emulator` no PATH).
- Emulador Android criado com o nome: `nightwatch-android-11`.
- PowerShell (para Windows).

## 🏃 Como Rodar
Basta um único comando para verificar ambiente, ligar emulador e rodar os testes:
```bash
npm test
```

## 📊 Relatórios
Para gerar e abrir o relatório Allure após os testes:
```bash
npm run allure:open
```

## 🏗️ Estrutura
- `test/specs`: Arquivos de teste (Login, Cart, Checkout, etc).
- `test/pageobjects`: Mapeamento de elementos e métodos (POM).
- `run-tests.ps1`: Orquestrador principal.
- `wdio.conf.ts`: Configurações do WebdriverIO.
