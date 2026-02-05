#!/bin/bash

echo "Starting the app..."

echo "Instaling dependences..."
cd backend
npm install

cd ..

cd frontend
npm install

cd ..

echo "Launching Backend at http://localhost:3000..."
(cd backend && npm run start) &

echo "Launching frontend at http://localhost:4200..."
(cd frontend && npm run start) &

echo "Redy. Open your browser at http://localhost:4200 to see the app in action."
