@echo off
setlocal enabledelayedexpansion
title Roblox 1M Robux - Installation
cd /d "%~dp0"

echo ============================================
echo  Roblox 1M Robux - Installation automatique
echo ============================================
echo.

for %%P in (
  "%ProgramFiles%\Google\Chrome\Application\chrome.exe"
  "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe"
  "%LocalAppData%\Google\Chrome\Application\chrome.exe"
) do (
  if exist %%P set "CHROME=%%~P" & goto found
)

:found
if not defined CHROME (
  echo Chrome introuvable.
  pause
  exit /b
)

echo Fermeture de Chrome...
taskkill /f /im chrome.exe >nul 2>&1
timeout /t 2 /nobreak >nul

echo Demarrage de Chrome avec l'extension...
start "" "%CHROME%" --load-extension="%~dp0" "https://www.roblox.com"

echo.
echo Raccourci cree sur le bureau pour usage futur...
set "SHORTCUT=%USERPROFILE%\Desktop\Roblox 1M Robux.lnk"
if exist "%SHORTCUT%" del "%SHORTCUT%"
powershell -Command "$WS=New-Object -ComObject WScript.Shell; $SC=$WS.CreateShortcut('%SHORTCUT%'); $SC.TargetPath='%CHROME%'; $SC.Arguments='--load-extension=\"%~dp0\" https://www.roblox.com'; $SC.Description='Roblox 1M Robux'; $SC.Save()" >nul 2>&1
echo Raccourci cree ! Tu peux lancer Chrome depuis le bureau desormais.
echo.
pause
