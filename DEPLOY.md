# 部署指南

将心理测试网站部署到线上，需要三步：数据库 → 后端 → 前端。

---

## 第一步：部署数据库（MongoDB Atlas）

1. 打开 https://www.mongodb.com/atlas
2. 点击 **Start Free**，用邮箱或 Google 注册
3. 创建集群：
   - 套餐选 **M0 FREE**
   - 地区选 **Singapore** 或 **Hong Kong**
   - 点击 **Create Cluster**
4. 创建数据库用户：
   - 左侧 **Database Access** → **Add New Database User**
   - 输入用户名和密码，记住密码
   - 权限选 **Read and write to any database**
5. 获取连接字符串：
   - 左侧 **Database** → 点击 **Connect** → **Drivers**
   - 选择 **Node.js**，复制连接字符串
   - 把 `<password>` 替换成你刚才设的密码
   - 把 `myFirstDatabase` 换成 `psychology-test`
   - 最终格式：`mongodb+srv://用户名:密码@cluster0.xxxxx.mongodb.net/psychology-test?retryWrites=true&w=majority`

---

## 第二步：部署后端（Render）

1. 打开 https://render.com
2. 用 GitHub 账号注册并登录
3. 新建 Web Service：
   - 点击 **New +** → **Web Service**
   - 连接你的 GitHub 仓库（需先推送到 GitHub）
   - 或直接选 **Deploy from GitHub repo**
4. 配置：
   - **Name**: `psychology-test-api`
   - **Region**: Singapore
   - **Root Directory**: `server`
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
5. 添加环境变量（Environment）：
   - `PORT` = `10000`（Render 自动分配，也可以不填）
   - `MONGODB_URI` = 你复制的 MongoDB Atlas 连接字符串
   - `JWT_SECRET` = 任意长字符串（如 `your-secret-key-2024`）
6. 点击 **Create Web Service**
7. 等待部署完成，复制 Render 给你的网址（如 `https://psychology-test-api.onrender.com`）

> 免费套餐：15分钟后无访问会自动休眠，首次访问需要等 30 秒唤醒。

---

## 第三步：部署前端（Vercel）

1. 打开 https://vercel.com
2. 用 GitHub 账号注册并登录
3. 点击 **Add New Project** → 导入你的 GitHub 仓库
4. 配置：
   - **Framework Preset**: Vite
   - **Root Directory**: `client`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. 添加环境变量：
   - `VITE_API_URL` = `https://你的render域名/api`
   - 例如：`VITE_API_URL=https://psychology-test-api.onrender.com/api`
6. 点击 **Deploy**
7. 等待部署完成，Vercel 会给你一个网址（如 `https://psychology-test.vercel.app`）

---

## 最终效果

- 前端网址：`https://你的项目名.vercel.app`
- 后端 API：`https://你的项目名.onrender.com/api`
- 数据库：MongoDB Atlas 云端

访问前端网址即可使用完整功能（注册、登录、测试、保存历史记录）。

---

## 快速部署（不推 GitHub）

如果你不想推 GitHub，可以用 Vercel CLI 和 Render CLI：

```bash
# 安装 Vercel CLI
npm i -g vercel

# 登录
vercel login

# 进入 client 目录部署前端
cd client
vercel --prod

# 按提示设置环境变量 VITE_API_URL
```

Render 后端则需要通过 GitHub 或手动上传代码部署。
