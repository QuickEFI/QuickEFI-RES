# Online-Version (REC)

Bei der Online-Version wird nur die Wiederherstellungsumgebung auf den USB-Stick geschrieben; das macOS-System selbst wird während der Installation über das Netzwerk geladen. Der USB-Stick wird dadurch nur wenig belegt (etwa 700 MB–1 GB).

## Aufbau des Mediums

```
U 盘（FAT32，单分区即可）
├─ EFI/                      OpenCore 引导
└─ com.apple.recovery.boot/
   ├─ BaseSystem.dmg
   └─ BaseSystem.chunklist
```

## Mit QuickEFI

1. Image-Verwaltung → Image-Download → die entsprechende Hauptversion aufklappen → „Online-Wiederherstellung (REC)“ anklicken.
2. Das Programm ruft das in OpenCore enthaltene `macrecovery.py` auf und lädt `BaseSystem.dmg` / `.chunklist` herunter; nach Abschluss wechselt es automatisch zu „Image schreiben“.
3. Wählen Sie unter „REC-Wiederherstellung“ die ESP des USB-Sticks oder eine beliebige FAT32-Partition und klicken Sie auf „REC auf Partition schreiben“ (ohne Formatierung).
4. Schreiben Sie auf der Seite „Boot-Erstellung“ das für die Konfiguration dieses Rechners erzeugte EFI in die ESP desselben USB-Sticks.

## Manuell (Windows)

```bat
:: 1. 准备 U 盘（管理员）
diskpart
list disk
select disk 1
clean
convert gpt
create partition primary
format fs=fat32 quick
assign letter=E
exit

:: 2. 下载恢复镜像（需 Python）
python macrecovery.py -b Mac-CFF7D910A743CAAF -m 00000000000000000 -os latest download
```

Kopieren Sie das gesamte erzeugte Verzeichnis `com.apple.recovery.boot` nach `E:\` und anschließend das EFI-Verzeichnis nach `E:\EFI`.

## board-id je Version

| Version | board-id | MLB |
| --- | --- | --- |
| Lion 10.7 | `Mac-2E6FAB96566FE58C` | `00000000000F25Y00` |
| Mountain Lion 10.8 | `Mac-7DF2A3B5E5D671ED` | `00000000000F65100` |
| Mavericks 10.9 | `Mac-F60DEB81FF30ACF6` | `00000000000FNN100` |
| Yosemite 10.10 | `Mac-E43C1C25D4880AD6` | `00000000000GDVW00` |
| El Capitan 10.11 | `Mac-FFE5EF870D7BA81A` | `00000000000GQRX00` |
| Sierra 10.12 | `Mac-77F17D7DA9285301` | `00000000000J0DX00` |
| High Sierra 10.13 | `Mac-7BA5B2D9E42DDD94` | `00000000000J80300` |
| Mojave 10.14 | `Mac-7BA5B2DFE22DDD8C` | `00000000000KXPG00` |
| Catalina 10.15 | `Mac-CFF7D910A743CAAF` | `00000000000PHCD00` |
| Big Sur 11 | `Mac-2BD1B31983FE1663` | `00000000000000000` |
| Monterey 12 | `Mac-E43C1C25D4880AD6` | `00000000000000000` |
| Ventura 13 | `Mac-B4831CEBD52A0C4C` | `00000000000000000` |
| Sonoma 14 | `Mac-827FAC58A8FDFA22` | `00000000000000000` |
| Sequoia 15 | `Mac-7BA5B2D9E42DDD94` | `00000000000000000` |
| Tahoe 26 | `Mac-CFF7D910A743CAAF` | `00000000000000000` + `-os latest` |

::: tip Ältere Versionen
Die Wiederherstellungsdienste für 10.7–10.12 liefern häufig leere Antworten; Apple hat sie weitgehend abgeschaltet. Für diese Versionen empfiehlt es sich, direkt die Offline-DMG zu verwenden.
:::
