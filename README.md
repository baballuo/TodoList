# TodoList

一个全栈待办事项管理应用，支持任务管理和日历视图。

## 技术栈

### 前端
- **框架**: React 19 + TypeScript
- **构建工具**: Vite
- **样式**: Tailwind CSS 4
- **状态管理**: Zustand
- **日历组件**: FullCalendar
- **HTTP 客户端**: Axios
- **图标**: Lucide React

### 后端
- **框架**: NestJS + TypeScript
- **ORM**: Prisma
- **数据库**: SQLite (开发环境)

## 快速开始

### 环境要求

- Node.js >= 18
- npm 或 pnpm

### 1. 安装依赖

```bash
# 安装前端依赖
cd client
npm install

# 安装后端依赖
cd ../server
npm install
```

### 2. 配置环境变量

```bash
cd server
cp .env.example .env
```

`.env` 文件内容：
```
DATABASE_URL="file:./dev.db"
```

### 3. 初始化数据库

```bash
cd server
npx prisma generate
npx prisma migrate dev
```

### 4. 启动开发服务器

```bash
# 启动后端服务 (端口: 3001)
cd server
npm run start:dev

# 启动前端服务 (端口: 5173)
cd client
npm run dev
```

访问 http://localhost:5173 查看应用。

## 项目结构

```
TodoList2/
├── client/          # 前端 React 应用
│   ├── src/
│   │   ├── components/    # React 组件
│   │   ├── lib/           # 工具函数
│   │   ├── stores/        # Zustand 状态管理
│   │   └── ...
│   └── package.json
│
├── server/          # 后端 NestJS 应用
│   ├── src/
│   │   ├── modules/       # 业务模块
│   │   ├── prisma/        # Prisma 配置
│   │   └── ...
│   ├── prisma/            # 数据库 schema
│   └── package.json
│
└── README.md
```

## 构建生产版本

### 前端构建

```bash
cd client
npm run build
```

构建产物在 `client/dist/` 目录。

### 后端构建

```bash
cd server
npm run build
```

构建产物在 `server/dist/` 目录。

## 开发命令

### 前端

```bash
cd client
npm run dev      # 启动开发服务器
npm run build    # 构建生产版本
npm run lint     # 代码检查
npm run preview  # 预览生产构建
```

### 后端

```bash
cd server
npm run start:dev    # 启动开发服务器
npm run start:debug  # 启动调试模式
npm run build        # 构建生产版本
npm run start:prod   # 运行生产版本
npm run lint         # 代码检查
npm run test         # 运行测试
```

## 数据库迁移

```bash
cd server

# 创建迁移
npx prisma migrate dev --name <migration-name>

# 重置数据库
npx prisma migrate reset

# 打开 Prisma Studio
npx prisma studio
```

## 后续拓展思路

### 即将实现

- [ ] **邮件提醒功能**
  - 使用 `nodemailer` 发送任务提醒邮件
  - 支持自定义提醒时间（任务开始前 15 分钟、1 小时、1 天等）
  - 任务即将到期/逾期时自动发送通知
  - 每日/每周任务摘要邮件

- [ ] **QQ 机器人集成**
  - 基于 `napcat` 或 `go-cqhttp` 框架
  - 支持通过 QQ 消息添加/查看/完成任务
  - 私聊/群聊指令支持：
    - `/添加待办 [内容] [时间]` - 创建新任务
    - `/查看待办` - 查看今日任务
    - `/完成任务 [ID]` - 标记任务完成
  - 任务到期时 QQ 消息推送提醒

### 规划中

- [ ] **移动端适配**
  - 使用 `Tailwind CSS` 响应式设计
  - PWA 支持，支持添加到主屏幕
  - 移动端推送通知

- [ ] **团队协作**
  - 多用户支持（增加用户认证系统）
  - 任务共享与分配
  - 团队日历视图

- [ ] **数据可视化**
  - 任务完成率统计图表
  - 每周/每月工作量分析
  - 任务分类饼图

- [ ] **任务标签与优先级**
  - 自定义标签系统（工作、生活、学习等）
  - 任务优先级排序
  - 标签筛选与搜索

- [ ] **子任务支持**
  - 任务可拆分为多个子任务
  - 子任务独立完成状态
  - 进度条展示

- [ ] **附件功能**
  - 任务关联文件/图片
  - 本地或云存储集成（OSS/S3）

- [ ] **定时任务**
  - 重复任务（每天/每周/每月）
  - Cron 表达式支持

- [ ] **多平台提醒**
  - 微信机器人通知
  - 钉钉/飞书机器人集成
  - Telegram Bot 支持

- [ ] **第三方日历同步**
  - Google Calendar 集成
  - Outlook 日历同步
  - iCal 标准支持

### 技术优化

- [ ] **性能优化**
  - 前端虚拟列表（大量任务时）
  - 接口缓存策略（Redis）
  - 数据库查询优化

- [ ] **容器化部署**
  - Docker Compose 一键部署
  - Nginx 反向代理配置
  - CI/CD 自动化流程

- [ ] **数据库升级**
  - 生产环境切换到 PostgreSQL/MySQL
  - 数据备份与恢复机制

## License

Licensed under the [Apache License, Version 2.0](LICENSE)
