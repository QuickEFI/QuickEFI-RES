# 在线版（REC）

在线版只把恢复环境写进 U 盘，安装时联网下载 macOS 本体，所以 U 盘占用小（约 700MB~1GB）。

## 介质结构

```
U 盘（FAT32，单分区即可）
├─ EFI/                      OpenCore 引导
└─ com.apple.recovery.boot/
   ├─ BaseSystem.dmg
   └─ BaseSystem.chunklist
```

## 用 QuickEFI

1. 镜像管理 → 镜像下载 → 展开对应主版本 → 点「在线恢复（REC）」。
2. 程序调用 OpenCore 自带的 `macrecovery.py` 下载 `BaseSystem.dmg` / `.chunklist`，完成后自动切到「镜像烧录」。
3. 在「REC 恢复」里选择 U 盘的 ESP 或任意 FAT32 分区，点「写入 REC 到分区」（不格式化）。
4. 到「引导生成」页把按本机配置生成的 EFI 写入同一块 U 盘的 ESP。

## 手动（Windows）

```bat
:: 1. 准备 U 盘（管理员）
diskpart
list disk
select disk 1
clean
convert gpt
create partition primary
format fs=fat32 quick
assign letter=E
exit

:: 2. 下载恢复镜像（需 Python）
python macrecovery.py -b Mac-CFF7D910A743CAAF -m 00000000000000000 -os latest download
```

把生成的 `com.apple.recovery.boot` 整个目录复制到 `E:\`，再把 EFI 目录复制到 `E:\EFI`。

## 各版本 board-id

| 版本 | board-id | MLB |
| --- | --- | --- |
| Lion 10.7 | `Mac-2E6FAB96566FE58C` | `00000000000F25Y00` |
| Mountain Lion 10.8 | `Mac-7DF2A3B5E5D671ED` | `00000000000F65100` |
| Mavericks 10.9 | `Mac-F60DEB81FF30ACF6` | `00000000000FNN100` |
| Yosemite 10.10 | `Mac-E43C1C25D4880AD6` | `00000000000GDVW00` |
| El Capitan 10.11 | `Mac-FFE5EF870D7BA81A` | `00000000000GQRX00` |
| Sierra 10.12 | `Mac-77F17D7DA9285301` | `00000000000J0DX00` |
| High Sierra 10.13 | `Mac-7BA5B2D9E42DDD94` | `00000000000J80300` |
| Mojave 10.14 | `Mac-7BA5B2DFE22DDD8C` | `00000000000KXPG00` |
| Catalina 10.15 | `Mac-CFF7D910A743CAAF` | `00000000000PHCD00` |
| Big Sur 11 | `Mac-2BD1B31983FE1663` | `00000000000000000` |
| Monterey 12 | `Mac-E43C1C25D4880AD6` | `00000000000000000` |
| Ventura 13 | `Mac-B4831CEBD52A0C4C` | `00000000000000000` |
| Sonoma 14 | `Mac-827FAC58A8FDFA22` | `00000000000000000` |
| Sequoia 15 | `Mac-7BA5B2D9E42DDD94` | `00000000000000000` |
| Tahoe 26 | `Mac-CFF7D910A743CAAF` | `00000000000000000` + `-os latest` |

::: tip 老版本
10.7~10.12 的恢复服务经常返回空，Apple 已基本关闭；这些版本建议直接用离线 dmg。
:::
