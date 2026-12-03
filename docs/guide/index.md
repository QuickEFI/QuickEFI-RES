# 写盘指南

QuickEFI 把 macOS 安装介质分成三类，选错类型是最常见的失败原因。

| 类型 | 介质结构 | 需要 | 适合 |
| --- | --- | --- | --- |
| [在线版（REC）](/guide/online) | 单分区 FAT32：`EFI` + `com.apple.recovery.boot` | 装机时能联网 | 有网卡、想省 U 盘空间 |
| [离线版（PKG）](/guide/offline) | 双分区：FAT32（引导）+ ExFAT（PKG + UnPlugged） | 16GB U 盘（Tahoe 32GB） | 无网卡、要离线装 |
| [恢复版（R-Drive）](/guide/recovery) | 整盘写入 `.rdr` | R-Drive Image、8GB+ 分卷 | 整盘还原、带数据迁移 |

::: warning 三个概念不要混
- **PKG 不能直接引导**：`InstallAssistant.pkg` 只是安装包，必须放进数据分区，由 Recovery 里的 UnPlugged 解包。
- **DMG/ISO 不是写盘必需**：只有虚拟机才需要，见 [格式转换](/guide/convert)。
- **恢复版不是安装盘**：`.rdr` 是 R-Drive 的磁盘镜像，会覆盖目标盘全部分区。
:::

## 通用前提

- 一份可用的 OpenCore EFI（可用 QuickEFI 生成）。
- Windows 下操作需要管理员权限；分区/写盘会清空目标磁盘。
- Sonoma(14) 及以后，Recovery 默认挂不上 FAT32/ExFAT，离线版要用旧版（Monterey）Recovery 引导。
