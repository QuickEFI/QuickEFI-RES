# Конвертация форматов (DMG / ISO / CDR)

::: tip Сначала прочтите это
**Для создания установочного USB-носителя конвертация не нужна.** В офлайн-версии достаточно положить PKG в раздел данных (см. [офлайн-версию](/ru/guide/offline)).
Превращать PKG в DMG/ISO нужно только для виртуальных машин (VMware / Parallels / QEMU).
:::

## Цепочка конвертации

```
InstallAssistant.pkg
        │  pkgutil --expand-full (macOS)
        │  PKG2DMG (Linux)
        ▼
Install macOS.app  ──hdiutil create──▶  .dmg
        │  dmg2img / hdiutil convert
        ▼
      .iso (по сути raw-образ оптического диска)
        │  переименование расширения
        ▼
      .cdr (полностью совпадает с ISO, отличается только расширением)
```

## macOS (самый простой путь)

```bash
# 1. Распаковка (нужно около 25 ГБ свободного места)
pkgutil --expand-full InstallAssistant.pkg expanded

# 2. Найдите app
APP=$(find expanded -maxdepth 2 -name "Install macOS*.app" | head -1)

# 3. Создайте DMG
hdiutil create -volname "Install macOS" -srcfolder "$APP" -ov -format UDZO "${APP%.app}.dmg"

# 4. Конвертируйте в ISO / CDR
hdiutil convert "${APP%.app}.dmg" -format UDTO -o "${APP%.app}.cdr"
mv "${APP%.app}.cdr" "${APP%.app}.iso"   # если нужен ISO
```

Можно воспользоваться и скриптами:

```bash
./scripts/pkg2dmg.sh InstallAssistant.pkg out/
./scripts/dmg2iso.sh out/InstallAssistant.dmg out/InstallAssistant.iso
```

## Linux / WSL

В Linux лучше взять готовый инструмент, а не собирать образ HFS+ вручную:

```bash
git clone https://github.com/Cdude1909/PKG2DMG --recursive --remote-submodules
cd PKG2DMG
sudo chmod +x pkg2dmg.sh
sudo ./pkg2dmg.sh          # нужны Python 3.12+ и 16 ГБ места
```

После создания DMG конвертируйте его в ISO:

```bash
sudo apt install dmg2img
dmg2img InstallAssistant.dmg InstallAssistant.iso
cp InstallAssistant.iso InstallAssistant.cdr   # CDR = ISO с другим расширением
```

::: warning Ограничения
- PKG2DMG работает только в Linux; нативно в Windows его не запустить (QuickEFI тоже не предлагает конвертацию в Windows).
- Пиковый объём на диске при конвертации — около `PKG + DMG + ISO ≈ 45GB`.
- Полученные DMG/ISO предназначены для виртуальных машин; для записи на USB-накопитель по-прежнему рекомендуются онлайн-версия или офлайн-версия.
:::
