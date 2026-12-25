# nuxt-admin-start

[xxdl-nuxt-admin](https://github.com/xxdlovo/xxdl-nuxt-admin) 的**最小依赖项目**，用来测试从 npm 安装的 `xxdl-admin-core` / `xxdl-admin-trade` 包能否在普通业务项目中正常安装、启动和运行。

## 这个项目是什么

- 后台的页面、组件、composable、store、tRPC 接口、Drizzle 数据访问、RBAC、主题、i18n 等**全部来自 npm 包 `xxdl-admin-trade`（及其依赖的 `xxdl-admin-core`）**，本仓库不包含后台实现。
- 项目根目录的 [nuxt.config.ts](nuxt.config.ts) 通过 `extends: ['xxdl-admin-trade']` 引入电商层，基座层由电商层自动带入。
- 本仓库只保留宿主项目自己真正用到的依赖（页面直接引用的包、Nuxt 模块、图标集、`xxdl-admin-trade`），其余依赖都由层包在自己的 `package.json` 中声明。这样如果层包漏声明依赖或发布包结构有问题，会在这里暴露出来。
- 与 monorepo 中的 `apps/playground` 目标一致，但这里使用的是 **npm 上发布的包**，并额外带了一份演示站页面（landing / docs / demo）用于页面级冒烟测试。
- 渲染模式参考上游 `apps/demo`：顶层保持 Nuxt 默认 SSR，用 `routeRules` 让 `/**` 默认 SPA，仅对 `/`、`/landing`、`/docs/**` 等公开页面开启 SSR；`/system/**`、`/login`、`/register` 保持 SPA 并设置 `noindex`。

## 当前依赖的包版本

以 [package.json](package.json) 为准，目前验证的是：

- `xxdl-admin-trade`: `^0.1.8`（会自动带入 `xxdl-admin-core@^0.1.7`）
- `nuxt`: `^4.6.0`
- `@nuxt/ui`: `^4.13.0`
- `vue`: `^3.5.45`
- 其余与 npm 包（`xxdl-admin-trade` / `xxdl-admin-core`）中同名的依赖，版本范围与 npm 包 `package.json` 保持一致，以 npm 包为准。

上游发布新版本后如何更新，见下面「更新 npm 包版本」一节。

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
#   NUXT_PUBLIC_SITE_URL    可选，站点对外地址（canonical / sitemap 等 SEO 用），如 https://your-domain.com

# 3. 数据库初始化
# xxdl-admin-core 0.1.7+ 启动时会自动执行 SQL 迁移：
# - 全新空库：直接启动即可自动建表并初始化数据（默认管理员 admin / adminadmin）
# - 已有业务表的库：需先按「数据迁移」文档创建 __drizzle_migrations 表并标记
#   已执行过 001init.sql，否则启动会被迁移门禁拦截并返回 503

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

## 更新 npm 包版本

上游仓库 `xxdl-nuxt-admin` 发布新版本的 `xxdl-admin-core` / `xxdl-admin-trade` 后，按下面步骤更新本项目：

1. 查看 npm 上的最新版本：

   ```bash
   npm view xxdl-admin-trade version
   npm view xxdl-admin-core version
   ```

2. 修改 [package.json](package.json)：
   - 把 `devDependencies` 里的 `xxdl-admin-trade` 改为最新版本（当前为 `^0.1.8`），`xxdl-admin-core` 会随 `xxdl-admin-trade` 自动安装，无需单独声明；
   - 把本仓库中与 npm 包**同名**的依赖版本改成与 npm 包 `package.json` 声明的一致（以 npm 包为准）。npm 包内依赖包含 `dependencies`、`peerDependencies` 和 `devDependencies`。

   可用以下命令查看 npm 包当前声明的依赖版本，对照本仓库 `package.json` 修改同名项：

   ```bash
   npm view xxdl-admin-trade@latest dependencies peerDependencies --json
   npm view xxdl-admin-core@latest dependencies peerDependencies devDependencies --json
   ```

   例如层包声明 `vue: ^3.5.45`、`@nuxt/ui: ^4.13.0`、`nuxt: ^4.6.0`、`typescript: ^5.9.3`、`@types/node: ^26.6.2`、`@iconify-json/tabler: ^1.2.39`，本项目中的同名依赖就使用这些版本范围。

3. 安装依赖并确认 lockfile 更新：

   ```bash
   pnpm install
   ```

   如果使用国内镜像（如 npmmirror）且提示最新版本找不到（例如 `No matching version found for nuxt-i18n-micro@^4.1.7`），说明镜像尚未同步，可临时改用官方源安装：

   ```bash
   pnpm install --registry https://registry.npmjs.org/
   ```

   安装完成后可以检查实际安装的层包版本：

   ```bash
   pnpm list xxdl-admin-trade xxdl-admin-core --depth 1
   ```

4. 数据库迁移（从旧版本升级时需要注意）：
   - `xxdl-admin-core@0.1.7` 起内置启动时自动 SQL 迁移，使用 `__drizzle_migrations` 记录执行情况；
   - 全新空库会自动执行 `admin-core` / `admin-trade` 的 `001init.sql`；
   - **已有数据的库**如果还没有 `__drizzle_migrations` 表，启动会报 `Pre-start migration check failed` 且业务接口返回 503。此时需要按官方文档 [数据迁移](https://nuxtadmin.devitem.top/docs/main/reference/data-migration) 先创建记录表，并把 `admin-core`、`admin-trade` 的 `001init.sql` 标记为已执行，然后重启服务。

5. 启动并验证：

   ```bash
   pnpm dev
   ```

   启动日志中应看到 `[sql-migrations] No pending migrations, system can start`。

   按上面「怎么用它验证 npm 包」一节逐页检查；需要时再执行 `pnpm build` 验证生产构建。确认无误后提交 `package.json` 和 `pnpm-lock.yaml`。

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
