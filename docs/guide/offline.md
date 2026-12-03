# 离线版（PKG + UnPlugged）

离线版把 Apple 官方 `InstallAssistant.pkg` 原样放进 U 盘的数据分区，**不做任何格式转换**。引导进 Recovery 后，用 UnPlugged 脚本现场解包并安装，全程不需要网络。

## 原理

- `InstallAssistant.pkg` 本身不能引导，只是安装包。
- U 盘分成两个区：FAT32 放 OpenCore 引导与恢复环境，ExFAT 放 PKG 与脚本。
- Recovery 里运行 [UnPlugged](https://github.com/corpnewt/UnPlugged)，执行 `pkgutil --expand-full` 解出 `Install macOS.app`，再启动官方安装器。

## 介质结构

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

## 容量与配对规则

| 版本 | U 盘 | 引导 Recovery |
| --- | --- | --- |
| 10.13 ~ 13 | 16GB | 同版本 Recovery |
| 14 Sonoma / 15 Sequoia / 26 Tahoe | 32GB | **Monterey 的** `BaseSystem.dmg` |

- Recovery 与 PKG 必须**同一大版本**（大版本一致即可，补丁版本可以不同）。
- 14 及以后的新 Recovery 挂不上 FAT32/ExFAT，所以 `com.apple.recovery.boot` 里要放 Monterey 的恢复镜像，PKG 用要装的那个版本。
- ExFAT 簇大小必须 ≤ 1024KB，否则 Recovery 挂载失败。

## 用 QuickEFI

1. 镜像管理 → 镜像下载 → 展开主版本 → 「离线安装包（PKG）」，等待下载完成。
2. 页面会自动切到「镜像烧录」，在「离线安装盘（PKG 原样写入）」里选择 U 盘与已有的 OpenCore `EFI` 目录，点「制作双分区安装盘」。EFI 目录用 QuickEFI 按本机配置生成的那份。
3. 程序会依次：重建 GPT 双分区 → 写入 FAT32 的 `EFI` → 下载并写入 `com.apple.recovery.boot` → 把 PKG 复制到 ExFAT 分区。14 Sonoma 及以后会自动改用 Monterey 的 Recovery。
4. 从 [UnPlugged](https://github.com/corpnewt/UnPlugged) 下载 `UnPlugged.command`，复制到 ExFAT 分区根目录（程序不联网拉取这份脚本）。
5. 开机选择 U 盘 → OpenCore → macOS Base System → 磁盘工具抹掉目标盘（APFS / GUID）→ 终端执行：

```bash
cd /Volumes/UNPLUGGED
bash UnPlugged.command
```

6. 选择 `Fully expand InstallAssistant.pkg`，再选目标卷，确认 `y`，等待安装器启动。

## 手动（Windows）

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

然后：

1. 把 `EFI` 与 `com.apple.recovery.boot`（含 `BaseSystem.dmg` / `.chunklist`）复制到 `E:\`。
2. 把 `InstallAssistant.pkg` 与 `UnPlugged.command` 复制到 `F:\`。
3. 安全弹出 U 盘（确保缓存写完）。

::: warning 常见坑
- 忘了放 `BaseSystem.chunklist` → 引导项不出现。
- ExFAT 用了默认 4096KB 簇 → Recovery 里看不到数据分区。
- 14+ 用了同版本 Recovery → 进 Recovery 后挂不上数据分区，`/Volumes` 下看不到 `UNPLUGGED`。
:::
