# Offline-Version (PKG + UnPlugged)

Bei der Offline-Version wird Apples offizielles `InstallAssistant.pkg` unverändert auf der Datenpartition des USB-Sticks abgelegt, **ohne jegliche Formatkonvertierung**. Nach dem Start in die Recovery entpackt und installiert das UnPlugged-Skript das Paket unmittelbar auf dem Zielrechner; ein Netzwerk ist dabei zu keinem Zeitpunkt erforderlich.

## Funktionsprinzip

- `InstallAssistant.pkg` ist selbst nicht bootfähig, sondern lediglich ein Installationspaket.
- Der USB-Stick wird in zwei Partitionen aufgeteilt: FAT32 enthält die OpenCore-Startumgebung und die Wiederherstellungsumgebung, ExFAT enthält das PKG und das Skript.
- Führen Sie in der Recovery [UnPlugged](https://github.com/corpnewt/UnPlugged) aus und entpacken Sie damit `Install macOS.app` über `pkgutil --expand-full`; starten Sie anschließend den offiziellen Installer.

## Aufbau des Mediums

```
U 盘
├─ 分区 1：FAT32，约 2GB（卷标 OPENCORE）
│  ├─ EFI/
│  └─ com.apple.recovery.boot/
│     ├─ BaseSystem.dmg
│     └─ BaseSystem.chunklist
└─ 分区 2：ExFAT，剩余空间（卷标 UNPLUGGED）
   ├─ InstallAssistant.pkg
   └─ UnPlugged.command
```

## Kapazität und Kombinationsregeln

| Version | USB-Stick | Recovery zum Starten |
| --- | --- | --- |
| 10.13 ~ 13 | 16 GB | Recovery derselben Version |
| 14 Sonoma / 15 Sequoia / 26 Tahoe | 32 GB | `BaseSystem.dmg` **von Monterey** |

- Recovery und PKG müssen zur **selben Hauptversion** gehören (gleiche Hauptversion genügt, Patch-Versionen dürfen abweichen).
- Neuere Recovery-Versionen ab 14 können FAT32/ExFAT nicht einbinden; deshalb muss `com.apple.recovery.boot` das Wiederherstellungsimage von Monterey enthalten, während das PKG die Version enthält, die installiert werden soll.
- Die ExFAT-Clustergröße muss ≤ 1024 KB betragen, andernfalls schlägt das Einbinden in der Recovery fehl.

## Mit QuickEFI

1. Image-Verwaltung → Image-Download → Hauptversion aufklappen → „Offline-Installationspaket (PKG)“ und den Download abwarten.
2. Die Seite wechselt automatisch zu „Image schreiben“. Wählen Sie unter „Offline-Installationsstick (PKG unverändert schreiben)“ den USB-Stick und das vorhandene OpenCore-Verzeichnis `EFI` und klicken Sie auf „Zweigeteilten Installationsstick erstellen“. Verwenden Sie das EFI-Verzeichnis, das QuickEFI für die Konfiguration dieses Rechners erzeugt hat.
3. Das Programm führt dann der Reihe nach aus: GPT mit zwei Partitionen neu erstellen → `EFI` auf die FAT32-Partition schreiben → `com.apple.recovery.boot` herunterladen und schreiben → das PKG auf die ExFAT-Partition kopieren. Ab 14 Sonoma wird automatisch die Recovery von Monterey verwendet.
4. Laden Sie `UnPlugged.command` von [UnPlugged](https://github.com/corpnewt/UnPlugged) herunter und kopieren Sie die Datei in das Stammverzeichnis der ExFAT-Partition (das Programm lädt dieses Skript nicht über das Netzwerk).
5. Beim Start den USB-Stick auswählen → OpenCore → macOS Base System → den Zieldatenträger im Festplatten-Dienstprogramm löschen (APFS / GUID) → im Terminal ausführen:

```bash
cd /Volumes/UNPLUGGED
bash UnPlugged.command
```

6. Wählen Sie `Fully expand InstallAssistant.pkg`, danach das Zielvolume, bestätigen Sie mit `y` und warten Sie, bis der Installer startet.

## Manuell (Windows)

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

Anschließend:

1. Kopieren Sie `EFI` und `com.apple.recovery.boot` (einschließlich `BaseSystem.dmg` / `.chunklist`) nach `E:\`.
2. Kopieren Sie `InstallAssistant.pkg` und `UnPlugged.command` nach `F:\`.
3. Werfen Sie den USB-Stick sicher aus (stellen Sie sicher, dass der Cache vollständig geschrieben wurde).

::: warning Häufige Fehler
- `BaseSystem.chunklist` wurde vergessen → der Starteintrag erscheint nicht.
- ExFAT wurde mit der Standard-Clustergröße von 4096 KB formatiert → die Datenpartition ist in der Recovery nicht sichtbar.
- Bei 14+ wurde eine Recovery derselben Version verwendet → nach dem Start in die Recovery lässt sich die Datenpartition nicht einbinden, und `UNPLUGGED` erscheint nicht unter `/Volumes`.
:::
