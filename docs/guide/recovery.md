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
2. 在 QuickEFI 里点「恢复版（N 卷）」：程序会下载全部分卷、解压出 `.rdr`，并自动切到「镜像烧录」页。
3. 选择 U 盘，确认源分区编号（常见 `1:1`，可用 R-Drive Image 打开镜像查看），点「开始写入」。
4. 没有安装 R-Drive 时也可以手动执行：

```bat
"C:\Program Files\R-Drive Image\r-driveimagecl.exe" /a /o restore -s=1:1 -d=2 -a="D:\macos-rdr\xxx.rdr"
```

`-d` 是目标物理磁盘编号（`diskpart` → `list disk` 查看），**选错会清空整块盘**。

::: danger 注意
- 恢复版会覆盖目标盘所有分区，先备份数据。
- `AVX2 补丁` 变体是在恢复镜像里替换了内核，只有老 CPU（无 AVX2）才需要。
- 分卷解压后 `.rdr` 通常 10GB 以上，磁盘预留至少 20GB。
:::
