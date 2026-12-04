---
layout: home

hero:
  name: QuickEFI 資源站
  text: macOS 安裝映像與寫盤資源
  tagline: 線上復原、離線 PKG、R-Drive 還原版，全部直連；搭配 OpenCore 寫盤與格式轉換腳本
  actions:
    - theme: brand
      text: 瀏覽全部資源
      link: /zh-TW/downloads
    - theme: alt
      text: 離線安裝碟怎麼做
      link: /zh-TW/guide/offline

features:
  - title: 三類映像
    details: 線上版用 macrecovery 連網復原；離線版是 Apple 官方 InstallAssistant.pkg；還原版是 R-Drive 的 .rdr 分卷，涵蓋 Lion 到 Tahoe。
  - title: 預製主題
    details: ModernView、斯卡蒂的夜空、玩家國度 AsusROG 已整理為 OC 主題包，可直接在 QuickEFI 主題市場安裝。
  - title: Windows 也能用
    details: 離線版不轉換格式，直接把 PKG 放進隨身碟的資料分割區，進 Recovery 後由 UnPlugged 現場解包安裝。
  - title: 只做索引
    details: 所有檔案都來自 Apple CDN 或共享站，本站不放映像本體，只維護直連、校驗資訊與使用說明。
  - title: 資料同源
    details: QuickEFI 用戶端與本站共用同一份 releases.json，索引更新一次，兩邊同時生效。
---

## 怎麼選

| 需求 | 選哪種 | 說明 |
| --- | --- | --- |
| 機器有可用網卡 | 線上版（REC） | 約 700MB，安裝時連網下載剩餘內容 |
| 機器沒有可用網卡 / 想離線裝 | 離線版（PKG） | 12~19GB，隨身碟要 16GB 起，Tahoe 建議 32GB |
| 想整碟還原（含已裝系統） | 還原版（R-Drive） | 8~14GB 分卷，需要裝有 R-Drive Image |
| 做虛擬機（VMware/PD） | 離線版再轉 DMG/ISO | 轉換腳本只在 macOS/Linux 上跑，見 [格式轉換](/zh-TW/guide/convert) |

## 版本覆蓋

- **10.7 ~ 10.12**：Apple 官方 dmg（`InstallMacOSX.dmg` / `InstallOS.dmg`），10.9 Mavericks 官方已下架
- **10.13 ~ 10.15**：Apple 未提供公開直連，僅還原版可用
- **11 ~ 26**：Apple 官方 `InstallAssistant.pkg`，同時提供還原版

::: warning 直連時效
Apple 的 `swcdn.apple.com` 直連會隨新版本發布下架舊包。索引裡的失效連結會回傳 403，遇到時請換同版本的其他 build，或在 [QuickEFI](https://github.com/QuickEFI/QuickEFI) 裡重新整理索引。
:::
