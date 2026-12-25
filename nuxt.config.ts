// ============================================================================
// 演示站（官网 + 文档 + 在线演示）
//
// 与 apps/playground 的区别：
//   - playground 是「最小接入示例」，只有 3 个配置文件，证明业务项目需要写多薄；
//   - 本目录是「可直接访问的站点」，额外带官网落地页、文档站和演示页。
//
// 后台的每一行代码都来自 layer（extends 引入），本应用不含任何后台实现。
//
// 基座层 packages/admin-core 提供：
//   - 认证 / RBAC / 系统管理 / tRPC + Drizzle 后端 / 主题 / i18n
//   - modules、runtimeConfig 默认值、css、icon、nitro、类型补丁
// 电商层 packages/admin-trade 在其上提供会员/商品/订单/支付/钱包。
//
// SSR 约定（参考 apps/demo/nuxt.config.ts 与系统文档「SEO」一节）：
//   - 顶层保持 Nuxt 默认 SSR，不要写 ssr: false（Nuxt 4.6 顶层关闭会产生全局
//     NUXT_NO_SSR，routeRules 里的 ssr: true 将无法生效）；
//   - 用 /** 规则让后台、登录等默认走 SPA，再对需要 SEO 的公开页面单独开启 SSR。
// ============================================================================
const isProduction = process.env.NODE_ENV === 'production'
const siteUrl = (process.env.NUXT_PUBLIC_SITE_URL?.trim() || 'http://localhost:3000').replace(/\/+$/, '')

const securityHeaders = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  // CSP 先用 Report-Only 观察，确认 Nuxt hydration、样式和 51.la 脚本后
  // 再逐步收紧为强制策略，避免直接阻断页面功能。
  'Content-Security-Policy-Report-Only': "default-src 'self'; script-src 'self' 'unsafe-inline' https://sdk.51.la; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; font-src 'self' data:; connect-src 'self' https://sdk.51.la https://*.51.la; worker-src 'self' blob:; frame-ancestors 'self'; base-uri 'self'; form-action 'self'",
  ...(isProduction ? { 'Strict-Transport-Security': 'max-age=31536000; includeSubDomains' } : {})
}

const noIndexHeaders = {
  'X-Robots-Tag': 'noindex, nofollow'
}

export default defineNuxtConfig({
  // 演示站接入完整能力（基座 + 电商层）。
  // 只需要系统管理的项目写 extends: ['xxdl-admin-core'] 即可，无需安装电商层。
  // xxdl-admin-trade 0.1.5 起层内已改为按包名 extends 'xxdl-admin-core'，不再需要本地补丁。
  extends: ['xxdl-admin-trade'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  app: {
    head: {
      htmlAttrs: {
        lang: 'zh-CN'
      }
    }
  },
  routeRules: {
    // 默认全部按 SPA 渲染（后台、登录、注册、演示页等自动继承）
    '/**': { ssr: false, headers: securityHeaders },
    // 需要 SEO 的公开页面开启 SSR
    '/': { ssr: true, prerender: true },
    '/landing': { ssr: true },
    '/docs/**': { ssr: true },
    // 仅补充 noindex headers，ssr 继承自 /**
    '/system/**': { headers: noIndexHeaders },
    '/login': { headers: noIndexHeaders },
    '/register': { headers: noIndexHeaders }
  },
  runtimeConfig: {
    public: {
      siteUrl
    }
  },
  modules: [
    // 演示站专用：文档页依赖 @nuxt/content + MDC。
    // 先从项目根目录注册 MDC。@nuxt/content 随后会复用该实例，
    // 避免 pnpm 隔离依赖布局下无法从内容模块内部定位 MDC。
    '@nuxtjs/mdc',
    // @nuxt/content 负责扫描 content.config.ts 并注册 Markdown 查询与渲染能力。
    // @nuxtjs/mdc 同样在 package.json 中显式声明，以适配 pnpm 的严格依赖解析。
    '@nuxt/content'
  ],
  devServer: {
    host: '0.0.0.0',
    port: 3000
  }
})
