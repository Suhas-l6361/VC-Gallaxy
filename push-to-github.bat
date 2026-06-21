@echo off
cd /d "%~dp0"

echo === VC Galaxy - GitHub Push ===
echo.

git --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Git is not installed or not in PATH.
    echo Install from https://git-scm.com/download/win
    pause
    exit /b 1
)

if not exist ".git" (
    echo Initializing git repository...
    git init
    git branch -M main
)

git remote get-url origin >nul 2>&1
if errorlevel 1 (
    git remote add origin https://github.com/Suhas-l6361/VC-Gallaxy.git
) else (
    git remote set-url origin https://github.com/Suhas-l6361/VC-Gallaxy.git
)

echo.
echo Staging files...
git add .

echo.
git status

echo.
git commit -m "Initial commit: VC Galaxy frontend"
if errorlevel 1 (
    echo Note: Nothing new to commit, or commit already exists.
)

echo.
echo Pushing to GitHub...
git push -u origin main

if errorlevel 1 (
    echo.
    echo PUSH FAILED. Common fixes:
    echo   1. Sign in to GitHub when prompted
    echo   2. Use Personal Access Token as password for HTTPS
    echo   3. Check repo access: https://github.com/Suhas-l6361/VC-Gallaxy
    pause
    exit /b 1
)

echo.
echo SUCCESS! Code pushed to https://github.com/Suhas-l6361/VC-Gallaxy
pause
