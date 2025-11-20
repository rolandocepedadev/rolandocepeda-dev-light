#!/bin/bash

# Test script to verify production server environment
# Usage: ./scripts/test-server.sh

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
REMOTE_USER=${SSH_USER:-bitnami}
REMOTE_HOST=${SSH_IP}

if [ -z "$REMOTE_HOST" ]; then
    echo -e "${RED}❌ Error: SSH_IP environment variable is required${NC}"
    echo "Usage: SSH_IP=your-server-ip SSH_PRIVATE_KEY=\"your-key\" ./scripts/test-server.sh"
    exit 1
fi

if [ -z "$SSH_PRIVATE_KEY" ]; then
    echo -e "${RED}❌ Error: SSH_PRIVATE_KEY environment variable is required${NC}"
    echo "Usage: SSH_IP=your-server-ip SSH_PRIVATE_KEY=\"your-key\" ./scripts/test-server.sh"
    exit 1
fi

# Setup SSH key
echo "$SSH_PRIVATE_KEY" > /tmp/test_ssh_key
chmod 600 /tmp/test_ssh_key
SSH_OPTS="-i /tmp/test_ssh_key -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null"

echo -e "${BLUE}🔍 Testing production server environment...${NC}"
echo -e "${BLUE}📍 Target: $REMOTE_USER@$REMOTE_HOST${NC}"
echo

# Test 1: SSH Connection
echo -e "${YELLOW}1. Testing SSH connection...${NC}"
if ssh $SSH_OPTS -o ConnectTimeout=10 $REMOTE_USER@$REMOTE_HOST "echo 'SSH connection successful'" >/dev/null 2>&1; then
    echo -e "${GREEN}✅ SSH connection works${NC}"
else
    echo -e "${RED}❌ SSH connection failed${NC}"
    exit 1
fi

# Test 2: Node.js version
echo -e "${YELLOW}2. Checking Node.js version...${NC}"
NODE_VERSION=$(ssh $SSH_OPTS $REMOTE_USER@$REMOTE_HOST "node --version" 2>/dev/null || echo "not found")
if [[ $NODE_VERSION == v* ]]; then
    echo -e "${GREEN}✅ Node.js: $NODE_VERSION${NC}"
    if [[ $NODE_VERSION < "v20" ]]; then
        echo -e "${YELLOW}⚠️  Warning: Node.js version is older than v20, consider upgrading${NC}"
    fi
else
    echo -e "${RED}❌ Node.js not found or not accessible${NC}"
fi

# Test 3: NPM version
echo -e "${YELLOW}3. Checking NPM version...${NC}"
NPM_VERSION=$(ssh $SSH_OPTS $REMOTE_USER@$REMOTE_HOST "npm --version" 2>/dev/null || echo "not found")
if [[ $NPM_VERSION =~ ^[0-9] ]]; then
    echo -e "${GREEN}✅ NPM: v$NPM_VERSION${NC}"
else
    echo -e "${RED}❌ NPM not found or not accessible${NC}"
fi

# Test 4: Directory structure
echo -e "${YELLOW}4. Checking directory structure...${NC}"
ssh $SSH_OPTS $REMOTE_USER@$REMOTE_HOST "
    cd /home/bitnami || exit 1
    echo '📁 Directory structure:'
    ls -la
    echo
    if [ -d 'app' ]; then
        echo '📱 Current app directory:'
        ls -la app/
        echo
    fi
    if [ -d 'logs' ]; then
        echo '📝 Logs directory:'
        ls -la logs/
        echo
    fi
"

# Test 5: Current processes
echo -e "${YELLOW}5. Checking running processes...${NC}"
PROCESSES=$(ssh $SSH_OPTS $REMOTE_USER@$REMOTE_HOST "ps aux | grep -E '(node|npm)' | grep -v grep" || echo "No Node.js processes found")
if [[ $PROCESSES == *"node"* ]] || [[ $PROCESSES == *"npm"* ]]; then
    echo -e "${GREEN}✅ Found running Node.js processes:${NC}"
    echo "$PROCESSES"
else
    echo -e "${YELLOW}⚠️  No Node.js processes currently running${NC}"
fi

# Test 6: PM2 availability
echo -e "${YELLOW}6. Testing PM2 availability...${NC}"
PM2_STATUS=$(ssh $SSH_OPTS $REMOTE_USER@$REMOTE_HOST "npx pm2 --version" 2>/dev/null || echo "not available")
if [[ $PM2_STATUS =~ ^[0-9] ]]; then
    echo -e "${GREEN}✅ PM2: v$PM2_STATUS${NC}"

    # Check PM2 processes
    PM2_LIST=$(ssh $SSH_OPTS $REMOTE_USER@$REMOTE_HOST "npx pm2 list 2>/dev/null" || echo "No PM2 processes")
    if [[ $PM2_LIST == *"portfolio"* ]]; then
        echo -e "${GREEN}✅ Found existing PM2 portfolio process${NC}"
    else
        echo -e "${YELLOW}ℹ️  No PM2 portfolio process found${NC}"
    fi
else
    echo -e "${YELLOW}ℹ️  PM2 will be installed via npx during deployment${NC}"
fi

# Test 7: Port availability
echo -e "${YELLOW}7. Testing port 3000 availability...${NC}"
PORT_TEST=$(ssh $SSH_OPTS $REMOTE_USER@$REMOTE_HOST "curl -s -o /dev/null -w '%{http_code}' http://localhost:3000 --connect-timeout 5" 2>/dev/null || echo "000")
if [[ $PORT_TEST == "200" ]]; then
    echo -e "${GREEN}✅ Port 3000 is active and responding${NC}"
elif [[ $PORT_TEST == "000" ]]; then
    echo -e "${YELLOW}ℹ️  Port 3000 is available (no service running)${NC}"
else
    echo -e "${YELLOW}ℹ️  Port 3000 returned status: $PORT_TEST${NC}"
fi

# Test 8: Disk space
echo -e "${YELLOW}8. Checking disk space...${NC}"
DISK_USAGE=$(ssh $SSH_OPTS $REMOTE_USER@$REMOTE_HOST "df -h /home/bitnami | tail -1 | awk '{print \$5}' | sed 's/%//'" 2>/dev/null || echo "unknown")
if [[ $DISK_USAGE =~ ^[0-9]+$ ]]; then
    if [ $DISK_USAGE -lt 80 ]; then
        echo -e "${GREEN}✅ Disk usage: ${DISK_USAGE}% (healthy)${NC}"
    elif [ $DISK_USAGE -lt 90 ]; then
        echo -e "${YELLOW}⚠️  Disk usage: ${DISK_USAGE}% (getting high)${NC}"
    else
        echo -e "${RED}❌ Disk usage: ${DISK_USAGE}% (critically high)${NC}"
    fi
else
    echo -e "${YELLOW}ℹ️  Could not determine disk usage${NC}"
fi

# Test 9: Memory availability
echo -e "${YELLOW}9. Checking memory...${NC}"
ssh $SSH_OPTS $REMOTE_USER@$REMOTE_HOST "free -h"

# Test 10: Test deployment flow simulation
echo -e "${YELLOW}10. Testing deployment flow (dry run)...${NC}"
ssh $SSH_OPTS $REMOTE_USER@$REMOTE_HOST "
    cd /home/bitnami
    echo '🧪 Creating test deployment directory...'
    mkdir -p test-deploy
    cd test-deploy
    echo 'Test deployment structure created'

    echo '🧪 Testing npm operations...'
    if npm --version >/dev/null 2>&1; then
        echo '✅ NPM operations work'
    else
        echo '❌ NPM operations failed'
    fi

    echo '🧪 Testing curl...'
    if curl --version >/dev/null 2>&1; then
        echo '✅ Curl is available'
    else
        echo '❌ Curl is not available'
    fi

    cd ..
    rm -rf test-deploy
    echo '🧪 Cleanup completed'
"

echo
echo -e "${BLUE}📋 Server Test Summary${NC}"
echo -e "${BLUE}=====================${NC}"
echo -e "Server: $REMOTE_USER@$REMOTE_HOST"
echo -e "Node.js: $NODE_VERSION"
echo -e "NPM: v$NPM_VERSION"
echo -e "PM2: $PM2_STATUS"
echo -e "Port 3000: Status $PORT_TEST"
echo -e "Disk Usage: ${DISK_USAGE}%"
echo

echo -e "${GREEN}🎉 Server environment test completed!${NC}"
echo -e "${BLUE}💡 To run actual deployment: ./scripts/deploy.sh${NC}"

# Cleanup
rm -f /tmp/test_ssh_key
