#!/bin/bash
# Convenient script to start PiggyWise dev server accessible on local network

cd "$(dirname "$0")"

# Ensure nvm node is in PATH if present
export PATH="$HOME/.nvm/versions/node/v26.10.0/bin:$PATH"

echo "🐷 Starting PiggyWise server on all network interfaces..."
echo "📱 Local access:   http://localhost:5173/"
echo "📱 Network access: http://192.168.31.85:5173/"
echo ""
echo "If your phone/tablet cannot connect, ensure port 5173 is allowed in firewall:"
echo "sudo ufw allow 5173/tcp"
echo ""

npm run dev -- --host --port 5173
