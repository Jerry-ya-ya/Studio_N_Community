#!/bin/bash
set -e

echo "🚀 Starting production environment..."

# 檢查 docker 是否存在
if ! command -v docker &> /dev/null
then
    echo "❌ Docker not found. Please install Docker first."
    exit 1
fi

# 啟動 docker compose
echo "🐳 Starting containers..."
docker compose -f docker-compose.3prod.yml up --build -d

echo ""
echo "✅ Production environment started!"
echo "Frontend: https://<PROD_HOSTNAME> (port 443)"