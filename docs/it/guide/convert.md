# Conversione di formato (DMG / ISO / CDR)

::: tip Leggi prima questa riga
**Per creare una chiavetta di installazione non serve alcuna conversione.** Con la versione offline basta mettere il PKG nella partizione dati (vedi [Versione offline](/it/guide/offline)).
Solo per le macchine virtuali (VMware / Parallels / QEMU) devi trasformare il PKG in DMG/ISO.
:::

## Catena di conversione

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

## macOS (il metodo più semplice)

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

Puoi anche usare gli script:

```bash
./scripts/pkg2dmg.sh InstallAssistant.pkg out/
./scripts/dmg2iso.sh out/InstallAssistant.dmg out/InstallAssistant.iso
```

## Linux / WSL

Su Linux conviene usare uno strumento già pronto invece di costruire a mano un'immagine HFS+:

```bash
git clone https://github.com/Cdude1909/PKG2DMG --recursive --remote-submodules
cd PKG2DMG
sudo chmod +x pkg2dmg.sh
sudo ./pkg2dmg.sh          # 需要 Python 3.12+、16GB 空间
```

Dopo aver generato il DMG, convertilo in ISO:

```bash
sudo apt install dmg2img
dmg2img InstallAssistant.dmg InstallAssistant.iso
cp InstallAssistant.iso InstallAssistant.cdr   # CDR = ISO 改名
```

::: warning Vincoli
- PKG2DMG supporta solo Linux e non funziona in modo nativo su Windows (QuickEFI non offre alcuna voce di conversione nemmeno su Windows).
- Il picco di spazio disco occupato durante la conversione è di circa `PKG + DMG + ISO ≈ 45GB`.
- I DMG/ISO ottenuti servono per le macchine virtuali; per scrivere la chiavetta conviene comunque usare la soluzione online o offline.
:::
