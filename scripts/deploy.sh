#!/bin/bash

# Simple deployment script for rolandocepeda.dev portfolio
set -e

# Configuration
REMOTE_USER=${SSH_USER:-bitnami}
REMOTE_HOST=${SSH_IP}

if [ -z "$REMOTE_HOST" ]; then
    echo "❌ Error: SSH_IP environment variable is required"
    echo "Usage: SSH_IP=your-server-ip SSH_PRIVATE_KEY=\"your-key\" ./scripts/deploy.sh"
    exit 1
fi

if [ -z "$SSH_PRIVATE_KEY" ]; then
    echo "❌ Error: SSH_PRIVATE_KEY environment variable is required"
    echo "Usage: SSH_IP=your-server-ip SSH_PRIVATE_KEY=\"your-key\" ./scripts/deploy.sh"
    exit 1
fi

# Setup SSH key
echo "$SSH_PRIVATE_KEY" > /tmp/deploy_ssh_key
chmod 600 /tmp/deploy_ssh_key
SSH_OPTS="-i /tmp/deploy_ssh_key -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null"

echo "🚀 Deploying to $REMOTE_USER@$REMOTE_HOST"

# Build locally
echo "📦 Building application..."
npm install -g pnpm@latest
pnpm install
pnpm run build

# Create package
echo "📦 Creating deployment package..."
zip -r portfolio.zip .next/ public/ package.json pnpm-lock.yaml

# Upload and deploy
echo "🚀 Uploading..."
scp $SSH_OPTS portfolio.zip $REMOTE_USER@$REMOTE_HOST:/home/bitnami/
echo "🚀 Uploading complete..."

echo "🚀 Deploying..."
ssh -i /tmp/deploy_ssh_key -o StrictHostKeyChecking=no "$REMOTE_USER@$REMOTE_HOST" "
export PATH=\"/home/bitnami/.nvm/versions/node/v24.11.1/bin:\$PATH\"
cd /home/bitnami &&
unzip -o portfolio.zip -d app-new &&
# npm now sees Node 24
npm install -g pnpm@latest pm2 &&
cd app-new &&
pnpm install --prod --frozen-lockfile &&
pm2 stop portfolio || true &&
pm2 delete portfolio || true &&
cd .. &&
rm -rf app-old &&
mv app app-old || true &&
mv app-new app &&
cd app &&
PORT=3000 pm2 start --name portfolio 'pnpm start' &&
pm2 save &&
sleep 5 &&
curl -f http://localhost:3000 && echo 'Deploy successful!' ||
(
  echo 'Deploy failed, rolling back' &&
  cd /home/bitnami &&
  pm2 stop portfolio || true &&
  pm2 delete portfolio || true &&
  rm -rf app &&
  mv app-old app &&
  cd app &&
  pm2 start --name portfolio 'pnpm start' &&
  exit 1
) &&
rm -f /home/bitnami/portfolio.zip
"

# Cleanup
rm -f portfolio.zip
# rm -f /tmp/deploy_ssh_key

echo "✅ Deployment complete!"
echo "🌐 Your site should be running at http://$REMOTE_HOST:3000"
