# Podcast Platform 播客平台

🎙️ 一个现代的播客平台 Web 应用，基于 Next.js 16 构建，支持播客浏览、上传、播放和管理。

![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind CSS-4.0-38bdf8)
![React](https://img.shields.io/badge/React-19-61dafb)

## ✨ 特性

### 🎨 现代技术栈

- **Next.js 16** - 采用最新的 App Router 架构
- **React 19** - 使用最新版本的 React，搭配 React Compiler 优化
- **TypeScript** - 完整的类型安全支持
- **Tailwind CSS v4** - 现代 CSS 框架，支持 CSS 变量架构

### 🔐 身份认证

- **Better Auth** - 全栈 TypeScript 认证框架
- **多种登录方式** - 支持邮箱/密码注册登录，以及 GitHub OAuth
- **会话管理** - 安全的会话存储与管理
- **Zustand 状态管理** - 客户端认证状态持久化

### 🎵 播客功能

- **播客浏览** - 首页展示播客网格，支持搜索过滤
- **播客上传** - 认证用户可以上传自己的播客
- **播客详情** - 查看播客详细信息
- **音频播放器** - 全局音频播放器，支持播放控制

### 🎯 用户体验

- **深色/浅色主题** - 支持明暗主题切换
- **响应式设计** - 完美适配各种设备尺寸
- **shadcn/ui 组件** - 高质量的 UI 组件库
- **国际化支持** - 使用 next-intl 支持多语言

### 🗄️ 数据管理

- **Prisma ORM** - 类型安全的数据库操作
- **SQLite 开发** - 轻量级本地开发数据库
- **PostgreSQL 生产** - 生产环境支持 PostgreSQL

## 🚀 快速开始

### 前置要求

- Node.js 18+
- npm / yarn / pnpm / bun

### 安装依赖

```bash
npm install
```

### 数据库设置

```bash
# 生成 Prisma 客户端
npx prisma generate

# 推送数据库 schema
npx prisma db push
```

### 启动开发服务器

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000)

### 构建生产版本

```bash
npm run build
npm run start
```

## 📁 项目结构

```
src/
├── app/                    # Next.js App Router 页面
│   ├── [locale]/          # 国际化路由
│   │   ├── page.tsx      # 首页
│   │   ├── auth/         # 认证页面
│   │   ├── podcast/      # 播客详情
│   │   ├── upload/       # 上传播客
│   │   └── profile/      # 用户资料
│   └── api/              # API 路由
│       └── auth/         # 认证 API
├── components/            # React 组件
│   ├── ui/              # shadcn/ui 组件
│   ├── AudioPlayer.tsx  # 音频播放器
│   ├── Navbar.tsx       # 导航栏
│   └── PodcastCard.tsx  # 播客卡片
├── lib/                  # 工具库
│   ├── auth.ts          # 服务端认证
│   ├── auth-client.ts   # 客户端认证
│   ├── store.ts         # Zustand 状态管理
│   └── db.ts            # 数据库连接
└── generated/           # Prisma 生成的代码
```

## 🛠️ 环境变量

在项目根目录创建 `.env` 文件：

```env
# 数据库连接
DATABASE_URL="file:./dev.db"

# GitHub OAuth（可选）
GITHUB_CLIENT_ID=""
GITHUB_CLIENT_SECRET=""
```

## 🔧 可用命令

| 命令 | 描述 |
|------|------|
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 构建生产版本 |
| `npm run start` | 启动生产服务器 |
| `npx prisma generate` | 生成 Prisma 客户端 |
| `npx prisma db push` | 推送 schema 到数据库 |
| `npx prisma studio` | 打开 Prisma Studio |

## 📄 许可证

MIT License
