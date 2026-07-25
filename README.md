# 心理测试网站

一个简约、高级、有设计感的在线心理测试平台，包含 MBTI 人格测试和抑郁症筛查测试（PHQ-9）。

![React](https://img.shields.io/badge/React-18-blue)
![Node.js](https://img.shields.io/badge/Node.js-18-green)
![MongoDB](https://img.shields.io/badge/MongoDB-7-green)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3-purple)

---

## 功能特性

- **MBTI 人格测试** — 28题精简版，16种人格类型分析，含雷达图和职业建议
- **抑郁程度测试** — 基于标准 PHQ-9 量表，5级严重程度评估，含求助资源
- **用户系统** — 注册、登录、JWT 认证
- **历史记录** — 查看过往所有测试结果，时间线布局
- **响应式设计** — 支持桌面端和移动端
- **一键启动** — `npm run run` 自动启动所有服务

---

## 技术栈

| 层级 | 技术 |
|------|------|
| 前端框架 | React 18 |
| 样式方案 | Tailwind CSS |
| 动画库 | Framer Motion |
| 图标库 | Lucide React |
| 路由 | React Router v6 |
| HTTP 客户端 | Axios |
| 后端框架 | Node.js + Express |
| 数据库 | MongoDB + Mongoose |
| 认证方案 | JWT (JSON Web Token) |

---

## 项目结构

```
psychology-test/
├── package.json            # 根目录配置（一键启动）
├── start.js                # 一键启动脚本
├── .gitignore
├── README.md
├── DEPLOY.md               # 线上部署指南
│
├── server/                 # 后端
│   ├── package.json
│   ├── .env                # 环境变量（需手动创建）
│   ├── server.js           # 服务入口
│   ├── config/
│   │   └── db.js           # MongoDB 连接
│   ├── middleware/
│   │   └── auth.js         # JWT 认证中间件
│   ├── models/
│   │   ├── User.js         # 用户模型
│   │   ├── MBTIResult.js   # MBTI 结果模型
│   │   └── DepressionResult.js  # 抑郁测试结果模型
│   └── routes/
│       ├── auth.js         # 认证路由（注册/登录）
│       ├── mbti.js         # MBTI 测试路由
│       └── depression.js   # 抑郁测试路由
│
└── client/                 # 前端
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── vercel.json         # Vercel 部署配置
    ├── index.html
    └── src/
        ├── main.jsx        # 入口文件
        ├── index.css       # 全局样式
        ├── App.jsx         # 路由配置
        ├── utils/
        │   └── api.js      # Axios 封装
        ├── context/
        │   └── AuthContext.jsx  # 用户认证上下文
        ├── components/
        │   └── Navbar.jsx   # 导航栏组件
        └── pages/
            ├── Home.jsx          # 首页
            ├── Login.jsx         # 登录页
            ├── Register.jsx      # 注册页
            ├── MBTITest.jsx      # MBTI 测试页
            ├── DepressionTest.jsx # 抑郁测试页
            ├── History.jsx       # 历史记录页
            └── About.jsx         # 关于页
```

---

## 快速开始

### 环境要求

- Node.js >= 16
- MongoDB >= 5.0（本地或 Atlas 云数据库）

### 一键启动

```bash
# 1. 解压项目
cd psychology-test

# 2. 一键启动（自动检查 MongoDB、安装依赖、启动前后端）
npm run run
```

启动成功后，浏览器会自动打开 http://localhost:5173

> 如果 MongoDB 未安装，脚本会提示但继续启动前后端。测试题目可正常查看，但注册/登录/保存结果需要数据库支持。

### 手动启动（分步）

```bash
# 终端 1：启动后端
cd server
npm install
node server.js

# 终端 2：启动前端
cd client
npm install
npm run run    # 自动打开浏览器
```

### 环境变量

创建 `server/.env` 文件：

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/psychology-test
JWT_SECRET=your-secret-key
```

使用 MongoDB Atlas 云数据库时：

```env
PORT=5000
MONGODB_URI=mongodb+srv://用户名:密码@cluster0.xxxxx.mongodb.net/psychology-test?retryWrites=true&w=majority
JWT_SECRET=your-secret-key
```

---

## 页面预览

| 页面 | 路由 | 说明 |
|------|------|------|
| 首页 | `/` | Hero 区域 + 两个测试入口 |
| MBTI 测试 | `/mbti` | 28题答题 + 结果分析 |
| 抑郁测试 | `/depression` | PHQ-9 量表 + 评估建议 |
| 历史记录 | `/history` | 时间线布局（需登录） |
| 登录 | `/login` | 邮箱密码登录 |
| 注册 | `/register` | 用户名 + 邮箱 + 密码 |
| 关于 | `/about` | 测试说明与免责声明 |

---

## API 接口

### 认证

| 方法 | 路径 | 说明 |
|------|------|------|
| POST | `/api/auth/register` | 注册 |
| POST | `/api/auth/login` | 登录 |
| GET | `/api/auth/me` | 获取当前用户（需认证） |

### MBTI 测试

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/mbti/questions` | 获取 28 道题目 |
| POST | `/api/mbti/submit` | 提交答案（需认证） |
| GET | `/api/mbti/history` | 获取历史记录（需认证） |

### 抑郁测试

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/depression/questions` | 获取 9 道题目 |
| POST | `/api/depression/submit` | 提交答案（需认证） |
| GET | `/api/depression/history` | 获取历史记录（需认证） |

---

## 数据模型

### User
```
username  String   用户名（2-20字符）
email     String   邮箱（唯一）
password  String   密码（加密存储）
```

### MBTIResult
```
answers   Number[] 28个答案
result    String   人格类型（如 INTJ）
scores    Object   四维度得分（E/I/S/N/T/F/J/P）
```

### DepressionResult
```
answers    Number[] 9个答案（0-3）
totalScore Number   总分（0-27）
severity   String   严重程度（none/mild/moderate/moderately-severe/severe）
```

---

## 设计风格

- **配色**：深灰主色 + 紫罗兰强调色 + 薄荷绿(MBTI) + 天空蓝(抑郁)
- **字体**：Inter + PingFang SC + Microsoft YaHei
- **动画**：Framer Motion 页面过渡 + 选项微动效 + 数据可视化动画
- **风格**：极简主义，大量留白，低饱和度配色

---

## 线上部署

详见 [DEPLOY.md](./DEPLOY.md)

| 平台 | 用途 | 费用 |
|------|------|------|
| MongoDB Atlas | 云数据库 | 免费 |
| Render | 后端托管 | 免费 |
| Vercel | 前端托管 | 免费 |

---

## 注意事项

- 本测试仅供参考，不能替代专业心理咨询或诊断
- 如有严重心理困扰，请及时拨打心理援助热线：**400-161-9995**
- PHQ-9 量表由哥伦比亚大学开发，已通过国际临床验证

---

## 许可证

MIT License
