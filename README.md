# SauceLabs Mobile Automation - WebdriverIO

Mobile automation project for the SauceLabs app (Android) using **WebdriverIO**, **Appium**, and **PowerShell**.

## 🚀 Features
- **Robust Orchestrator**: `run-tests.ps1` script manages the full lifecycle.
- **Headless Mode**: Android Emulator starts automatically in invisible mode.
- **Integrated Smoke Test**: Login validation before running the full suite.
- **Reporting**: Integrated Allure Report with evidence.

## 🛠️ Prerequisites
- Node.js installed.
- Android SDK configured (`ANDROID_HOME` variable and `emulator` in PATH).
- Android Emulator created with the name: `nightwatch-android-11`.
- PowerShell (for Windows).

## 🏃 How to Run
Single command to verify environment, start emulator, and run tests:
```bash
npm test
```

## 📊 Reports
To generate and open the Allure report after tests:
```bash
npm run allure:open
```

## 🏗️ Structure
- `test/specs`: Test files (Login, Cart, Checkout, etc).
- `test/pageobjects`: Element mapping and methods (POM).
- `run-tests.ps1`: Main orchestrator.
- `wdio.conf.ts`: WebdriverIO configurations.
