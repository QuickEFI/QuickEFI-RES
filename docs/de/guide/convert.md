# Formatkonvertierung (DMG / ISO / CDR)

::: tip Das Wichtigste zuerst
**Für ein USB-Installationsmedium ist keine Konvertierung erforderlich.** Bei der Offline-Version legen Sie das PKG einfach auf der Datenpartition ab (siehe [Offline-Version](/de/guide/offline)).
Nur für virtuelle Maschinen (VMware / Parallels / QEMU) müssen Sie das PKG in DMG/ISO umwandeln.
:::

## Konvertierungsablauf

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

## macOS (am einfachsten)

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

Alternativ können Sie ein Skript verwenden:

```bash
./scripts/pkg2dmg.sh InstallAssistant.pkg out/
./scripts/dmg2iso.sh out/InstallAssistant.dmg out/InstallAssistant.iso
```

## Linux / WSL

Unter Linux empfiehlt sich ein fertiges Werkzeug; bauen Sie kein HFS+-Image selbst zusammen:

```bash
git clone https://github.com/Cdude1909/PKG2DMG --recursive --remote-submodules
cd PKG2DMG
sudo chmod +x pkg2dmg.sh
sudo ./pkg2dmg.sh          # 需要 Python 3.12+、16GB 空间
```

Nach dem Erstellen des DMG nach ISO konvertieren:

```bash
sudo apt install dmg2img
dmg2img InstallAssistant.dmg InstallAssistant.iso
cp InstallAssistant.iso InstallAssistant.cdr   # CDR = ISO 改名
```

::: warning Einschränkungen
- PKG2DMG unterstützt nur Linux; unter Windows läuft es nicht nativ (QuickEFI bietet unter Windows auch keinen Einstieg für die Konvertierung an).
- Der Spitzenbedarf an Speicherplatz während der Konvertierung beträgt etwa `PKG + DMG + ISO ≈ 45GB`.
- Die erzeugten DMG/ISO sind für virtuelle Maschinen gedacht; zum Schreiben auf einen USB-Stick empfiehlt sich weiterhin die Online- oder Offline-Version.
:::
