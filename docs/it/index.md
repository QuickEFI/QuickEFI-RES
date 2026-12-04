---
layout: home

hero:
  name: Risorse QuickEFI
  text: Immagini di installazione macOS e risorse per la scrittura su USB
  tagline: Recovery online, PKG offline e versioni di ripristino R-Drive, tutti link diretti; con script per la scrittura su USB OpenCore e la conversione di formato
  actions:
    - theme: brand
      text: Sfoglia tutte le risorse
      link: /it/downloads
    - theme: alt
      text: Come creare una chiavetta di installazione offline
      link: /it/guide/offline

features:
  - title: Tre tipi di immagine
    details: La versione online usa macrecovery per il ripristino via rete; quella offline è l'InstallAssistant.pkg ufficiale di Apple; quella di ripristino è composta dai volumi .rdr di R-Drive, da Lion a Tahoe.
  - title: Temi pronti
    details: ModernView, Cielo notturno di Skadi e AsusROG sono già confezionati come pacchetti di temi OC e si possono installare direttamente dal mercato dei temi di QuickEFI.
  - title: Funziona anche su Windows
    details: "La versione offline non converte nulla: metti il PKG nella partizione dati della chiavetta USB, avvia Recovery e lascia che UnPlugged lo scompatta e lo installi sul posto."
  - title: Solo un indice
    details: Tutti i file provengono dalla CDN di Apple o da siti di condivisione; questo sito non ospita le immagini, ma mantiene soltanto i link diretti, le informazioni di verifica e le istruzioni d'uso.
  - title: Dati da un'unica fonte
    details: "Il client QuickEFI e questo sito condividono lo stesso releases.json: aggiorni l'indice una volta e la modifica vale subito per entrambi."
---

## Come scegliere

| Esigenza | Cosa scegliere | Note |
| --- | --- | --- |
| Il computer ha una scheda di rete funzionante | Versione online (REC) | Circa 700 MB; durante l'installazione il resto viene scaricato da internet |
| Nessuna scheda di rete funzionante / vuoi installare offline | Versione offline (PKG) | 12–19 GB; serve una chiavetta da almeno 16 GB, per Tahoe meglio 32 GB |
| Vuoi ripristinare l'intero disco (sistema già installato compreso) | Versione di ripristino (R-Drive) | Volumi da 8–14 GB; richiede R-Drive Image installato |
| Vuoi creare una macchina virtuale (VMware/PD) | Versione offline convertita in DMG/ISO | Gli script di conversione girano solo su macOS/Linux, vedi [Conversione di formato](/it/guide/convert) |

## Copertura delle versioni

- **10.7 – 10.12**: dmg ufficiali di Apple (`InstallMacOSX.dmg` / `InstallOS.dmg`); 10.9 Mavericks è stato ritirato da Apple
- **10.13 – 10.15**: Apple non fornisce link diretti pubblici, è disponibile solo la versione di ripristino
- **11 – 26**: `InstallAssistant.pkg` ufficiale di Apple, con versione di ripristino disponibile

::: warning Validità dei link diretti
I link diretti di Apple su `swcdn.apple.com` ritirano i pacchetti vecchi a ogni nuova release. I link scaduti nell'indice restituiscono 403: quando succede passa a un altro build della stessa versione, oppure aggiorna l'indice in [QuickEFI](https://github.com/QuickEFI/QuickEFI).
:::
