import { defineContentConfig, defineCollection } from '@nuxt/content'
import { resolve as resolvePath } from 'node:path'

// ============================================================================
// Nuxt Content 集合定义
//
// 文档源码放在项目根的 doc/ 下，而不是 Content 默认扫描的 content/，
// 因此必须在这里显式声明集合来源。缺少本文件时 Content 会回退到默认集合，
// `queryCollection('start')` 查不到任何文件，页面就会显示“找不到文档”。
//
// 集合内以来源目录为根：doc/start/index.md 对应内容路径 `/`，
// 其它文件（如 doc/start/guide.md）对应 `/guide`，应用路由为 /docs/start/guide。
// ============================================================================

export default defineContentConfig({
  collections: {
    start: defineCollection({
      type: 'page',
      source: {
        cwd: resolvePath('doc/start'),
        // 同时收集 .navigation.yml：它只用于生成目录标题/图标/排序，不会作为页面展示。
        include: '**/*.{md,yml}'
      }
    })
  }
})
