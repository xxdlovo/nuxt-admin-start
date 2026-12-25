# nuxt-admin-start

[xxdl-nuxt-admin](https://github.com/xxdlovo/xxdl-nuxt-admin) 的**最小依赖项目**，用来测试从 npm 安装的 `xxdl-admin-core` / `xxdl-admin-trade` 包能否在普通业务项目中正常安装、启动和运行。

## 这个项目是什么

- 后台的页面、组件、composable、store、tRPC 接口、Drizzle 数据访问、RBAC、主题、i18n 等**全部来自 npm 包 `xxdl-admin-trade`（及其依赖的 `xxdl-admin-core`）**，本仓库不包含后台实现。
- 项目根目录的 [nuxt.config.ts](nuxt.config.ts) 通过 `extends: ['xxdl-admin-trade']` 引入电商层，基座层由电商层自动带入。
- 本仓库只保留宿主项目自己真正用到的依赖（页面直接引用的包、Nuxt 模块、图标集、`xxdl-admin-trade`），其余依赖都由层包在自己的 `package.json` 中声明。这样如果层包漏声明依赖或发布包结构有问题，会在这里暴露出来。
- 与 monorepo 中的 `apps/playground` 目标一致，但这里使用的是 **npm 上发布的包**，并额外带了一份演示站页面（landing / docs / demo）用于页面级冒烟测试。

## 当前依赖的包版本

以 [package.json](package.json) 为准，目前验证的是：

- `xxdl-admin-trade`: `^0.1.5`（会自动带入 `xxdl-admin-core@^0.1.4`）
- `nuxt`: `4.6.4`
- `@nuxt/ui`: `4.13.0`
- `vue`: `3.5.45`

每次上游发布新版本后，更新 `package.json`、执行 `pnpm install` 并重新启动项目即可验证新包。

## 环境要求

- Node.js：建议 `22.21+` / `24.11+` / `26+`（Nuxt 4.6 对 Node 25.x 会给出不受支持的警告）
- 包管理器：pnpm
- 数据库：MySQL

## 快速开始

```bash
# 1. 安装依赖（postinstall 会自动执行 nuxt prepare）
pnpm install

# 2. 配置环境变量
cp .env.example .env
# 按实际环境填写 DB_HOST / DB_PORT / DB_DATABASE / DB_USER / DB_PASSWORD
# 并生成密钥：
#   NUXT_APP_SECRET         nuxt-auth-utils 0.6+ 封存 Session 用，推荐 openssl rand -base64 32
#   NUXT_SESSION_PASSWORD   基座层用于验证码签名与“记住我”加密，至少 32 位随机字符串
#   NUXT_PAY_CONFIG_KEY     支付渠道密钥加密用（32 字节 base64）

# 3. 初始化数据库
# 依次执行 xxdl-admin-core 与 xxdl-admin-trade 包内 sql/ 目录下的脚本，
# 具体顺序见 xxdl-admin-trade 的 README「初始化数据库」一节。

# 4. 启动开发服务
pnpm dev
```

启动后访问：

- 后台登录页：<http://127.0.0.1:3000/login>
- 演示站首页：<http://127.0.0.1:3000/landing>
- 业务文档：<http://127.0.0.1:3000/docs/start>
- 演示页：<http://127.0.0.1:3000/demo>

## 怎么用它验证 npm 包

1. 在 monorepo 中发布新版本后，修改本仓库 `package.json` 里的 `xxdl-admin-trade` 版本；
2. 执行 `pnpm install`，确认安装过程中没有无法解析的依赖或 peer 错误；
3. 启动 `pnpm dev`，检查以下页面和接口是否正常：
   - 登录页与登录后的后台首页 `/system/home`
   - 用户 / 角色 / 菜单等基座页面（`/system/user`、`/system/role`、`/system/menu`）
   - 商品 / 会员 / 订单 / 支付渠道等电商页面（`/system/goods`、`/system/member`、`/system/order`、`/system/pay-channel`）
   - 站点页面 `/landing`、`/demo`、`/docs/start`
4. 可选执行 `pnpm build` 验证生产构建是否正常。

## 目录说明

| 路径 | 说明 |
| --- | --- |
| [nuxt.config.ts](nuxt.config.ts) | 宿主配置，核心是一行 `extends: ['xxdl-admin-trade']` |
| [content.config.ts](content.config.ts) | 本仓库文档站的 Content 集合定义（`start` 集合读取 `doc/start`） |
| `app/` | 本仓库自己的演示站页面（landing / docs / demo）、布局、中间件和语言包 |
| `doc/start/` | 文档站 Markdown 内容 |
| `server/` | 空目录；接口全部来自层包 |
| `.env.example` | 环境变量模板 |

## 相关链接

- 上游仓库：<https://github.com/xxdlovo/xxdl-nuxt-admin>
- npm 包：`xxdl-admin-core`、`xxdl-admin-trade`
