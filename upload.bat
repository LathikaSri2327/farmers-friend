@echo off
echo Uploading Farmers Friend to GitHub...

cd C:\Users\lathi\FarmersFriend

git init
git add .
git commit -m "Initial commit - Farmers Friend"
git remote remove origin 2>nul
git remote add origin https://github.com/LathikaSri2327/farmers-friend.git
git branch -M main
git push -u origin main

echo Done! Check https://github.com/LathikaSri2327/farmers-friend
pause
