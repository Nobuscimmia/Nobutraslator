@echo off
:: Vai nella cartella dove si trova questo file .bat
cd /d "%~dp0"

title Nobutraslator - Build
echo.
echo  +======================================+
echo  ^|      NOBUTRASLATOR - Build Setup     ^|
echo  +======================================+
echo.
echo  Directory: %CD%
echo.

:: Check Node.js
node -v >nul 2>&1
if errorlevel 1 (
    echo  [ERRORE] Node.js non trovato!
    echo  Scarica Node.js da: https://nodejs.org
    pause
    exit /b 1
)

echo  [OK] Node.js trovato:
node -v
echo.

:: Disable code signing
set CSC_LINK=
set CSC_KEY_PASSWORD=
set WIN_CSC_LINK=
set WIN_CSC_KEY_PASSWORD=
set CSC_IDENTITY_AUTO_DISCOVERY=false

echo  [1/3] Installazione dipendenze...
call npm install
if errorlevel 1 (
    echo  [ERRORE] npm install fallito
    pause
    exit /b 1
)

echo.
echo  [2/3] Build .exe Windows...
call npm run build
if errorlevel 1 (
    echo  [ERRORE] Build fallita.
    pause
    exit /b 1
)

echo.
echo  *** COMPLETATO! ***
echo  Trovi il file in: dist\Nobutraslator Setup 2.0.1.exe
echo.
start explorer "%CD%\dist"
pause
