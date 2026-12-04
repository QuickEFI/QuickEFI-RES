# Офлайн-версия (PKG + UnPlugged)

Офлайн-версия кладёт официальный `InstallAssistant.pkg` от Apple в раздел данных USB-накопителя как есть, **без какой-либо конвертации формата**. После загрузки в Recovery скрипт UnPlugged распаковывает пакет и устанавливает систему на месте — сеть на всём протяжении не нужна.

## Принцип

- `InstallAssistant.pkg` сам по себе не загружается, это всего лишь установочный пакет.
- Накопитель делится на два раздела: в FAT32 размещаются загрузчик OpenCore и среда восстановления, в ExFAT — PKG и скрипт.
- В Recovery запускается [UnPlugged](https://github.com/corpnewt/UnPlugged), выполняется `pkgutil --expand-full`, извлекается `Install macOS.app`, после чего стартует официальный установщик.

## Структура носителя

```
USB-накопитель
├─ Раздел 1: FAT32, около 2 ГБ (метка OPENCORE)
│  ├─ EFI/
│  └─ com.apple.recovery.boot/
│     ├─ BaseSystem.dmg
│     └─ BaseSystem.chunklist
└─ Раздел 2: ExFAT, оставшееся место (метка UNPLUGGED)
   ├─ InstallAssistant.pkg
   └─ UnPlugged.command
```

## Объём и правила совместимости

| Версия | USB-накопитель | Recovery для загрузки |
| --- | --- | --- |
| 10.13 – 13 | 16 ГБ | Recovery той же версии |
| 14 Sonoma / 15 Sequoia / 26 Tahoe | 32 ГБ | `BaseSystem.dmg` **от Monterey** |

- Recovery и PKG должны относиться к **одной основной версии** (достаточно совпадения основной версии, патч-версии могут различаться).
- Новые версии Recovery начиная с 14 не монтируют FAT32/ExFAT, поэтому в `com.apple.recovery.boot` нужно положить образ восстановления Monterey, а PKG использовать от той версии, которую вы ставите.
- Размер кластера ExFAT должен быть ≤ 1024 КБ, иначе Recovery не смонтирует раздел.

## Через QuickEFI

1. Управление образами → Загрузка образов → разверните основную версию → «Офлайн-установочный пакет (PKG)» и дождитесь окончания загрузки.
2. Страница автоматически перейдёт к «Записи образа»; в блоке «Офлайн-установочный диск (запись PKG как есть)» выберите USB-накопитель и готовый каталог `EFI` с OpenCore, затем нажмите «Создать двухраздельный установочный диск». Каталог EFI — тот, что QuickEFI создал под конфигурацию этой машины.
3. Программа по очереди: пересоздаст GPT с двумя разделами → запишет `EFI` в FAT32 → скачает и запишет `com.apple.recovery.boot` → скопирует PKG в раздел ExFAT. Начиная с 14 Sonoma автоматически подставляется Recovery от Monterey.
4. Скачайте `UnPlugged.command` со страницы [UnPlugged](https://github.com/corpnewt/UnPlugged) и скопируйте его в корень раздела ExFAT (программа не загружает этот скрипт из сети).
5. При загрузке выберите USB-накопитель → OpenCore → macOS Base System → отформатируйте целевой диск в «Дисковой утилите» (APFS / GUID) → выполните в терминале:

```bash
cd /Volumes/UNPLUGGED
bash UnPlugged.command
```

6. Выберите `Fully expand InstallAssistant.pkg`, затем целевой том, подтвердите `y` и дождитесь запуска установщика.

## Вручную (Windows)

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

Далее:

1. Скопируйте `EFI` и `com.apple.recovery.boot` (вместе с `BaseSystem.dmg` / `.chunklist`) в `E:\`.
2. Скопируйте `InstallAssistant.pkg` и `UnPlugged.command` в `F:\`.
3. Безопасно извлеките накопитель (чтобы кэш точно записался).

::: warning Частые ошибки
- Забыли положить `BaseSystem.chunklist` → пункт загрузки не появляется.
- Для ExFAT оставлен кластер по умолчанию 4096 КБ → в Recovery раздел данных не виден.
- Для 14+ взят Recovery той же версии → после входа в Recovery раздел данных не монтируется, в `/Volumes` нет `UNPLUGGED`.
:::
