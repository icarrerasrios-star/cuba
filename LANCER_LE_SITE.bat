@echo off
cd /d "%~dp0"
echo Demarrage du site... (laissez cette fenetre ouverte)
echo Ouvrez ensuite http://localhost:3000 dans votre navigateur.
echo Pour arreter : fermez cette fenetre ou appuyez sur Ctrl+C.
echo.
call npm run dev
pause
