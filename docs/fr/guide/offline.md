# Version hors ligne (PKG + UnPlugged)

La version hors ligne place l'`InstallAssistant.pkg` officiel d'Apple tel quel sur la partition de données de la clé USB, **sans aucune conversion de format**. Après le démarrage sous Recovery, le script UnPlugged le décompresse et l'installe sur place, sans aucune connexion réseau.

## Principe

- `InstallAssistant.pkg` ne peut pas démarrer seul, ce n'est qu'un paquet d'installation.
- La clé USB est divisée en deux partitions : FAT32 pour les fichiers de démarrage OpenCore et l'environnement de récupération, ExFAT pour le PKG et le script.
- Dans Recovery, lancez [UnPlugged](https://github.com/corpnewt/UnPlugged), exécutez `pkgutil --expand-full` pour extraire `Install macOS.app`, puis démarrez l'installateur officiel.

## Structure du support

```
Clé USB
├─ Partition 1 : FAT32, environ 2GB (label OPENCORE)
│  ├─ EFI/
│  └─ com.apple.recovery.boot/
│     ├─ BaseSystem.dmg
│     └─ BaseSystem.chunklist
└─ Partition 2 : ExFAT, espace restant (label UNPLUGGED)
   ├─ InstallAssistant.pkg
   └─ UnPlugged.command
```

## Capacité et règles d'association

| Version | Clé USB | Recovery de démarrage |
| --- | --- | --- |
| 10.13 ~ 13 | 16GB | Recovery de la même version |
| 14 Sonoma / 15 Sequoia / 26 Tahoe | 32GB | `BaseSystem.dmg` **de Monterey** |

- Recovery et le PKG doivent être de la **même version majeure** (la même version majeure suffit, les versions de correctif peuvent différer).
- Les nouveaux Recovery à partir de 14 ne montent pas FAT32/ExFAT ; placez donc l'image de récupération de Monterey dans `com.apple.recovery.boot`, et utilisez pour le PKG la version que vous voulez installer.
- La taille de cluster ExFAT doit être ≤ 1024KB, sinon le montage échoue dans Recovery.

## Avec QuickEFI

1. Gestion des images → Téléchargement d'images → dépliez la version majeure → « Paquet d'installation hors ligne (PKG) », puis attendez la fin du téléchargement.
2. La page bascule automatiquement vers « Gravure d'image » ; dans « Clé d'installation hors ligne (PKG écrit tel quel) », sélectionnez la clé USB et le répertoire `EFI` OpenCore existant, puis cliquez sur « Créer une clé d'installation à deux partitions ». Utilisez le répertoire EFI que QuickEFI a généré pour la configuration de cette machine.
3. Le programme effectue ensuite dans l'ordre : reconstruire le GPT à deux partitions → écrire `EFI` sur la partition FAT32 → télécharger et écrire `com.apple.recovery.boot` → copier le PKG sur la partition ExFAT. À partir de 14 Sonoma, il utilise automatiquement le Recovery de Monterey.
4. Téléchargez `UnPlugged.command` depuis [UnPlugged](https://github.com/corpnewt/UnPlugged) et copiez-le à la racine de la partition ExFAT (le programme ne récupère pas ce script par le réseau).
5. Au démarrage, sélectionnez la clé USB → OpenCore → macOS Base System → effacez le disque cible avec l'Utilitaire de disque (APFS / GUID) → exécutez dans le Terminal :

```bash
cd /Volumes/UNPLUGGED
bash UnPlugged.command
```

6. Choisissez `Fully expand InstallAssistant.pkg`, puis le volume cible, confirmez avec `y` et attendez le démarrage de l'installateur.

## Manuel (Windows)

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

Ensuite :

1. Copiez `EFI` et `com.apple.recovery.boot` (y compris `BaseSystem.dmg` / `.chunklist`) vers `E:\`.
2. Copiez `InstallAssistant.pkg` et `UnPlugged.command` vers `F:\`.
3. Éjectez la clé USB en toute sécurité (pour vous assurer que le cache est vidé).

::: warning Pièges courants
- Oubli de `BaseSystem.chunklist` → l'entrée de démarrage n'apparaît pas.
- ExFAT formaté avec la taille de cluster par défaut de 4096KB → la partition de données est invisible dans Recovery.
- Recovery de la même version utilisé sur 14+ → après le démarrage dans Recovery, la partition de données ne peut pas être montée et `UNPLUGGED` n'apparaît pas sous `/Volumes`.
:::
