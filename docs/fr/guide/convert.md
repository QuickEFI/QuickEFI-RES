# Conversion de format (DMG / ISO / CDR)

::: tip À lire en premier
**Aucune conversion n'est nécessaire pour créer une clé d'installation USB.** La version hors ligne place simplement le PKG sur la partition de données (voir [Version hors ligne](/fr/guide/offline)).
Seules les machines virtuelles (VMware / Parallels / QEMU) ont besoin de transformer le PKG en DMG/ISO.
:::

## Chaîne de conversion

```
InstallAssistant.pkg
        │  pkgutil --expand-full (macOS)
        │  PKG2DMG (Linux)
        ▼
Install macOS.app  ──hdiutil create──▶  .dmg
        │  dmg2img / hdiutil convert
        ▼
      .iso (essentiellement une image de disque optique brute)
        │  changer l'extension
        ▼
      .cdr (identique à l'ISO, seule l'extension diffère)
```

## macOS (le plus simple)

```bash
# 1. Décompresser (environ 25GB d'espace libre nécessaires)
pkgutil --expand-full InstallAssistant.pkg expanded

# 2. Localiser l'app
APP=$(find expanded -maxdepth 2 -name "Install macOS*.app" | head -1)

# 3. Générer le DMG
hdiutil create -volname "Install macOS" -srcfolder "$APP" -ov -format UDZO "${APP%.app}.dmg"

# 4. Convertir en ISO / CDR
hdiutil convert "${APP%.app}.dmg" -format UDTO -o "${APP%.app}.cdr"
mv "${APP%.app}.cdr" "${APP%.app}.iso"   # si vous avez besoin d'un ISO
```

Vous pouvez aussi passer par les scripts :

```bash
./scripts/pkg2dmg.sh InstallAssistant.pkg out/
./scripts/dmg2iso.sh out/InstallAssistant.dmg out/InstallAssistant.iso
```

## Linux / WSL

Sous Linux, utilisez des outils prêts à l'emploi plutôt que d'assembler vous-même une image HFS+ :

```bash
git clone https://github.com/Cdude1909/PKG2DMG --recursive --remote-submodules
cd PKG2DMG
sudo chmod +x pkg2dmg.sh
sudo ./pkg2dmg.sh          # nécessite Python 3.12+ et 16GB d'espace
```

Une fois le DMG généré, convertissez-le en ISO :

```bash
sudo apt install dmg2img
dmg2img InstallAssistant.dmg InstallAssistant.iso
cp InstallAssistant.iso InstallAssistant.cdr   # CDR = un ISO renommé
```

::: warning Contraintes
- PKG2DMG ne prend en charge que Linux et ne s'exécute pas nativement sous Windows (QuickEFI ne propose pas non plus d'entrée de conversion sous Windows).
- L'occupation disque maximale pendant la conversion est d'environ `PKG + DMG + ISO ≈ 45GB`.
- Le DMG/ISO obtenu est destiné aux machines virtuelles ; pour l'écriture d'une clé USB, les solutions en ligne / hors ligne restent recommandées.
:::
