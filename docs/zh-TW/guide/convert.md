# 格式轉換（DMG / ISO / CDR）

::: tip 先看這句
**做隨身碟安裝媒體不需要轉換。** 離線版直接把 PKG 放進資料分割區即可（見 [離線版](/zh-TW/guide/offline)）。
只有虛擬機（VMware / Parallels / QEMU）才需要把 PKG 變成 DMG/ISO。
:::

## 轉換鏈路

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

也可以用腳本：

```bash
./scripts/pkg2dmg.sh InstallAssistant.pkg out/
./scripts/dmg2iso.sh out/InstallAssistant.dmg out/InstallAssistant.iso
```

## Linux / WSL

Linux 下推薦用現成工具，不要自己拼 HFS+ 映像：

```bash
git clone https://github.com/Cdude1909/PKG2DMG --recursive --remote-submodules
cd PKG2DMG
sudo chmod +x pkg2dmg.sh
sudo ./pkg2dmg.sh          # 需要 Python 3.12+、16GB 空间
```

生成 DMG 後轉 ISO：

```bash
sudo apt install dmg2img
dmg2img InstallAssistant.dmg InstallAssistant.iso
cp InstallAssistant.iso InstallAssistant.cdr   # CDR = ISO 改名
```

::: warning 約束
- PKG2DMG 只支援 Linux，Windows 原生跑不了（QuickEFI 也不會在 Windows 上提供轉換入口）。
- 轉換峰值磁碟佔用約為 `PKG + DMG + ISO ≈ 45GB`。
- 轉換出來的 DMG/ISO 用於虛擬機；寫隨身碟仍然建議用線上版 / 離線版方案。
:::
