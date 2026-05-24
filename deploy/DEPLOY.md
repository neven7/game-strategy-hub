# 游戏攻略中心 - 阿里云部署指南
# Game Strategy Hub - Alibaba Cloud Deployment Guide

## 🚀 快速部署到阿里云

### 方式一：使用阿里云 OSS + CDN（推荐 - 最简单）

1. 登录 [阿里云OSS控制台](https://oss.console.aliyun.com/)
2. 创建 Bucket（如：`game-strategy-hub`）
3. 开启静态网站托管：
   - Bucket → 域名与传输管理 → 静态页面 → 设置首页为 `index.html`
4. 将 `dist/` 目录下所有文件上传到 Bucket 根目录
5. （可选）配置 CDN 加速，绑定域名

```bash
# 使用 ossutil 上传（命令行方式）
# 安装: https://help.aliyun.com/document_detail/120075.html

# 配置 ossutil
ossutil config

# 上传构建产物
ossutil cp ./dist/ oss://game-strategy-hub/ -r --force
```

### 方式二：ECS 云服务器 + Nginx（传统方式）

#### 1. 购买 ECS 实例
- 推荐配置：2核4G，带宽 3Mbps 以上
- 系统：Ubuntu 20.04 / CentOS 7+

#### 2. 服务器环境初始化
```bash
# SSH 连接到服务器后执行：

# 安装 Nginx
yum install -y nginx   # CentOS
# apt install -y nginx  # Ubuntu

# 启动并设置开机自启
systemctl start nginx
systemctl enable nginx

# 创建网站目录
mkdir -p /usr/share/nginx/html/game-strategy-hub
```

#### 3. 上传网站文件
```bash
# 在本地项目目录下执行：
chmod +x deploy/deploy.sh
./deploy/deploy.sh

# 或手动上传：
scp -r ./dist/* root@你的服务器IP:/usr/share/nginx/html/game-strategy-hub/
```

#### 4. 配置 Nginx
```bash
# 将 deploy/nginx.conf 内容复制到 nginx 配置目录
cp deploy/nginx.conf /etc/nginx/conf.d/game-strategy-hub.conf

# 测试配置
nginx -t

# 重载 Nginx
systemctl reload nginx
```

#### 5. 安全组/防火墙配置
在阿里云控制台开放端口：
- **80** (HTTP)
- **443** (HTTPS) — 如需SSL

### 方式三：阿里云 Serverless（函数计算 FC）

适合低流量、按需付费场景：

1. 登录 [函数计算FC控制台](https://fcnext.console.aliyun.com/)
2. 创建服务 → 创建函数（选择 "静态网站" 模板）
3. 上传 `dist/` 文件夹内容
4. 触发器选择 HTTP 触发器，获取访问地址

## 📋 部署检查清单

- [ ] 本地 `npm run build` 构建成功
- [ ] `dist/index.html` 存在且可访问
- [ ] 服务器已安装 Nginx
- [ ] Nginx 配置文件正确放置
- [ ] 防火墙/安全组已开放80端口
- [ ] 域名DNS解析已指向服务器IP（如用域名）
- [ ] HTTPS证书已配置（可选）

## 🔧 运维常用命令

```bash
# 查看 Nginx 状态
systemctl status nginx

# 查看访问日志
tail -f /var/log/nginx/game-strategy-hub.access.log

# 查看错误日志
tail -f /var/log/nginx/game-strategy-hub.error.log

# 重启 Nginx
systemctl restart nginx

# 更新网站（只需重新运行部署脚本）
./deploy/deploy.sh
```

## 🌐 域名配置（可选）

1. 在阿里云域名控制台添加解析记录（A记录指向服务器IP）
2. 申请免费 SSL 证书（Let's Encrypt）：
```bash
# 安装 certbot
yum install -y certbot python3-certbot-nginx   # CentOS
apt install -y certbot python3-certbot-nginx     # Ubuntu

# 自动申请和配置证书
certbot --nginx -d your-domain.com
```

## ⚠️ 注意事项

1. **首次部署**请修改 `deploy/deploy.sh` 中的服务器IP地址
2. 确保 ECS 安全组允许 HTTP(80)/HTTPS(443) 入站流量
3. 如果使用域名，确保 DNS 解析生效后再测试
4. 建议定期备份 `dist/` 目录作为回滚版本
