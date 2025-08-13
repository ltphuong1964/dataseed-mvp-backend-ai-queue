@echo off
setlocal enabledelayedexpansion

REM ===== C?u hình URL GitHub =====
set REPO_URL=https://github.com/ltphuong1964/dataseed-mvp-backend-ai-queue.git
set BRANCH=main

echo ===============================
echo 1. Xoa tat ca thu muc .git (ke ca repo con)
echo ===============================
for /d /r %%G in (.git) do (
    if exist "%%G" (
        echo Xoa: %%G
        rd /s /q "%%G"
    )
)
echo Da xoa xong tat ca thu muc .git

echo ===============================
echo 2. Khoi tao repo Git moi
echo ===============================
git init
git branch -M %BRANCH%

echo ===============================
echo 3. Gan remote GitHub
echo ===============================
git remote remove origin 2>nul
git remote add origin %REPO_URL%

echo ===============================
echo 4. Add va commit code
echo ===============================
git add .
git commit -m "Initial commit: clean project and upload"

echo ===============================
echo 5. Push len GitHub
echo ===============================
git push -u origin %BRANCH%

echo ===============================
echo 6. Lay danh sach file tren GitHub
echo ===============================
git fetch origin
echo ---- Danh sach file tren remote %BRANCH% ----
git ls-tree --name-only origin/%BRANCH%
echo ----------------------------------------------

echo Hoan thanh! Kiem tra tren GitHub:
echo %REPO_URL%
pause
