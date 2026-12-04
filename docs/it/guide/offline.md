# Versione offline (PKG + UnPlugged)

La versione offline copia l'`InstallAssistant.pkg` ufficiale di Apple così com'è nella partizione dati della chiavetta USB, **senza alcuna conversione di formato**. Dopo l'avvio in Recovery, lo script UnPlugged scompatta e installa il pacchetto sul posto, senza mai bisogno di rete.

## Come funziona

- `InstallAssistant.pkg` non può avviarsi da solo: è soltanto un pacchetto di installazione.
- La chiavetta è divisa in due partizioni: FAT32 contiene l'avvio OpenCore e l'ambiente di ripristino, ExFAT contiene il PKG e lo script.
- In Recovery avvia [UnPlugged](https://github.com/corpnewt/UnPlugged), esegui `pkgutil --expand-full` per estrarre `Install macOS.app`, poi avvia l'installer ufficiale.

## Struttura del supporto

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

## Capacità e regole di abbinamento

| Versione | Chiavetta USB | Recovery di avvio |
| --- | --- | --- |
| 10.13 – 13 | 16 GB | Recovery della stessa versione |
| 14 Sonoma / 15 Sequoia / 26 Tahoe | 32 GB | `BaseSystem.dmg` **di Monterey** |

- Il Recovery e il PKG devono essere della **stessa versione principale** (basta che la major coincida; le versioni patch possono essere diverse).
- I nuovi Recovery da 14 in poi non montano FAT32/ExFAT, quindi in `com.apple.recovery.boot` va messa l'immagine di ripristino di Monterey, mentre il PKG deve essere la versione che vuoi installare.
- La dimensione del cluster ExFAT deve essere ≤ 1024 KB, altrimenti il montaggio in Recovery fallisce.

## Con QuickEFI

1. Gestione immagini → Download immagini → espandi la versione principale → «Installatore offline (PKG)», poi attendi la fine del download.
2. La pagina passa automaticamente a «Masterizzazione immagine»: in «Chiavetta di installazione offline (scrittura del PKG così com'è)» seleziona la chiavetta e la cartella `EFI` di OpenCore che hai già, poi fai clic su «Crea chiavetta a due partizioni». Usa la cartella EFI generata da QuickEFI per la configurazione di questo computer.
3. Il programma procede in sequenza: ricrea la doppia partizione GPT → scrive `EFI` nella partizione FAT32 → scarica e scrive `com.apple.recovery.boot` → copia il PKG nella partizione ExFAT. Da 14 Sonoma in poi passa automaticamente al Recovery di Monterey.
4. Scarica `UnPlugged.command` da [UnPlugged](https://github.com/corpnewt/UnPlugged) e copialo nella radice della partizione ExFAT (il programma non scarica questo script dalla rete).
5. All'avvio seleziona la chiavetta → OpenCore → macOS Base System → con Utility Disco inizializza il disco di destinazione (APFS / GUID) → poi esegui nel Terminale:

```bash
cd /Volumes/UNPLUGGED
bash UnPlugged.command
```

6. Scegli `Fully expand InstallAssistant.pkg`, seleziona il volume di destinazione, conferma con `y` e attendi l'avvio dell'installer.

## Manuale (Windows)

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

Poi:

1. Copia `EFI` e `com.apple.recovery.boot` (con `BaseSystem.dmg` / `.chunklist`) in `E:\`.
2. Copia `InstallAssistant.pkg` e `UnPlugged.command` in `F:\`.
3. Espelli la chiavetta in modo sicuro (per essere certo che la cache sia stata scritta).

::: warning Errori comuni
- Se dimentichi `BaseSystem.chunklist` → la voce di avvio non compare.
- Se usi ExFAT con il cluster predefinito da 4096 KB → in Recovery la partizione dati non si vede.
- Se su 14+ usi il Recovery della stessa versione → dopo l'avvio in Recovery la partizione dati non viene montata e in `/Volumes` non compare `UNPLUGGED`.
:::
