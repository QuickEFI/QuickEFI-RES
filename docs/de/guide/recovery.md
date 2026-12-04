# Restore-Version (R-Drive)

Die Restore-Version ist ein **Datenträgerimage von R-Drive Image** (`.rdr`), das von Drittanbieter-Sharing-Sites bereitgestellt und als RAR-Teilarchive gepackt wird. Es überschreibt den gesamten Zieldatenträger und stellt damit eine „Wiederherstellung“ und keine „Installation“ dar.

## Download

Suchen Sie in [Downloads](/de/downloads) die passende Version und laden Sie die Teilarchive einzeln herunter (`part1.rar`, `part2.rar`…). Alle Teilarchive müssen im selben Verzeichnis liegen.

## Entpacken

Unter Windows genügt es, das erste Teilarchiv mit 7-Zip oder WinRAR zu entpacken, um das vollständige Image zu erhalten:

```bat
"C:\Program Files\7-Zip\7z.exe" x "macOS Tahoe 26.4 恢复版.part1.rar" -oD:\macos-rdr
```

## Schreiben

1. Installieren Sie R-Drive Image (QuickEFI ruft dessen Kommandozeilenprogramm `r-driveimagecl.exe` auf).
2. Klicken Sie in QuickEFI auf „Restore-Version (N Teilarchive)“: Das Programm lädt alle Teilarchive herunter, entpackt die `.rdr` und wechselt automatisch zur Seite „Image schreiben“.
3. Wählen Sie den USB-Stick, prüfen Sie die Nummer der Quellpartition (üblich ist `1:1`; Sie können sie in R-Drive Image durch Öffnen des Images kontrollieren) und klicken Sie auf „Schreiben starten“.
4. Ohne installiertes R-Drive können Sie den Vorgang auch manuell ausführen:

```bat
"C:\Program Files\R-Drive Image\r-driveimagecl.exe" /a /o restore -s=1:1 -d=2 -a="D:\macos-rdr\xxx.rdr"
```

`-d` ist die Nummer des physischen Zieldatenträgers (ermitteln Sie sie mit `diskpart` → `list disk`); **eine falsche Auswahl löscht den gesamten Datenträger**.

::: danger Achtung
- Die Restore-Version überschreibt alle Partitionen des Zieldatenträgers. Sichern Sie vorher Ihre Daten.
- Die Variante `AVX2-Patch` ersetzt den Kernel im Wiederherstellungsimage und ist nur für ältere CPUs (ohne AVX2) erforderlich.
- Nach dem Entpacken der Teilarchive ist die `.rdr` in der Regel über 10 GB groß; reservieren Sie mindestens 20 GB Speicherplatz.
:::
