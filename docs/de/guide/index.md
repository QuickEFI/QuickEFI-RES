# Schreibanleitung für USB-Medien

QuickEFI unterteilt macOS-Installationsmedien in drei Typen. Die Wahl des falschen Typs ist die häufigste Ursache für Fehlschläge.

| Typ | Aufbau des Mediums | Voraussetzungen | Geeignet für |
| --- | --- | --- | --- |
| [Online-Version (REC)](/de/guide/online) | Eine FAT32-Partition: `EFI` + `com.apple.recovery.boot` | Netzwerkzugriff während der Installation | Geräte mit funktionierender Netzwerkkarte, die USB-Speicherplatz sparen möchten |
| [Offline-Version (PKG)](/de/guide/offline) | Zwei Partitionen: FAT32 (Start) + ExFAT (PKG + UnPlugged) | 16-GB-USB-Stick (32 GB für Tahoe) | Keine Netzwerkkarte, Offline-Installation gewünscht |
| [Restore-Version (R-Drive)](/de/guide/recovery) | Schreibt die `.rdr` auf die gesamte Festplatte | R-Drive Image, Teilarchive ab 8 GB | Vollständige Wiederherstellung der Festplatte, Migration vorhandener Daten |

::: warning Diese drei Konzepte nicht verwechseln
- **Ein PKG ist nicht direkt bootfähig**: `InstallAssistant.pkg` ist lediglich ein Installationspaket und muss auf der Datenpartition liegen, damit UnPlugged es in der Recovery entpackt.
- **DMG/ISO sind zum Schreiben auf einen USB-Stick nicht erforderlich**: Sie werden nur für virtuelle Maschinen benötigt, siehe [Formatkonvertierung](/de/guide/convert).
- **Die Restore-Version ist kein Installationsmedium**: Bei `.rdr` handelt es sich um ein Datenträgerimage von R-Drive, das alle Partitionen des Zieldatenträgers überschreibt.
:::

## Allgemeine Voraussetzungen

- Ein funktionsfähiges OpenCore-EFI (kann mit QuickEFI erzeugt werden).
- Unter Windows sind Administratorrechte erforderlich; Partitionierung und Schreibvorgänge löschen den Zieldatenträger.
- Ab Sonoma (14) kann Recovery FAT32/ExFAT standardmäßig nicht einbinden; für die Offline-Version muss daher eine ältere Recovery (Monterey) zum Starten verwendet werden.
