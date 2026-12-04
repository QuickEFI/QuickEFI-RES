# Conversión de formato (DMG / ISO / CDR)

::: tip Lee esto primero
**No necesitas convertir nada para crear un medio de instalación USB.** La versión sin conexión simplemente coloca el PKG en la partición de datos (consulta [Versión sin conexión](/es/guide/offline)).
Solo las máquinas virtuales (VMware / Parallels / QEMU) necesitan convertir el PKG en DMG/ISO.
:::

## Cadena de conversión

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

## macOS (la opción más sencilla)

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

También puedes usar los scripts:

```bash
./scripts/pkg2dmg.sh InstallAssistant.pkg out/
./scripts/dmg2iso.sh out/InstallAssistant.dmg out/InstallAssistant.iso
```

## Linux / WSL

En Linux se recomienda usar herramientas ya hechas y no montar una imagen HFS+ por tu cuenta:

```bash
git clone https://github.com/Cdude1909/PKG2DMG --recursive --remote-submodules
cd PKG2DMG
sudo chmod +x pkg2dmg.sh
sudo ./pkg2dmg.sh          # 需要 Python 3.12+、16GB 空间
```

Después de generar el DMG, conviértelo a ISO:

```bash
sudo apt install dmg2img
dmg2img InstallAssistant.dmg InstallAssistant.iso
cp InstallAssistant.iso InstallAssistant.cdr   # CDR = ISO 改名
```

::: warning Restricciones
- PKG2DMG solo funciona en Linux; en Windows no se puede ejecutar de forma nativa (QuickEFI tampoco ofrece una opción de conversión en Windows).
- El uso máximo de disco durante la conversión es de aproximadamente `PKG + DMG + ISO ≈ 45GB`.
- El DMG/ISO resultante es para máquinas virtuales; para grabar un USB se siguen recomendando las opciones en línea / sin conexión.
:::
