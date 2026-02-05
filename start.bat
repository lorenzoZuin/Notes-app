@echo off
echo Starting the app...

echo Instaling dependences...
cd backend
call npm install

cd ..

cd frontend
call npm install
cd ..

REM
start "Backend" cmd /k "cd backend && npm run start"
start "Frontend" cmd /k "cd frontend && npm run start"

echo Redy. Open your browser at http://localhost:4200 to see the app in action.
