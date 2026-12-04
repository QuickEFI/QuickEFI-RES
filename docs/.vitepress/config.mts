import { defineConfig } from 'vitepress'
import { SITE_LOCALES, withPrefix } from './i18n.mjs'

function themeConfigFor(locale) {
  const p = locale.prefix
  const guideSidebarKey = withPrefix(p, '/guide/')

  return {
    nav: [
      { text: locale.nav.home, link: withPrefix(p, '/') },
      { text: locale.nav.downloads, link: withPrefix(p, '/downloads') },
      { text: locale.nav.themes, link: withPrefix(p, '/themes') },
      { text: locale.nav.guide, link: withPrefix(p, '/guide/') },
      { text: locale.nav.convert, link: withPrefix(p, '/guide/convert') },
      { text: locale.nav.docs, link: `https://efibox.opkg.cn/${p ? `${p}/` : ''}` },
      { text: locale.nav.project, link: 'https://github.com/QuickEFI/QuickEFI' },
    ],
    sidebar: {
      [guideSidebarKey]: [
        {
          text: locale.sidebar.guide,
          items: [
            { text: locale.sidebar.overview, link: withPrefix(p, '/guide/') },
            { text: locale.sidebar.online, link: withPrefix(p, '/guide/online') },
            { text: locale.sidebar.offline, link: withPrefix(p, '/guide/offline') },
            { text: locale.sidebar.recovery, link: withPrefix(p, '/guide/recovery') },
            { text: locale.sidebar.convert, link: withPrefix(p, '/guide/convert') },
          ],
        },
      ],
    },
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: locale.ui.searchButton,
            buttonAriaLabel: locale.ui.searchButton,
          },
          modal: {
            noResultsText: locale.ui.noResults,
            resetButtonTitle: locale.ui.resetSearch,
            footer: {
              selectText: locale.ui.select,
              navigateText: locale.ui.navigate,
              closeText: locale.ui.close,
            },
          },
        },
      },
    },
    outline: { level: [2, 3], label: locale.ui.outline },
    footer: {
      message: locale.ui.footerMessage,
      copyright: 'QuickEFI · MIT License',
    },
    docFooter: { prev: locale.ui.prev, next: locale.ui.next },
    lastUpdated: {
      text: locale.ui.lastUpdated,
      formatOptions: { dateStyle: 'short', timeStyle: 'short' },
    },
    editLink: {
      pattern: 'https://github.com/QuickEFI/QuickEFI-RES/edit/main/docs/:path',
      text: locale.ui.editLink,
    },
    darkModeSwitchLabel: locale.ui.darkMode,
    lightModeSwitchTitle: locale.ui.lightMode,
    darkModeSwitchTitle: locale.ui.darkModeTitle,
    sidebarMenuLabel: locale.ui.sidebarMenu,
    returnToTopLabel: locale.ui.backToTop,
    langMenuLabel: locale.ui.changeLanguage,
    skipToContentLabel: locale.ui.skipToContent,
    notFound: {
      title: locale.ui.notFoundTitle,
      quote: locale.ui.notFoundQuote,
      linkLabel: locale.ui.notFoundLink,
      linkText: locale.ui.notFoundLink,
    },
    i18nRouting: true,
  }
}

const locales: Record<string, unknown> = {}
for (const locale of SITE_LOCALES) {
  locales[locale.key] = {
    label: locale.label,
    lang: locale.lang,
    dir: locale.dir,
    title: locale.title,
    description: locale.description,
    ...(locale.key === 'root' ? {} : { link: `/${locale.prefix}/` }),
    themeConfig: themeConfigFor(locale),
  }
}

export default defineConfig({
  lang: 'zh-CN',
  title: 'QuickEFI 资源站',
  description: 'macOS 镜像直链、OpenCore 写盘指南与格式转换脚本',
  base: '/',
  cleanUrls: true,
  lastUpdated: true,
  head: [['meta', { name: 'theme-color', content: '#1d4ed8' }]],
  sitemap: { hostname: 'https://efires.opkg.cn' },
  locales,
})
