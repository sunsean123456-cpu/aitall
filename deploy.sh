#!/bin/bash
# AI Echo 部署脚本 - 阿里云 Ubuntu 26.04

set -e

echo "=== 1. 更新系统 ==="
apt update && apt upgrade -y

echo "=== 2. 安装基础工具 ==="
apt install -y curl git nginx

echo "=== 3. 安装 Node.js 20 ==="
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt install -y nodejs

echo "=== 4. 安装 Docker ==="
curl -fsSL https://get.docker.com | bash
systemctl enable docker
systemctl start docker

echo "=== 5. 创建应用目录 ==="
mkdir -p /opt/ai-echo
cd /opt/ai-echo

echo "=== 6. 克隆代码（请替换为你的 GitHub 仓库地址）==="
# git clone https://github.com/你的用户名/ai-echo.git .

echo "=== 7. 安装后端依赖 ==="
cd /opt/ai-echo/backend
npm install

echo "=== 8. 配置环境变量 ==="
cat > .env << EOF
DATABASE_URL="postgresql://ai_echo:your_password@localhost:5432/ai_echo"
JWT_SECRET="your-secret-key-change-this"
PORT=5000
EOF

echo "=== 9. 安装 PostgreSQL ==="
apt install -y postgresql postgresql-contrib
systemctl enable postgresql
systemctl start postgresql

echo "=== 10. 创建数据库 ==="
sudo -u postgres psql -c "CREATE USER ai_echo WITH PASSWORD 'your_password';"
sudo -u postgres psql -c "CREATE DATABASE ai_echo OWNER ai_echo;"
sudo -u postgres psql -c "GRANT ALL PRIVILEGES ON DATABASE ai_echo TO ai_echo;"

echo "=== 11. 运行数据库迁移 ==="
cd /opt/ai-echo/backend
npx prisma migrate deploy
npx prisma generate

echo "=== 12. 构建前端 ==="
cd /opt/ai-echo
npm install
npm run build

echo "=== 13. 配置 Nginx ==="
cat > /etc/nginx/sites-available/ai-echo << 'EOF'
server {
    listen 80;
    server_name 39.96.207.178;  # 替换为你的域名

    # 前端静态文件
    root /opt/ai-echo/build;
    index index.html;

    # API 反向代理
    location /api {
        proxy_pass http://localhost:5000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }

    # SPA 路由支持
    location / {
        try_files $uri $uri/ /index.html;
    }
}
EOF

ln -sf /etc/nginx/sites-available/ai-echo /etc/nginx/sites-enabled/
nginx -t
systemctl restart nginx

echo "=== 14. 设置 PM2 进程管理 ==="
npm install -g pm2
cd /opt/ai-echo/backend
pm2 start npm --name "ai-echo-backend" -- start
pm2 save
pm2 startup

echo "=== 部署完成 ==="
echo "访问地址：http://39.96.207.178"
echo ""
echo "️  还需要做的："
echo "1. 修改 .env 中的 DATABASE_URL 和 JWT_SECRET"
echo "2. 如果有域名，修改 nginx 配置中的 server_name"
echo "3. 配置 SSL 证书（可选）"
