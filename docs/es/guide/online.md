# Versión en línea (REC)

La versión en línea solo escribe el entorno de recuperación en el USB; el cuerpo de macOS se descarga por red durante la instalación, así que el espacio ocupado en el USB es pequeño (unos 700 MB–1 GB).

## Estructura del medio

```
U 盘（FAT32，单分区即可）
├─ EFI/                      OpenCore 引导
└─ com.apple.recovery.boot/
   ├─ BaseSystem.dmg
   └─ BaseSystem.chunklist
```

## Con QuickEFI

1. Gestión de imágenes → Descarga de imágenes → despliega la versión principal correspondiente → haz clic en «Recuperación en línea (REC)».
2. El programa llama a `macrecovery.py`, incluido con OpenCore, para descargar `BaseSystem.dmg` / `.chunklist` y, al terminar, pasa automáticamente a «Grabación de imágenes».
3. En «Recuperación REC» elige el ESP del USB o cualquier partición FAT32 y haz clic en «Escribir REC en la partición» (sin formatear).
4. En la página «Generación de arranque» escribe el EFI generado según la configuración de este equipo en el ESP de la misma unidad USB.

## Manual (Windows)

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

Copia todo el directorio `com.apple.recovery.boot` generado en `E:\` y luego copia el directorio EFI en `E:\EFI`.

## board-id por versión

| Versión | board-id | MLB |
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

::: tip Versiones antiguas
El servicio de recuperación de 10.7–10.12 suele devolver resultados vacíos, ya que Apple prácticamente lo ha cerrado; para estas versiones se recomienda usar directamente el dmg sin conexión.
:::
