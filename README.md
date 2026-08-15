# 中医问诊系统 · Render 部署版

由腾讯云 CloudBase 迁移至 Render，前端不变，后端从 CloudBase SDK 改为 Express + SQLite。

## 项目结构

```
问诊系统/
├── server.js          # Express 服务器（静态托管 + REST API）
├── db.js               # SQLite 数据库层
├── package.json
├── render.yaml         # Render 部署配置
├── .gitignore
├── public/             # 前端静态文件
│   ├── index.html      # 主页（卷次选择）
│   ├── question.html   # 问卷页面
│   ├── admin.html      # 医生后台（服务端鉴权）
│   ├── css/style.css
│   └── js/
│       ├── config.js   # API 配置
│       ├── questions.js # 题目数据（8卷134题）
│       ├── common.js    # 工具函数
│       └── api.js       # 数据存储封装（替代原 cloudbase.js）
└── data/               # SQLite 数据库（运行时自动创建）
    └── tcm.db
```

## 本地开发

### 前提

- Node.js >= 18

### 步骤

```bash
# 1. 安装依赖
npm install

# 2. 启动服务器
npm start

# 3. 打开浏览器
#    患者端: http://localhost:3000
#    问卷:   http://localhost:3000/question.html?volume=卷一
#    后台:   http://localhost:3000/admin.html  (密钥: tcm-doctor-2026)
```

### 前后端分离开发（可选）

如需单独调试前端（如用 VS Code Live Server）：

1. 编辑 `public/js/config.js`，设置 `baseUrl: 'http://localhost:3000'`
2. 后端 `npm start`，前端用其他工具在 `public/` 目录起服务
3. 开发完毕后记得把 `baseUrl` 改回空字符串

## 部署到 Render

### 方式 A：Blueprint 部署（推荐）

1. 将本项目推送到 GitHub/GitLab 仓库
2. Render 控制台 → New → Blueprint
3. 选择仓库，Render 会自动读取 `render.yaml` 创建服务
4. 部署完成后获得 `https://xxx.onrender.com` 地址

### 方式 B：手动创建

1. Render 控制台 → New → Web Service
2. 连接 GitHub 仓库
3. 填写配置：
   - Runtime: Node
   - Build Command: `npm install`
   - Start Command: `node server.js`
4. 添加环境变量（可选）：
   - `ADMIN_KEY`: 自定义管理密钥（默认 `tcm-doctor-2026`）
   - `DB_PATH`: 数据库路径（默认 `./data/tcm.db`）
5. 部署

### 部署后验证

- 患者端: `https://你的域名.onrender.com/`
- 问卷: `https://你的域名.onrender.com/question.html?volume=卷一`
- 后台: `https://你的域名.onrender.com/admin.html`

## API 接口

| 方法 | 路径 | 鉴权 | 说明 |
|------|------|------|------|
| POST | `/api/admin/login` | 无 | 管理员登录，返回令牌 |
| POST | `/api/submissions` | 无 | 提交问卷 |
| GET | `/api/submissions` | Bearer | 获取所有提交 |
| GET | `/api/submissions/:id` | Bearer | 获取单条详情 |
| DELETE | `/api/submissions/:id` | Bearer | 刢单条 |
| DELETE | `/api/submissions` | Bearer | 清空全部 |

## 数据持久性说明

> Render 免费版 Web Service 会在 15 分钟无访问后休眠，重启时文件系统重置，SQLite 数据会丢失。

三种解决方案（按推荐度排序）：

1. **Render 持久磁盘**（Starter 计划 $7/月）：挂载 Disk 到 `./data/` 目录，SQLite 数据持久化
2. **Render PostgreSQL**：把 `db.js` 换成 `pg` 实现（接口不变），免费版 90 天后过期
3. **外部 SQLite 服务**（如 Turso）：免费且持久，但需注册第三方服务

本地开发不受此限制——SQLite 文件正常持久化。

## 自定义

### 修改管理员密钥

在 Render 控制台设置环境变量 `ADMIN_KEY` 为自定义值，或编辑 `server.js` 第 12 行的默认值。

### 修改题目

编辑 `public/js/questions.js`，在 `volumes` 数组中增删卷次或题目，主页自动适配。

## 技术栈

- 后端: Express 4 + sql.js（SQLite WASM 实现，零原生编译依赖）
- 前端: 原生 HTML/CSS/JS（无框架、无构建工具）
- 部署: Render Web Service
# tcmqa
