# 格式转换（DMG / ISO / CDR）

::: tip 先看这句
**做 U 盘安装介质不需要转换。** 离线版直接把 PKG 放进数据分区即可（见 [离线版](/guide/offline)）。
只有虚拟机（VMware / Parallels / QEMU）才需要把 PKG 变成 DMG/ISO。
:::

## 转换链路

```
InstallAssistant.pkg
        │  pkgutil --expand-full（macOS）
        │  PKG2DMG（Linux）
        ▼
Install macOS.app  ──hdiutil create──▶  .dmg
        │  dmg2img / hdiutil convert
        ▼
      .iso（本质是 raw 光盘映像）
        │  改后缀
        ▼
      .cdr（与 ISO 完全相同，仅扩展名不同）
```

## macOS（最省事）

```bash
# 1. 解包（约需 25GB 空闲）
pkgutil --expand-full InstallAssistant.pkg expanded

# 2. 找到 app
APP=$(find expanded -maxdepth 2 -name "Install macOS*.app" | head -1)

# 3. 生成 DMG
hdiutil create -volname "Install macOS" -srcfolder "$APP" -ov -format UDZO "${APP%.app}.dmg"

# 4. 转 ISO / CDR
hdiutil convert "${APP%.app}.dmg" -format UDTO -o "${APP%.app}.cdr"
mv "${APP%.app}.cdr" "${APP%.app}.iso"   # 需要 ISO 时
```

也可以用脚本：

```bash
./scripts/pkg2dmg.sh InstallAssistant.pkg out/
./scripts/dmg2iso.sh out/InstallAssistant.dmg out/InstallAssistant.iso
```

## Linux / WSL

Linux 下推荐用现成工具，不要自己拼 HFS+ 镜像：

```bash
git clone https://github.com/Cdude1909/PKG2DMG --recursive --remote-submodules
cd PKG2DMG
sudo chmod +x pkg2dmg.sh
sudo ./pkg2dmg.sh          # 需要 Python 3.12+、16GB 空间
```

生成 DMG 后转 ISO：

```bash
sudo apt install dmg2img
dmg2img InstallAssistant.dmg InstallAssistant.iso
cp InstallAssistant.iso InstallAssistant.cdr   # CDR = ISO 改名
```

::: warning 约束
- PKG2DMG 只支持 Linux，Windows 原生跑不了（QuickEFI 也不会在 Windows 上提供转换入口）。
- 转换峰值磁盘占用约为 `PKG + DMG + ISO ≈ 45GB`。
- 转换出来的 DMG/ISO 用于虚拟机；写 U 盘仍然建议用在线版 / 离线版方案。
:::
