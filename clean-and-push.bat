@echo off
setlocal enabledelayedexpansion

REM === C?u hình thông tin repo GitHub ===
set REPO_URL=https://github.com/ltphuong1964/dataseed-mvp-backend-ai-queue.git

echo ===============================
echo 1. Xoa thu muc .git neu ton tai
echo ===============================
if exist .git (
    rd /s /q .git
    echo Da xoa thu muc .git o thu muc goc.
)

REM === Xoa .git trong thu muc con neu co ===
if exist dataseed-mvp-backend-ai-queue\.git (
    rd /s /q dataseed-mvp-backend-ai-queue\.git
    echo Da xoa thu muc .git trong thu muc con.
)

echo ===============================
echo 2. Di chuyen code tu thu muc con ra ngoai neu co
echo ===============================
if exist dataseed-mvp-backend-ai-queue (
    move dataseed-mvp-backend-ai-queue\* .
    move dataseed-mvp-backend-ai-queue\.* .
    rd /s /q dataseed-mvp-backend-ai-queue
    echo Da di chuyen code ra thu muc goc.
) else (
    echo Khong co thu muc con, bo qua buoc nay.
)

echo ===============================
echo 3. Khoi tao repo Git moi
echo ===============================
git init
git branch -M main

echo ===============================
echo 4. Gan remote GitHub
echo ===============================
git remote remove origin 2>nul
git remote add origin %REPO_URL%

echo ===============================
echo 5. Add, commit va push code
echo ===============================
git add .
git commit -m "Initial commit: clean project and upload"
git push -u origin main

echo ===============================
echo Hoan thanh! Vui long kiem tra tren GitHub:
echo %REPO_URL%
pause
