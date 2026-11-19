export default defineNuxtRouteMiddleware((to) => {
  // 文档站正式地址为 /docs/start/**。
  const startPrefix = '/docs/start'

  // 将旧的 /docs 入口集中放在中间件兼容，而不是保留同名页面文件，
  // 使 app/pages/docs/ 的目录结构能准确表达文档的路由层级。
  if (to.path === '/docs') {
    return navigateTo(startPrefix, { replace: true })
  }

  // /docs/start 已是规范路径，不能被下面的旧地址迁移规则二次改写。
  if (to.path === startPrefix || to.path.startsWith(`${startPrefix}/`)) {
    return
  }

  // 兼容重命名前的旧地址：/docs/module-a/** 与 /docs/main/** 都迁移到 /docs/start/**。
  for (const legacyPrefix of ['/docs/module-a', '/docs/main']) {
    if (to.path === legacyPrefix || to.path.startsWith(`${legacyPrefix}/`)) {
      return navigateTo(`${startPrefix}${to.path.slice(legacyPrefix.length)}`, { replace: true })
    }
  }

  if (to.path.startsWith('/docs/')) {
    // fullPath 同时保留查询参数和锚点，旧的分享链接迁移后仍能定位到原位置。
    return navigateTo(`${startPrefix}${to.fullPath.slice('/docs'.length)}`, { replace: true })
  }
})
