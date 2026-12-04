# フォーマット変換（DMG / ISO / CDR）

::: tip 最初にこれを確認
**USB メモリのインストールメディアを作るのに変換は不要です。** オフライン版では PKG をデータパーティションに置くだけです（[オフライン版](/ja/guide/offline) を参照）。
PKG を DMG/ISO にする必要があるのは、仮想マシン（VMware / Parallels / QEMU）の場合だけです。
:::

## 変換の流れ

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

## macOS（最も簡単）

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

スクリプトを使うこともできます：

```bash
./scripts/pkg2dmg.sh InstallAssistant.pkg out/
./scripts/dmg2iso.sh out/InstallAssistant.dmg out/InstallAssistant.iso
```

## Linux / WSL

Linux では既存のツールを使うことをおすすめします。HFS+ イメージを自作しないでください：

```bash
git clone https://github.com/Cdude1909/PKG2DMG --recursive --remote-submodules
cd PKG2DMG
sudo chmod +x pkg2dmg.sh
sudo ./pkg2dmg.sh          # 需要 Python 3.12+、16GB 空间
```

DMG を生成したら ISO に変換します：

```bash
sudo apt install dmg2img
dmg2img InstallAssistant.dmg InstallAssistant.iso
cp InstallAssistant.iso InstallAssistant.cdr   # CDR = ISO 改名
```

::: warning 制約
- PKG2DMG は Linux のみ対応で、Windows ではネイティブに動作しません（QuickEFI も Windows 上に変換の入口を用意していません）。
- 変換時のディスク使用量のピークは約 `PKG + DMG + ISO ≈ 45GB` です。
- 変換した DMG/ISO は仮想マシン用です。USB メモリへの書き込みには、引き続きオンライン版 / オフライン版の方法をおすすめします。
:::
