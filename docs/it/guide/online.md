# Versione online (REC)

La versione online scrive sulla chiavetta solo l'ambiente di ripristino: macOS viene scaricato da internet durante l'installazione, quindi occupa poco spazio (circa 700 MB–1 GB).

## Struttura del supporto

```
U 盘（FAT32，单分区即可）
├─ EFI/                      OpenCore 引导
└─ com.apple.recovery.boot/
   ├─ BaseSystem.dmg
   └─ BaseSystem.chunklist
```

## Con QuickEFI

1. Gestione immagini → Download immagini → espandi la versione principale corrispondente → fai clic su «Recovery online (REC)».
2. Il programma usa `macrecovery.py` incluso in OpenCore per scaricare `BaseSystem.dmg` / `.chunklist` e al termine passa da solo a «Masterizzazione immagine».
3. In «Recovery REC» seleziona l'ESP della chiavetta o una qualsiasi partizione FAT32, poi fai clic su «Scrivi REC nella partizione» (senza formattare).
4. Nella pagina «Generazione avvio» scrivi l'EFI generato per la configurazione di questo computer nell'ESP della stessa chiavetta.

## Manuale (Windows)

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

Copia l'intera cartella `com.apple.recovery.boot` generata in `E:\`, poi copia la cartella EFI in `E:\EFI`.

## board-id per versione

| Versione | board-id | MLB |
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

::: tip Versioni più vecchie
Il servizio di ripristino per 10.7–10.12 restituisce spesso una risposta vuota e Apple lo ha ormai praticamente disattivato; per queste versioni conviene usare direttamente il dmg offline.
:::
