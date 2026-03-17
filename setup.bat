@echo off
REM Archana Jewel Palace - GitHub Setup Script (Windows)
REM This script prepares the React + Node.js POS system for GitHub deployment

echo Starting GitHub setup for Archana Jewel Palace POS System
echo ============================================================

echo.
echo Step 1: Cleaning up sensitive files...
if exist "backend\.env" (
    echo Removing .env from git tracking (keeping local copy)...
    git rm --cached backend/.env 2>nul
)

echo.
echo Step 2: Removing unnecessary files and folders...
echo Removing node_modules...
if exist "node_modules" rmdir /s /q node_modules
if exist "backend\node_modules" rmdir /s /q backend\node_modules

echo Removing build folders...
if exist "build" rmdir /s /q build

echo Removing temporary files...
if exist "clear_data.sql" del clear_data.sql
if exist "COMPLETION_REPORT.md" del COMPLETION_REPORT.md
if exist "SYSTEM_STATUS.md" del SYSTEM_STATUS.md

echo.
echo Step 3: Ensuring .env files are ignored...
findstr /c:".env" .gitignore >nul 2>&1
if errorlevel 1 (
    echo .env >> .gitignore
    echo Added .env to .gitignore
)

findstr /c:"backend/.env" .gitignore >nul 2>&1
if errorlevel 1 (
    echo backend/.env >> .gitignore
    echo Added backend/.env to .gitignore
)

echo.
echo Step 4: Initializing git repository...
if not exist ".git" (
    git init
    echo Git repository initialized
) else (
    echo Git repository already exists
)

echo.
echo Step 5: Adding files to git...
git add .

echo.
echo Step 6: Creating initial commit...
git commit -m "Initial commit: Archana Jewel Palace POS System

- React frontend with TypeScript
- Node.js/Express backend
- MySQL database integration
- Real-time silver rate pricing
- Admin dashboard with sales reports
- POS billing interface for jewelry shop

Features:
- Product management
- Invoice generation
- Sales analytics (daily/weekly/monthly)
- Customer management
- Real-time pricing calculations"

echo Initial commit created

echo.
echo Step 7: GitHub Repository Setup
echo.
echo To connect to GitHub, run these commands:
echo.
echo 1. Create a new repository on GitHub.com
echo 2. Copy the repository URL
echo 3. Run these commands:
echo.
echo    git remote add origin YOUR_REPOSITORY_URL
echo    git branch -M main
echo    git push -u origin main
echo.
echo Example:
echo    git remote add origin https://github.com/yourusername/archana-jewel-palace-pos.git
echo    git branch -M main
echo    git push -u origin main

echo.
echo ✅ GitHub setup completed successfully!
echo.
echo ℹ️  Summary:
echo ✅ Sensitive files removed from tracking
echo ✅ .gitignore updated with proper exclusions
echo ✅ Unnecessary files cleaned up
echo ✅ Git repository initialized
echo ✅ Initial commit created
echo ✅ Ready for GitHub push
echo.
echo ⚠️  Next steps:
echo 1. Create a GitHub repository
echo 2. Run the git remote commands shown above
echo 3. Push your code to GitHub
echo.
echo ℹ️  Your project is now ready for safe GitHub deployment! 🎉

pause