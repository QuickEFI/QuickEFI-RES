# Version de restauration (R-Drive)

La version de restauration est une **image disque R-Drive Image** (`.rdr`) fournie par des sites de partage tiers, conditionnée en volumes RAR. Elle écrase la totalité du disque cible : il s'agit d'une « restauration » et non d'une « installation ».

## Téléchargement

Recherchez la version correspondante dans [Téléchargements](/fr/downloads) et téléchargez les volumes un par un (`part1.rar`, `part2.rar`…). Tous les volumes doivent être placés dans le même répertoire.

## Extraction

Sous Windows, extrayez le premier volume avec 7-Zip ou WinRAR pour reconstituer l'image complète :

```bat
"C:\Program Files\7-Zip\7z.exe" x "macOS Tahoe 26.4 恢复版.part1.rar" -oD:\macos-rdr
```

## Écriture

1. Installez R-Drive Image (QuickEFI appelle son outil en ligne de commande `r-driveimagecl.exe`).
2. Dans QuickEFI, cliquez sur « Version de restauration (N volumes) » : le programme télécharge tous les volumes, extrait le `.rdr` et bascule automatiquement vers la page « Gravure d'image ».
3. Sélectionnez la clé USB, vérifiez le numéro de partition source (souvent `1:1`, consultable en ouvrant l'image dans R-Drive Image), puis cliquez sur « Démarrer l'écriture ».
4. Si R-Drive n'est pas installé, vous pouvez aussi lancer la commande manuellement :

```bat
"C:\Program Files\R-Drive Image\r-driveimagecl.exe" /a /o restore -s=1:1 -d=2 -a="D:\macos-rdr\xxx.rdr"
```

`-d` est le numéro du disque physique cible (à vérifier avec `diskpart` → `list disk`) ; **un mauvais choix efface tout le disque**.

::: danger Attention
- La version de restauration écrase toutes les partitions du disque cible, sauvegardez d'abord vos données.
- La variante « correctif AVX2 » remplace le noyau dans l'image de restauration ; elle n'est nécessaire que pour les anciens processeurs (sans AVX2).
- Après extraction des volumes, le `.rdr` dépasse généralement 10GB ; prévoyez au moins 20GB d'espace disque.
:::
