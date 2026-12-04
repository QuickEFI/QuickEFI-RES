# Guida di scrittura

QuickEFI divide i supporti di installazione macOS in tre categorie: scegliere quella sbagliata è la causa più comune di fallimento.

| Tipo | Struttura del supporto | Requisiti | Ideale per |
| --- | --- | --- | --- |
| [Versione online (REC)](/it/guide/online) | Partizione singola FAT32: `EFI` + `com.apple.recovery.boot` | Connessione a internet durante l'installazione | Computer con scheda di rete funzionante che vogliono risparmiare spazio sulla chiavetta |
| [Versione offline (PKG)](/it/guide/offline) | Due partizioni: FAT32 (avvio) + ExFAT (PKG + UnPlugged) | Chiavetta da 16 GB (32 GB per Tahoe) | Nessuna scheda di rete, installazione offline |
| [Versione di ripristino (R-Drive)](/it/guide/recovery) | Scrittura del file `.rdr` sull'intero disco | R-Drive Image, volumi da 8 GB o più | Ripristino dell'intero disco, migrazione dei dati esistenti |

::: warning Non confondere questi tre concetti
- **Il PKG non può avviarsi da solo**: `InstallAssistant.pkg` è solo un pacchetto di installazione e va messo nella partizione dati, dove UnPlugged lo scompatta all'interno di Recovery.
- **DMG/ISO non servono per scrivere la chiavetta**: servono solo alle macchine virtuali, vedi [Conversione di formato](/it/guide/convert).
- **La versione di ripristino non è un disco di installazione**: `.rdr` è un'immagine disco di R-Drive che sovrascrive tutte le partizioni del disco di destinazione.
:::

## Prerequisiti generali

- Un EFI OpenCore funzionante (puoi generarlo con QuickEFI).
- Su Windows servono i privilegi di amministratore; la creazione delle partizioni e la scrittura cancellano il disco di destinazione.
- Da Sonoma (14) in poi Recovery non monta FAT32/ExFAT per impostazione predefinita, quindi la versione offline va avviata con un Recovery legacy (Monterey).
