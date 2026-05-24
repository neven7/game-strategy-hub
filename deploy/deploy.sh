#!/bin/bash
# ============================================================
# 游戏攻略中心 - 阿里云一键部署脚本
# Game Strategy Hub - Alibaba Cloud Deployment Script
# ============================================================

set -e

# ===== 配置区域（请根据实际情况修改） =====
SERVER_USER="root"                    # 阿里云服务器用户名
SERVER_IP="YOUR_SERVER_IP"            # 阿里云服务器IP地址
REMOTE_DIR="/usr/share/nginx/html"    # 远程部署目录
PROJECT_NAME="game-strategy-hub"      # 项目名称
SSH_PORT=22                           # SSH端口

echo "=========================================="
echo "  🎮 游戏攻略中心 - 阿里云部署脚本"
echo "  Game Strategy Hub Deployment"
echo "=========================================="
echo ""

# 检查本地构建产物
if [ ! -d "./dist" ]; then
    echo "❌ 未找到 dist 目录，请先运行 npm run build"
    exit 1
fi

echo "📦 步骤 1/5: 打包构建产物..."
tar -czf /tmp/${PROJECT_NAME}.tar.gz ./dist

echo ""
echo "🚀 步骤 2/5: 上传到阿里云服务器..."
scp -P ${SSH_PORT} /tmp/${PROJECT_NAME}.tar.gz ${SERVER_USER}@${SERVER_IP}:/tmp/

echo ""
echo "🔧 步骤 3/5: 在服务器上部署..."
ssh -p ${SSH_PORT} ${SERVER_USER}@${SERVER_IP} << 'DEPLOY_REMOTE'
set -e

# 备份旧版本
if [ -d "${REMOTE_DIR}/${PROJECT_NAME}" ]; then
    echo "📁 备份旧版本..."
    mv ${REMOTE_DIR}/${PROJECT_NAME} ${REMOTE_DIR}/$(date +%Y%m%d_%H%M%S)_backup || true
fi

# 解压新版本
echo "📂 解压新版本..."
mkdir -p ${REMOTE_DIR}/${PROJECT_NAME}
cd ${REMOTE_DIR}/${PROJECT_NAME}
tar -xzf /tmp/${PROJECT_NAME}.tar.gz
mv dist/* .
rmdir dist

# 设置权限
chown -R nginx:nginx ${REMOTE_DIR}/${PROJECT_NAME}
chmod -R 755 ${REMOTE_DIR}/${PROJECT_NAME}

# 重载 Nginx
echo "🔄 重载 Nginx..."
systemctl reload nginx

# 清理临时文件
rm -f /tmp/${PROJECT_NAME}.tar.gz

echo ""
echo "✅ 服务器端部署完成！"
DEPLOY_REMOTE

echo ""
echo "🧹 步骤 4/5: 清理本地临时文件..."
rm -f /tmp/${PROJECT_NAME}.tar.gz

echo ""
echo "✨ 步骤 5/5: 部署完成！"
echo ""
echo "============================================"
echo "  🎉 网站已成功部署到阿里云！"
echo "============================================"
echo ""
echo "  访问地址: http://${SERVER_IP}"
echo "  （如配置了域名，请用域名访问）"
echo ""
echo "  常用运维命令："
echo "  - 查看日志： tail -f /var/log/nginx/game-strategy-hub.access.log"
echo "  - 重启Nginx： systemctl restart nginx"
echo "  - 更新部署：重新运行此脚本即可"
echo ""
