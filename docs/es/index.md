---
layout: home

hero:
  name: QuickEFI Recursos
  text: Imágenes de instalación de macOS y recursos para grabar en USB
  tagline: Recuperación en línea, PKG sin conexión y versiones de restauración R-Drive, todos con enlace directo; junto con scripts de OpenCore para grabar en USB y convertir formatos
  actions:
    - theme: brand
      text: Ver todos los recursos
      link: /es/downloads
    - theme: alt
      text: Cómo hacer un disco de instalación sin conexión
      link: /es/guide/offline

features:
  - title: Tres tipos de imagen
    details: La versión en línea usa macrecovery para recuperar por red; la versión sin conexión es el InstallAssistant.pkg oficial de Apple; la versión de restauración son los volúmenes .rdr de R-Drive, que cubren desde Lion hasta Tahoe.
  - title: Temas listos para usar
    details: ModernView, El cielo nocturno de Skadi y el AsusROG de Republic of Gamers ya están empaquetados como temas de OC y se pueden instalar directamente desde el mercado de temas de QuickEFI.
  - title: También funciona en Windows
    details: "La versión sin conexión no convierte el formato: basta con copiar el PKG a la partición de datos del USB y, al entrar en Recovery, UnPlugged lo descomprime e instala en el momento."
  - title: Solo un índice
    details: Todos los archivos provienen del CDN de Apple o de sitios de intercambio; este sitio no aloja las imágenes, solo mantiene los enlaces directos, la información de verificación y las instrucciones de uso.
  - title: Datos de la misma fuente
    details: El cliente de QuickEFI y este sitio comparten el mismo releases.json, así que al actualizar el índice una vez, los cambios se aplican a ambos al mismo tiempo.
---

## Cómo elegir

| Necesidad | Qué elegir | Notas |
| --- | --- | --- |
| El equipo tiene una tarjeta de red utilizable | Versión en línea (REC) | Unos 700 MB; durante la instalación se descarga el resto por red |
| El equipo no tiene tarjeta de red utilizable / quieres instalar sin conexión | Versión sin conexión (PKG) | 12–19 GB; el USB debe ser de 16 GB como mínimo, para Tahoe se recomiendan 32 GB |
| Quieres restaurar el disco completo (incluido el sistema ya instalado) | Versión de restauración (R-Drive) | Volúmenes de 8–14 GB; requiere tener R-Drive Image instalado |
| Crear una máquina virtual (VMware/PD) | Convertir la versión sin conexión a DMG/ISO | Los scripts de conversión solo se ejecutan en macOS/Linux, consulta [Conversión de formato](/es/guide/convert) |

## Cobertura de versiones

- **10.7 – 10.12**: dmg oficiales de Apple (`InstallMacOSX.dmg` / `InstallOS.dmg`); 10.9 Mavericks ya fue retirado por Apple
- **10.13 – 10.15**: Apple no ofrece enlaces directos públicos; solo está disponible la versión de restauración
- **11 – 26**: `InstallAssistant.pkg` oficial de Apple, y también la versión de restauración

::: warning Vigencia de los enlaces directos
Los enlaces directos de `swcdn.apple.com` de Apple retiran los paquetes antiguos a medida que se publican nuevas versiones. Los enlaces caducados del índice devuelven 403; si te ocurre, cambia a otro build de la misma versión o actualiza el índice en [QuickEFI](https://github.com/QuickEFI/QuickEFI).
:::
