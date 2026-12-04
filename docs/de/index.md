---
layout: home

hero:
  name: QuickEFI-Ressourcen
  text: macOS-Installationsimages und Ressourcen zum Beschreiben von USB-Sticks
  tagline: Online-Wiederherstellung, Offline-PKG und R-Drive-Restore, alle als Direktlinks; dazu Skripte zum Schreiben mit OpenCore und zur Formatkonvertierung
  actions:
    - theme: brand
      text: Alle Ressourcen ansehen
      link: /de/downloads
    - theme: alt
      text: So erstellen Sie einen Offline-Installationsstick
      link: /de/guide/offline

features:
  - title: Drei Image-Typen
    details: Die Online-Version lädt die Wiederherstellung mit macrecovery über das Netzwerk; die Offline-Version ist Apples offizielles InstallAssistant.pkg; die Restore-Version besteht aus den .rdr-Teilarchiven von R-Drive und deckt Lion bis Tahoe ab.
  - title: Vorgefertigte Designs
    details: ModernView, Skadis Nachthimmel und AsusROG sind als OC-Designpakete aufbereitet und lassen sich direkt im QuickEFI-Designmarkt installieren.
  - title: Auch unter Windows nutzbar
    details: Bei der Offline-Version entfällt die Formatkonvertierung – legen Sie das PKG einfach auf der Datenpartition des USB-Sticks ab, starten Sie in die Recovery und lassen Sie es von UnPlugged direkt entpacken und installieren.
  - title: Reiner Index
    details: Alle Dateien stammen von Apples CDN oder von Sharing-Sites. Diese Website hostet keine Images, sondern pflegt ausschließlich Direktlinks, Prüfsummen und Hinweise zur Verwendung.
  - title: Eine gemeinsame Datenquelle
    details: Der QuickEFI-Client und diese Website nutzen dieselbe releases.json; eine Aktualisierung des Index wirkt sofort auf beiden Seiten.
---

## Welche Variante passt?

| Anforderung | Empfohlene Variante | Hinweise |
| --- | --- | --- |
| Der Rechner hat eine funktionierende Netzwerkkarte | Online-Version (REC) | Rund 700 MB; der Rest wird bei der Installation über das Netzwerk geladen |
| Keine funktionierende Netzwerkkarte / Offline-Installation gewünscht | Offline-Version (PKG) | 12–19 GB, USB-Stick ab 16 GB, für Tahoe werden 32 GB empfohlen |
| Vollständige Wiederherstellung der Festplatte (inklusive bereits installiertem System) | Restore-Version (R-Drive) | 8–14 GB Teilarchive, R-Drive Image muss installiert sein |
| Virtuelle Maschine (VMware/PD) | Offline-Version, anschließend nach DMG/ISO konvertieren | Die Konvertierungsskripte laufen nur unter macOS/Linux, siehe [Formatkonvertierung](/de/guide/convert) |

## Versionsabdeckung

- **10.7 – 10.12**: Apples offizielle DMG (`InstallMacOSX.dmg` / `InstallOS.dmg`); 10.9 Mavericks wurde von Apple aus dem Programm genommen
- **10.13 – 10.15**: Apple stellt keine öffentlichen Direktlinks bereit, nur die Restore-Version ist verfügbar
- **11 – 26**: Apples offizielles `InstallAssistant.pkg`, zusätzlich als Restore-Version verfügbar

::: warning Gültigkeit der Direktlinks
Apples Direktlinks auf `swcdn.apple.com` werden mit dem Erscheinen neuer Versionen für ältere Pakete abgeschaltet. Ungültige Links im Index liefern 403. Wechseln Sie in diesem Fall auf einen anderen Build derselben Version oder aktualisieren Sie den Index in [QuickEFI](https://github.com/QuickEFI/QuickEFI).
:::
