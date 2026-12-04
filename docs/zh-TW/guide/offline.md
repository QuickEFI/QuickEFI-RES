# 離線版（PKG + UnPlugged）

離線版把 Apple 官方 `InstallAssistant.pkg` 原樣放進隨身碟的資料分割區，**不做任何格式轉換**。引導進 Recovery 後，用 UnPlugged 腳本現場解包並安裝，全程不需要網路。

## 原理

- `InstallAssistant.pkg` 本身不能引導，只是安裝包。
- 隨身碟分成兩個分割區：FAT32 放 OpenCore 引導與復原環境，ExFAT 放 PKG 與腳本。
- Recovery 裡執行 [UnPlugged](https://github.com/corpnewt/UnPlugged)，執行 `pkgutil --expand-full` 解出 `Install macOS.app`，再啟動官方安裝器。

## 媒體結構

```
U 盘
├─ 分区 1：FAT32，约 2GB（卷标 OPENCORE）
│  ├─ EFI/
│  └─ com.apple.recovery.boot/
│     ├─ BaseSystem.dmg
│     └─ BaseSystem.chunklist
└─ 分区 2：ExFAT，剩余空间（卷标 UNPLUGGED）
   ├─ InstallAssistant.pkg
   └─ UnPlugged.command
```

## 容量與配對規則

| 版本 | 隨身碟 | 引導 Recovery |
| --- | --- | --- |
| 10.13 ~ 13 | 16GB | 同版本 Recovery |
| 14 Sonoma / 15 Sequoia / 26 Tahoe | 32GB | **Monterey 的** `BaseSystem.dmg` |

- Recovery 與 PKG 必須**同一大版本**（大版本一致即可，修補版本可以不同）。
- 14 及以後的新 Recovery 掛不上 FAT32/ExFAT，所以 `com.apple.recovery.boot` 裡要放 Monterey 的復原映像，PKG 用要裝的那個版本。
- ExFAT 叢集大小必須 ≤ 1024KB，否則 Recovery 掛載失敗。

## 用 QuickEFI

1. 映像管理 → 映像下載 → 展開主版本 → 「離線安裝包（PKG）」，等待下載完成。
2. 頁面會自動切到「映像燒錄」，在「離線安裝碟（PKG 原樣寫入）」裡選擇隨身碟與已有的 OpenCore `EFI` 目錄，點「製作雙分割區安裝碟」。EFI 目錄用 QuickEFI 按本機設定生成的那份。
3. 程式會依序：重建 GPT 雙分割區 → 寫入 FAT32 的 `EFI` → 下載並寫入 `com.apple.recovery.boot` → 把 PKG 複製到 ExFAT 分割區。14 Sonoma 及以後會自動改用 Monterey 的 Recovery。
4. 從 [UnPlugged](https://github.com/corpnewt/UnPlugged) 下載 `UnPlugged.command`，複製到 ExFAT 分割區根目錄（程式不連網拉取這份腳本）。
5. 開機選擇隨身碟 → OpenCore → macOS Base System → 磁碟工具程式抹掉目標碟（APFS / GUID）→ 終端機執行：

```bash
cd /Volumes/UNPLUGGED
bash UnPlugged.command
```

6. 選擇 `Fully expand InstallAssistant.pkg`，再選目標卷宗，確認 `y`，等待安裝器啟動。

## 手動（Windows）

```bat
diskpart
list disk
select disk 1
clean
convert gpt
create partition primary size=2048
format fs=fat32 quick label=OPENCORE
assign letter=E
create partition primary
format fs=exfat quick label=UNPLUGGED unit=1024
assign letter=F
exit
```

然後：

1. 把 `EFI` 與 `com.apple.recovery.boot`（含 `BaseSystem.dmg` / `.chunklist`）複製到 `E:\`。
2. 把 `InstallAssistant.pkg` 與 `UnPlugged.command` 複製到 `F:\`。
3. 安全移除隨身碟（確保快取寫完）。

::: warning 常見坑
- 忘了放 `BaseSystem.chunklist` → 引導項不出現。
- ExFAT 用了預設 4096KB 叢集 → Recovery 裡看不到資料分割區。
- 14+ 用了同版本 Recovery → 進 Recovery 後掛不上資料分割區，`/Volumes` 下看不到 `UNPLUGGED`。
:::
