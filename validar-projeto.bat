@echo off
cd /d "%~dp0"
set CODEX_CACHE_ROOT=C:\Users\Administrator\Documents\Codex
set DOTSLASH_CACHE=%CODEX_CACHE_ROOT%\dotslash-cache
set EXPO_NO_TELEMETRY=1
set USERPROFILE=%CODEX_CACHE_ROOT%\expo-user
set npm_config_cache=%CODEX_CACHE_ROOT%\npm-cache
if not exist "%CODEX_CACHE_ROOT%" mkdir "%CODEX_CACHE_ROOT%"
if not exist "%DOTSLASH_CACHE%" mkdir "%DOTSLASH_CACHE%"
if not exist "%USERPROFILE%" mkdir "%USERPROFILE%"
if not exist "%npm_config_cache%" mkdir "%npm_config_cache%"
call npm.cmd run typecheck
if errorlevel 1 exit /b %errorlevel%
call npm.cmd run lint
if errorlevel 1 exit /b %errorlevel%
set "EXPO_CHECK_LOG=%TEMP%\mandarim-expo-install-check.log"
call npx.cmd expo install --check > "%EXPO_CHECK_LOG%" 2>&1
if errorlevel 1 (
  findstr /C:"EACCES" "%EXPO_CHECK_LOG%" > nul
  if errorlevel 1 (
    type "%EXPO_CHECK_LOG%"
    exit /b 1
  )
  type "%EXPO_CHECK_LOG%"
  echo Aviso: expo install --check foi bloqueado por permissao/rede EACCES neste ambiente.
  echo Rode "npx.cmd expo install --check" manualmente quando a rede estiver liberada.
) else (
  type "%EXPO_CHECK_LOG%"
)
call npx.cmd expo config --type public
if errorlevel 1 exit /b %errorlevel%
echo Projeto validado com sucesso.
