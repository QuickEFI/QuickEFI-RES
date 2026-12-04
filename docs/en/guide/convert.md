# Format Conversion (DMG / ISO / CDR)

::: tip Read this first
**You do not need to convert anything to make a USB installer.** The offline version simply puts the PKG on the data partition (see [Offline Version](/en/guide/offline)).
Only virtual machines (VMware / Parallels / QEMU) need the PKG turned into a DMG/ISO.
:::

## Conversion Pipeline

```
InstallAssistant.pkg
        │  pkgutil --expand-full (macOS)
        │  PKG2DMG (Linux)
        ▼
Install macOS.app  ──hdiutil create──▶  .dmg
        │  dmg2img / hdiutil convert
        ▼
      .iso (essentially a raw optical disc image)
        │  rename the extension
        ▼
      .cdr (identical to an ISO, only the extension differs)
```

## macOS (the easiest way)

```bash
# 1. Expand the package (needs about 25GB free)
pkgutil --expand-full InstallAssistant.pkg expanded

# 2. Locate the app
APP=$(find expanded -maxdepth 2 -name "Install macOS*.app" | head -1)

# 3. Create the DMG
hdiutil create -volname "Install macOS" -srcfolder "$APP" -ov -format UDZO "${APP%.app}.dmg"

# 4. Convert to ISO / CDR
hdiutil convert "${APP%.app}.dmg" -format UDTO -o "${APP%.app}.cdr"
mv "${APP%.app}.cdr" "${APP%.app}.iso"   # only if you need an ISO
```

You can also use the scripts:

```bash
./scripts/pkg2dmg.sh InstallAssistant.pkg out/
./scripts/dmg2iso.sh out/InstallAssistant.dmg out/InstallAssistant.iso
```

## Linux / WSL

On Linux, use the ready-made tools instead of assembling an HFS+ image yourself:

```bash
git clone https://github.com/Cdude1909/PKG2DMG --recursive --remote-submodules
cd PKG2DMG
sudo chmod +x pkg2dmg.sh
sudo ./pkg2dmg.sh          # requires Python 3.12+ and 16GB of space
```

After the DMG is created, convert it to ISO:

```bash
sudo apt install dmg2img
dmg2img InstallAssistant.dmg InstallAssistant.iso
cp InstallAssistant.iso InstallAssistant.cdr   # CDR = a renamed ISO
```

::: warning Constraints
- PKG2DMG supports Linux only and cannot run natively on Windows (QuickEFI does not offer a conversion entry point on Windows either).
- Peak disk usage during conversion is about `PKG + DMG + ISO ≈ 45GB`.
- The resulting DMG/ISO is for virtual machines; for writing a USB drive, the online / offline approaches are still recommended.
:::
