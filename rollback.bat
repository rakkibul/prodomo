@echo off
echo ============================================
echo  PRODOMO DESIGN ROLLBACK
echo  Restoring pre-redesign version...
echo ============================================
echo.

copy /Y "backup-pre-redesign\index.html" "index.html"
copy /Y "backup-pre-redesign\styles.css" "styles.css"
copy /Y "backup-pre-redesign\app.js" "app.js"
xcopy /Y /E /I "backup-pre-redesign\assets" "assets"

echo.
echo ============================================
echo  Rollback complete.
echo  Refresh your browser to see the old design.
echo ============================================
pause
