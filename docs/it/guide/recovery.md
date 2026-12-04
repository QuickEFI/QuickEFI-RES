# Versione di ripristino (R-Drive)

La versione di ripristino è un'**immagine disco di R-Drive Image** (`.rdr`) distribuita da siti di condivisione di terze parti e confezionata in volumi RAR. Sovrascrive l'intero disco di destinazione: è un «ripristino», non un'«installazione».

## Download

Trova la versione corrispondente in [Download delle risorse](/it/downloads) e scarica i volumi uno per uno (`part1.rar`, `part2.rar`…). I volumi devono stare tutti nella stessa cartella.

## Estrazione

Su Windows basta estrarre il primo volume con 7-Zip o WinRAR per ricostruire l'immagine completa:

```bat
"C:\Program Files\7-Zip\7z.exe" x "macOS Tahoe 26.4 恢复版.part1.rar" -oD:\macos-rdr
```

## Scrittura

1. Installa R-Drive Image (QuickEFI usa la sua interfaccia a riga di comando `r-driveimagecl.exe`).
2. In QuickEFI fai clic su «Versione di ripristino (N volumi)»: il programma scarica tutti i volumi, estrae il file `.rdr` e passa automaticamente alla pagina «Masterizzazione immagine».
3. Seleziona la chiavetta, verifica il numero della partizione di origine (di solito `1:1`; puoi controllarlo aprendo l'immagine con R-Drive Image) e fai clic su «Avvia scrittura».
4. Se R-Drive non è installato puoi anche eseguire il comando a mano:

```bat
"C:\Program Files\R-Drive Image\r-driveimagecl.exe" /a /o restore -s=1:1 -d=2 -a="D:\macos-rdr\xxx.rdr"
```

`-d` è il numero del disco fisico di destinazione (controllalo con `diskpart` → `list disk`); **se scegli quello sbagliato cancelli l'intero disco**.

::: danger Attenzione
- La versione di ripristino sovrascrive tutte le partizioni del disco di destinazione: fai prima un backup dei dati.
- La variante `Patch AVX2` sostituisce il kernel all'interno dell'immagine di ripristino e serve solo ai processori vecchi (senza AVX2).
- Dopo l'estrazione dei volumi il file `.rdr` supera di solito i 10 GB, quindi lascia almeno 20 GB liberi sul disco.
:::
