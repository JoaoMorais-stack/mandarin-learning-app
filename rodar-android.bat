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
call npm.cmd run android
