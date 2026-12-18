---
layout: home

hero:
  name: QuickEFI 资源站
  text: macOS 安装镜像与写盘资源
  tagline: 在线恢复、离线 PKG、R-Drive 恢复版，全部直链；配套 OpenCore 写盘与格式转换脚本
  actions:
    - theme: brand
      text: 浏览全部资源
      link: /downloads
    - theme: alt
      text: 离线安装盘怎么做
      link: /guide/offline

features:
  - title: 三类镜像
    details: 在线版用 macrecovery 联网恢复；离线版是 Apple 官方 InstallAssistant.pkg；恢复版是 R-Drive 的 .rdr 分卷，覆盖 Lion 到 Tahoe。
  - title: 预制主题
    details: 已收录 15 款 OC 主题（ModernView、Blackosx、Nordic、EnterTwilight 等），支持预览背景与图标，可直接在 QuickEFI 主题市场安装。
  - title: Windows 也能用
    details: 离线版不转换格式，直接把 PKG 放进 U 盘的数据分区，进 Recovery 后由 UnPlugged 现场解包安装。
  - title: 只做索引
    details: 所有文件都来自 Apple CDN 或共享站，本站不放镜像本体，只维护直链、校验信息与使用说明。
  - title: 数据同源
    details: QuickEFI 客户端与本站共用同一份 releases.json，索引更新一次，两边同时生效。
---

## 怎么选

| 需求 | 选哪种 | 说明 |
| --- | --- | --- |
| 机器有可用网卡 | 在线版（REC） | 700MB 左右，装的时候联网下载剩余内容 |
| 机器没有可用网卡 / 想离线装 | 离线版（PKG） | 12~19GB，U 盘要 16GB 起，Tahoe 建议 32GB |
| 想整盘还原（含已装系统） | 恢复版（R-Drive） | 8~14GB 分卷，需要装有 R-Drive Image |
| 做虚拟机（VMware/PD） | 离线版再转 DMG/ISO | 转换脚本只在 macOS/Linux 上跑，见 [格式转换](/guide/convert) |

## 版本覆盖

- **10.7 ~ 10.12**：Apple 官方 dmg（`InstallMacOSX.dmg` / `InstallOS.dmg`），10.9 Mavericks 官方已下架
- **10.13 ~ 10.15**：Apple 未提供公开直链，仅恢复版可用
- **11 ~ 26**：Apple 官方 `InstallAssistant.pkg`，同时提供恢复版

::: warning 直链时效
Apple 的 `swcdn.apple.com` 直链会随新版本发布下架旧包。索引里的失效链接会返回 403，遇到时请换同版本的其他 build，或在 [QuickEFI](https://github.com/QuickEFI/QuickEFI) 里刷新索引。
:::
