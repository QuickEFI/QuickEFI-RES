# 寫盤指南

QuickEFI 把 macOS 安裝媒體分成三類，選錯類型是最常見的失敗原因。

| 類型 | 媒體結構 | 需要 | 適合 |
| --- | --- | --- | --- |
| [線上版（REC）](/zh-TW/guide/online) | 單分割區 FAT32：`EFI` + `com.apple.recovery.boot` | 裝機時能連網 | 有網卡、想省隨身碟空間 |
| [離線版（PKG）](/zh-TW/guide/offline) | 雙分割區：FAT32（引導）+ ExFAT（PKG + UnPlugged） | 16GB 隨身碟（Tahoe 32GB） | 無網卡、要離線裝 |
| [還原版（R-Drive）](/zh-TW/guide/recovery) | 整碟寫入 `.rdr` | R-Drive Image、8GB+ 分卷 | 整碟還原、帶資料移轉 |

::: warning 三個概念不要混
- **PKG 不能直接引導**：`InstallAssistant.pkg` 只是安裝包，必須放進資料分割區，由 Recovery 裡的 UnPlugged 解包。
- **DMG/ISO 不是寫盤必需**：只有虛擬機才需要，見 [格式轉換](/zh-TW/guide/convert)。
- **還原版不是安裝碟**：`.rdr` 是 R-Drive 的磁碟映像，會覆蓋目標碟全部分割區。
:::

## 通用前提

- 一份可用的 OpenCore EFI（可用 QuickEFI 產生）。
- Windows 下操作需要管理員權限；分割區/寫盤會清空目標磁碟。
- Sonoma(14) 及以後，Recovery 預設掛不上 FAT32/ExFAT，離線版要用舊版（Monterey）Recovery 引導。
