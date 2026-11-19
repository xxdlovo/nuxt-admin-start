<script setup lang="ts">
// 显式导入复用的正文组件，而不是完全依赖 Nuxt 自动导入，可让 Vue/TypeScript
// 在编辑器及增量生成 .nuxt 类型文件期间都能确定组件的 props 类型。
import DocsContentPage from '~/components/docs/DocsContentPage.vue'

definePageMeta({
  layout: 'docs',
  // 页面包含异步 Markdown 查询，关闭过渡以避免切换时卸载旧正文。
  pageTransition: false
})

const route = useRoute()
// 应用路由 /docs/start/... 对应 start 集合内的 /...。
// 例如 doc/start/guide.md 的访问地址为 /docs/start/guide。
const contentPath = computed<string>(() => route.path.replace(/^\/docs\/start(?=\/|$)/, '') || '/')
</script>

<template>
  <DocsContentPage
    collection="start"
    route-prefix="/docs/start"
    :content-path="contentPath"
  />
</template>
