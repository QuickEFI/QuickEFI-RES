# 線上版（REC）

線上版只把復原環境寫進隨身碟，安裝時連網下載 macOS 本體，所以隨身碟佔用小（約 700MB~1GB）。

## 媒體結構

```
U 盘（FAT32，单分区即可）
├─ EFI/                      OpenCore 引导
└─ com.apple.recovery.boot/
   ├─ BaseSystem.dmg
   └─ BaseSystem.chunklist
```

## 用 QuickEFI

1. 映像管理 → 映像下載 → 展開對應主版本 → 點「線上復原（REC）」。
2. 程式呼叫 OpenCore 自帶的 `macrecovery.py` 下載 `BaseSystem.dmg` / `.chunklist`，完成後自動切到「映像燒錄」。
3. 在「REC 復原」裡選擇隨身碟的 ESP 或任意 FAT32 分割區，點「寫入 REC 到分割區」（不格式化）。
4. 到「引導生成」頁把按本機設定生成的 EFI 寫入同一塊隨身碟的 ESP。

## 手動（Windows）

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

把生成的 `com.apple.recovery.boot` 整個目錄複製到 `E:\`，再把 EFI 目錄複製到 `E:\EFI`。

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
10.7~10.12 的復原服務經常回傳空值，Apple 已基本關閉；這些版本建議直接用離線 dmg。
:::
