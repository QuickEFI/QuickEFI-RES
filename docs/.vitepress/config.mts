import { defineConfig } from "vitepress"

export default defineConfig({
  lang: "zh-CN",
  title: "QuickEFI 资源站",
  description: "macOS 镜像直链、OpenCore 写盘指南与格式转换脚本",
  base: "/",
  cleanUrls: true,
  lastUpdated: true,
  head: [["meta", { name: "theme-color", content: "#1d4ed8" }]],
  sitemap: { hostname: "https://efires.opkg.cn" },
  themeConfig: {
    nav: [
      { text: "首页", link: "/" },
      { text: "资源下载", link: "/downloads" },
      { text: "主题", link: "/themes" },
      { text: "写盘指南", link: "/guide/" },
      { text: "格式转换", link: "/guide/convert" },
      { text: "文档", link: "https://efibox.opkg.cn/" },
      { text: "QuickEFI", link: "https://github.com/QuickEFI/QuickEFI" },
    ],
    sidebar: {
      "/guide/": [
        {
          text: "写盘指南",
          items: [
            { text: "概览", link: "/guide/" },
            { text: "在线版（REC）", link: "/guide/online" },
            { text: "离线版（PKG + UnPlugged）", link: "/guide/offline" },
            { text: "恢复版（R-Drive）", link: "/guide/recovery" },
            { text: "格式转换（DMG / ISO / CDR）", link: "/guide/convert" },
          ],
        },
      ],
    },
    outline: { level: [2, 3] },
    footer: {
      message: "镜像直链均指向 Apple 官方 CDN 或第三方共享站，本站只做索引，不转存镜像。",
      copyright: "QuickEFI · MIT License",
    },
    docFooter: { prev: "上一页", next: "下一页" },
    darkModeSwitchLabel: "主题",
    returnToTopLabel: "回到顶部",
    sidebarMenuLabel: "目录",
  },
})
