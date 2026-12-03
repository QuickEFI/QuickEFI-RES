# 恢复版（R-Drive）

恢复版是第三方共享站提供的 **R-Drive Image 磁盘镜像**（`.rdr`），用 RAR 分卷打包。它会整盘覆盖目标磁盘，属于「还原」而不是「安装」。

## 下载

在 [资源下载](/downloads) 里找对应版本，逐个下载分卷（`part1.rar`、`part2.rar`…）。分卷必须放在同一目录。

## 解压

Windows 上用 7-Zip 或 WinRAR 解第一个分卷即可还原出完整镜像：

```bat
"C:\Program Files\7-Zip\7z.exe" x "macOS Tahoe 26.4 恢复版.part1.rar" -oD:\macos-rdr
```

## 写入

1. 安装 R-Drive Image（QuickEFI 调用的是它的命令行 `r-driveimagecl.exe`）。
2. 打开 R-Drive Image 查看镜像内的分区编号，常见是 `1:1`。
3. 用 QuickEFI 的「恢复版 → 写入介质」，或手动执行：

```bat
"C:\Program Files\R-Drive Image\r-driveimagecl.exe" /a /o restore -s=1:1 -d=2 -a="D:\macos-rdr\xxx.rdr"
```

`-d` 是目标物理磁盘编号（`diskpart` → `list disk` 查看），**选错会清空整块盘**。

::: danger 注意
- 恢复版会覆盖目标盘所有分区，先备份数据。
- `AVX2 补丁` 变体是在恢复镜像里替换了内核，只有老 CPU（无 AVX2）才需要。
- 分卷解压后 `.rdr` 通常 10GB 以上，磁盘预留至少 20GB。
:::
