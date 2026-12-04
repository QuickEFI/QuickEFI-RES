# Versión sin conexión (PKG + UnPlugged)

La versión sin conexión copia el `InstallAssistant.pkg` oficial de Apple tal cual en la partición de datos del USB, **sin hacer ninguna conversión de formato**. Después de arrancar en Recovery, el script UnPlugged lo descomprime e instala en el momento, sin necesidad de red en todo el proceso.

## Cómo funciona

- `InstallAssistant.pkg` no puede arrancar por sí mismo; es solo un paquete de instalación.
- El USB se divide en dos particiones: FAT32 para el arranque de OpenCore y el entorno de recuperación, ExFAT para el PKG y el script.
- Dentro de Recovery ejecuta [UnPlugged](https://github.com/corpnewt/UnPlugged), que con `pkgutil --expand-full` extrae `Install macOS.app` y luego inicia el instalador oficial.

## Estructura del medio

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

## Capacidad y reglas de emparejamiento

| Versión | USB | Recovery de arranque |
| --- | --- | --- |
| 10.13 – 13 | 16 GB | Recovery de la misma versión |
| 14 Sonoma / 15 Sequoia / 26 Tahoe | 32 GB | el `BaseSystem.dmg` **de Monterey** |

- El Recovery y el PKG deben ser de la **misma versión mayor** (basta con que coincida la versión mayor; las versiones de parche pueden ser distintas).
- Los Recovery nuevos de 14 en adelante no montan FAT32/ExFAT, así que en `com.apple.recovery.boot` debe ir la imagen de recuperación de Monterey, mientras que el PKG es el de la versión que quieres instalar.
- El tamaño de clúster de ExFAT debe ser ≤ 1024 KB; de lo contrario, el montaje en Recovery falla.

## Con QuickEFI

1. Gestión de imágenes → Descarga de imágenes → despliega la versión principal → «Instalador sin conexión (PKG)» y espera a que termine la descarga.
2. La página pasa automáticamente a «Grabación de imágenes»; en «Disco de instalación sin conexión (PKG escrito tal cual)» elige el USB y el directorio `EFI` de OpenCore que ya tengas, y haz clic en «Crear disco de instalación de dos particiones». Usa el EFI que QuickEFI generó según la configuración de este equipo.
3. El programa hace, en orden: reconstruir la GPT de dos particiones → escribir el `EFI` en la partición FAT32 → descargar y escribir `com.apple.recovery.boot` → copiar el PKG a la partición ExFAT. A partir de 14 Sonoma cambiará automáticamente al Recovery de Monterey.
4. Descarga `UnPlugged.command` desde [UnPlugged](https://github.com/corpnewt/UnPlugged) y cópialo en la raíz de la partición ExFAT (el programa no descarga este script por red).
5. Al arrancar elige el USB → OpenCore → macOS Base System → borra el disco de destino con Utilidad de Discos (APFS / GUID) → ejecuta en Terminal:

```bash
cd /Volumes/UNPLUGGED
bash UnPlugged.command
```

6. Elige `Fully expand InstallAssistant.pkg`, luego el volumen de destino, confirma con `y` y espera a que arranque el instalador.

## Manual (Windows)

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

Luego:

1. Copia `EFI` y `com.apple.recovery.boot` (con `BaseSystem.dmg` / `.chunklist`) en `E:\`.
2. Copia `InstallAssistant.pkg` y `UnPlugged.command` en `F:\`.
3. Expulsa el USB de forma segura (asegúrate de que la caché se haya escrito por completo).

::: warning Errores habituales
- Olvidar `BaseSystem.chunklist` → la entrada de arranque no aparece.
- Usar el tamaño de clúster predeterminado de 4096 KB en ExFAT → la partición de datos no se ve en Recovery.
- Usar el Recovery de la misma versión en 14+ → al entrar en Recovery no se monta la partición de datos y no ves `UNPLUGGED` en `/Volumes`.
:::
