# Guide d'écriture USB

QuickEFI classe les supports d'installation macOS en trois types ; choisir le mauvais type est la cause d'échec la plus fréquente.

| Type | Structure du support | Requis | Adapté à |
| --- | --- | --- | --- |
| [Version en ligne (REC)](/fr/guide/online) | Partition FAT32 unique : `EFI` + `com.apple.recovery.boot` | Connexion réseau au moment de l'installation | Carte réseau disponible, économiser l'espace de la clé USB |
| [Version hors ligne (PKG)](/fr/guide/offline) | Deux partitions : FAT32 (démarrage) + ExFAT (PKG + UnPlugged) | Clé USB de 16GB (32GB pour Tahoe) | Pas de carte réseau, installation hors ligne |
| [Version de restauration (R-Drive)](/fr/guide/recovery) | Écriture du `.rdr` sur le disque entier | R-Drive Image, volumes de 8GB et plus | Restauration du disque entier, migration avec données |

::: warning Ne confondez pas ces trois concepts
- **Un PKG ne démarre pas seul** : `InstallAssistant.pkg` n'est qu'un paquet d'installation ; il doit être placé sur la partition de données et être décompressé par UnPlugged depuis Recovery.
- **DMG/ISO ne sont pas indispensables pour l'écriture** : seules les machines virtuelles en ont besoin, voir [Conversion de format](/fr/guide/convert).
- **La version de restauration n'est pas un disque d'installation** : `.rdr` est une image disque R-Drive qui écrase toutes les partitions du disque cible.
:::

## Prérequis communs

- Un EFI OpenCore fonctionnel (générable avec QuickEFI).
- Sous Windows, des droits administrateur sont nécessaires ; le partitionnement et l'écriture effacent le disque cible.
- À partir de Sonoma (14), Recovery ne monte plus FAT32/ExFAT par défaut ; la version hors ligne doit démarrer avec l'ancien Recovery (Monterey).
