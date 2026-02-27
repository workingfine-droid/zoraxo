#!/bin/bash

echo "============================================"
echo "ZORAXO TECHNOLOGIES - Setup Script"
echo "============================================"
echo ""

echo "[1/3] Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "Error: Installation failed!"
    exit 1
fi

echo ""
echo "[2/3] Installation complete!"
echo ""
echo "[3/3] Starting development server..."
echo ""
echo "============================================"
echo "Server will start at: http://localhost:3000"
echo "Press Ctrl+C to stop the server"
echo "============================================"
echo ""

npm run dev
