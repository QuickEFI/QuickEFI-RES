---
layout: home

hero:
  name: Ressources QuickEFI
  text: Images d'installation macOS et ressources pour l'écriture USB
  tagline: Récupération en ligne, PKG hors ligne et images de restauration R-Drive, tous en liens directs ; avec les scripts OpenCore d'écriture USB et de conversion de format
  actions:
    - theme: brand
      text: Parcourir toutes les ressources
      link: /fr/downloads
    - theme: alt
      text: Comment créer une clé d'installation hors ligne
      link: /fr/guide/offline

features:
  - title: Trois types d'images
    details: La version en ligne utilise macrecovery pour la récupération par le réseau ; la version hors ligne est l'InstallAssistant.pkg officiel d'Apple ; la version de restauration correspond aux volumes .rdr de R-Drive, de Lion à Tahoe.
  - title: Thèmes prêts à l'emploi
    details: ModernView, Ciel nocturne de Skadi et AsusROG (Republic of Gamers) sont déjà empaquetés en thèmes OC, installables directement depuis la boutique de thèmes de QuickEFI.
  - title: Fonctionne aussi sous Windows
    details: "La version hors ligne ne convertit pas le format : placez directement le PKG sur la partition de données de la clé USB, puis démarrez sous Recovery et laissez UnPlugged l'extraire et l'installer sur place."
  - title: Un simple index
    details: Tous les fichiers proviennent du CDN d'Apple ou de sites de partage ; ce site n'héberge pas les images, il ne maintient que les liens directs, les informations de vérification et les notes d'utilisation.
  - title: Une source de données unique
    details: "Le client QuickEFI et ce site partagent le même releases.json : une seule mise à jour de l'index s'applique aux deux côtés en même temps."
---

## Comment choisir

| Besoin | Quel type choisir | Remarques |
| --- | --- | --- |
| La machine dispose d'une carte réseau fonctionnelle | Version en ligne (REC) | Environ 700MB ; le reste est téléchargé par le réseau pendant l'installation |
| Pas de carte réseau / installation hors ligne | Version hors ligne (PKG) | 12~19GB ; clé USB de 16GB minimum, 32GB conseillés pour Tahoe |
| Restauration complète du disque (système déjà installé inclus) | Version de restauration (R-Drive) | Volumes de 8~14GB ; nécessite R-Drive Image |
| Créer une machine virtuelle (VMware/PD) | Convertir la version hors ligne en DMG/ISO | Les scripts de conversion ne s'exécutent que sous macOS/Linux, voir [Conversion de format](/fr/guide/convert) |

## Versions couvertes

- **10.7 ~ 10.12** : dmg officiels d'Apple (`InstallMacOSX.dmg` / `InstallOS.dmg`) ; 10.9 Mavericks a été retiré par Apple
- **10.13 ~ 10.15** : Apple ne fournit pas de lien direct public, seule la version de restauration est disponible
- **11 ~ 26** : `InstallAssistant.pkg` officiel d'Apple, avec en plus la version de restauration

::: warning Durée de validité des liens directs
Les liens directs `swcdn.apple.com` d'Apple retirent les anciens paquets à chaque nouvelle version. Les liens morts de l'index renvoient une erreur 403 ; dans ce cas, passez à un autre build de la même version, ou actualisez l'index dans [QuickEFI](https://github.com/QuickEFI/QuickEFI).
:::
