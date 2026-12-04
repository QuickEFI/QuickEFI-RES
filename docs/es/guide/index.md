# Guía de grabación en USB

QuickEFI divide los medios de instalación de macOS en tres tipos; elegir mal el tipo es la causa más común de fallos.

| Tipo | Estructura del medio | Requisitos | Adecuado para |
| --- | --- | --- | --- |
| [Versión en línea (REC)](/es/guide/online) | Una sola partición FAT32: `EFI` + `com.apple.recovery.boot` | Conexión a red durante la instalación | Equipos con tarjeta de red y para ahorrar espacio en el USB |
| [Versión sin conexión (PKG)](/es/guide/offline) | Dos particiones: FAT32 (arranque) + ExFAT (PKG + UnPlugged) | USB de 16 GB (32 GB para Tahoe) | Sin tarjeta de red, instalación sin conexión |
| [Versión de restauración (R-Drive)](/es/guide/recovery) | Escritura de `.rdr` en todo el disco | R-Drive Image, volúmenes de 8 GB o más | Restauración completa del disco, con migración de datos |

::: warning No confundas estos tres conceptos
- **El PKG no puede arrancar directamente**: `InstallAssistant.pkg` es solo un paquete de instalación; debe copiarse en la partición de datos y UnPlugged lo descomprime desde Recovery.
- **DMG/ISO no son necesarios para grabar**: solo hacen falta para máquinas virtuales, consulta [Conversión de formato](/es/guide/convert).
- **La versión de restauración no es un disco de instalación**: `.rdr` es una imagen de disco de R-Drive que sobrescribe todas las particiones del disco de destino.
:::

## Requisitos generales

- Un EFI de OpenCore funcional (puedes generarlo con QuickEFI).
- En Windows necesitas permisos de administrador; particionar o grabar borra el disco de destino.
- A partir de Sonoma (14), Recovery no monta FAT32/ExFAT de forma predeterminada, así que la versión sin conexión debe arrancarse con un Recovery antiguo (Monterey).
