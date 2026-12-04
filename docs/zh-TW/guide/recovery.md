# 還原版（R-Drive）

還原版是第三方共享站提供的 **R-Drive Image 磁碟映像**（`.rdr`），用 RAR 分卷打包。它會整碟覆蓋目標磁碟，屬於「還原」而不是「安裝」。

## 下載

在 [資源下載](/zh-TW/downloads) 裡找對應版本，逐個下載分卷（`part1.rar`、`part2.rar`…）。分卷必須放在同一目錄。

## 解壓縮

Windows 上用 7-Zip 或 WinRAR 解第一個分卷即可還原出完整映像：

```bat
"C:\Program Files\7-Zip\7z.exe" x "macOS Tahoe 26.4 恢复版.part1.rar" -oD:\macos-rdr
```

## 寫入

1. 安裝 R-Drive Image（QuickEFI 呼叫的是它的命令列 `r-driveimagecl.exe`）。
2. 在 QuickEFI 裡點「還原版（N 卷）」：程式會下載全部分卷、解壓縮出 `.rdr`，並自動切到「映像燒錄」頁。
3. 選擇隨身碟，確認來源分割區編號（常見 `1:1`，可用 R-Drive Image 開啟映像查看），點「開始寫入」。
4. 沒有安裝 R-Drive 時也可以手動執行：

```bat
"C:\Program Files\R-Drive Image\r-driveimagecl.exe" /a /o restore -s=1:1 -d=2 -a="D:\macos-rdr\xxx.rdr"
```

`-d` 是目標實體磁碟編號（`diskpart` → `list disk` 查看），**選錯會清空整塊碟**。

::: danger 注意
- 還原版會覆蓋目標碟所有分割區，先備份資料。
- `AVX2 補丁` 變體是在還原映像裡替換了核心，只有老 CPU（無 AVX2）才需要。
- 分卷解壓縮後 `.rdr` 通常 10GB 以上，磁碟預留至少 20GB。
:::
