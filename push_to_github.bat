@echo off
echo ================================
echo  Farmers Friend - GitHub Upload
echo ================================

cd C:\Users\lathi\FarmersFriend

echo Checking Git installation...
git --version
if %errorlevel% neq 0 (
    echo Git is not installed!
    echo Please download from https://git-scm.com/download/win
    pause
    exit
)

echo Initializing Git...
git init

echo Creating .gitignore...
echo node_modules/ > .gitignore
echo .env >> .gitignore
echo build/ >> .gitignore
echo *.log >> .gitignore

echo Adding files...
git add .

echo Committing...
git commit -m "Initial commit - Farmers Friend Marketplace"

echo Setting remote...
git remote remove origin 2>nul
git remote add origin https://github.com/LathikaSri2327/farmers-friend.git

echo Setting branch...
git branch -M main

echo Pushing to GitHub...
echo When prompted:
echo   Username: LathikaSri2327
echo   Password: Your GitHub Personal Access Token
echo.
git push -u origin main

echo.
echo ================================
echo Done! Visit:
echo https://github.com/LathikaSri2327/farmers-friend
echo ================================
pause
