# HAN · 个人作品站

个人官网源码：介绍、作品与经历、中英切换、留言表单，以及基于 MySQL 的注册登录。

联系：`han001217@163.com`  
仓库：https://github.com/hanerni-00/han-portfolio-

## 技术栈

TypeScript · Next.js (App Router) · React · Tailwind CSS · mysql2 · jose · bcryptjs

## 本地运行

**Windows（PowerShell）**

```powershell
npm install
copy .env.example .env.local
```

**macOS / Linux**

```bash
npm install
cp .env.example .env.local
```

1. 在 `.env.local` 填写 MySQL 与 `AUTH_SECRET`
2. 执行 `scripts/create-login-table.sql` 建表
3. `npm run dev`，打开 http://localhost:3000

| 路径 | 说明 |
|------|------|
| `/` | 首页 |
| `/register` | 注册 |
| `/login` | 登录 |

## 主要目录

| 路径 | 说明 |
|------|------|
| `src/i18n/dictionaries.ts` | 中英文案 |
| `src/app/api/**/route.ts` | 接口 |
| `src/lib/db.ts` | MySQL |
| `src/lib/auth.ts` | 密码与登录态 |
| `src/lib/http.ts` / `api.ts` | 前端请求 |

`.env.local` 含数据库密码，请勿提交。
