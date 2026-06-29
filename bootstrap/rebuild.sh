echo "[3/5] Installing dependencies"

if [ -d "$PREFIX" ]; then
    echo "Termux detected"

    npm install --ignore-scripts
else
    npm install
fi
