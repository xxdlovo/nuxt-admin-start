<script setup lang="ts">
definePageMeta({
  layout: 'docs',
  // 与默认系统文档一致，Markdown 查询和嵌套 UPage 不参与页面过渡。
  pageTransition: false
})

// doc/start/index.md 在 start 集合内的路径是 `/`。
const contentPath = '/'
</script>

<template>
  <DocsContentPage
    collection="start"
    route-prefix="/docs/start"
    :content-path="contentPath"
  />
</template>
