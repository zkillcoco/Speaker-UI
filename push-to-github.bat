@echo off
echo Clearing old GitHub login...
cd /d D:\WorkBuddy\ag_speaker_demo_2-1124
set HTTP_PROXY=
set HTTPS_PROXY=
set http_proxy=
set https_proxy=
set "GIT_EXE=D:\Users\Administrator\AppData\Local\Programs\WorkBuddy\resources\vendor\PortableGit\cmd\git.exe"
printf "protocol=https\nhost=github.com\n\n" | "%GIT_EXE%" credential reject
echo.
echo Pushing to GitHub. A login window will pop up - please sign in.
"%GIT_EXE%" -c http.proxy= -c https.proxy= push -u origin main
echo.
echo === Finished. If you see any error, take a screenshot of this window. ===
pause
