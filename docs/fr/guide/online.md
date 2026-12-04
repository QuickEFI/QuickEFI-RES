# Version en ligne (REC)

La version en ligne n'écrit que l'environnement de récupération sur la clé USB ; lors de l'installation, macOS est téléchargé par le réseau, ce qui réduit l'occupation de la clé (environ 700MB à 1GB).

## Structure du support

```
Clé USB (FAT32, une seule partition suffit)
├─ EFI/                      Démarrage OpenCore
└─ com.apple.recovery.boot/
   ├─ BaseSystem.dmg
   └─ BaseSystem.chunklist
```

## Avec QuickEFI

1. Gestion des images → Téléchargement d'images → dépliez la version majeure correspondante → cliquez sur « Récupération en ligne (REC) ».
2. Le programme appelle le `macrecovery.py` fourni avec OpenCore pour télécharger `BaseSystem.dmg` / `.chunklist`, puis bascule automatiquement vers « Gravure d'image » une fois terminé.
3. Dans « Récupération REC », sélectionnez l'ESP de la clé USB ou n'importe quelle partition FAT32, puis cliquez sur « Écrire REC sur la partition » (sans formatage).
4. Sur la page « Génération de démarrage », écrivez l'EFI généré selon la configuration de cette machine sur l'ESP de la même clé USB.

## Manuel (Windows)

```bat
:: 1. Préparer la clé USB (administrateur)
diskpart
list disk
select disk 1
clean
convert gpt
create partition primary
format fs=fat32 quick
assign letter=E
exit

:: 2. Télécharger l'image de récupération (Python requis)
python macrecovery.py -b Mac-CFF7D910A743CAAF -m 00000000000000000 -os latest download
```

Copiez l'intégralité du répertoire `com.apple.recovery.boot` généré vers `E:\`, puis copiez le répertoire EFI vers `E:\EFI`.

## board-id par version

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

::: tip Anciennes versions
Le service de récupération des 10.7~10.12 renvoie souvent un résultat vide, Apple l'a pratiquement fermé ; pour ces versions, utilisez directement le dmg hors ligne.
:::
