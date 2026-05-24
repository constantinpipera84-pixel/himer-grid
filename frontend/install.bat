@echo off
echo Himer Enterprise Deployment...
cd backend
call npm install
cd ..
cd frontend
call npm install
echo Deployment complet. Himer este gata de rulare.
pause