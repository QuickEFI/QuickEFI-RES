# Versión de restauración (R-Drive)

La versión de restauración es una **imagen de disco de R-Drive Image** (`.rdr`) que ofrecen sitios de intercambio de terceros, empaquetada en volúmenes RAR. Sobrescribe todo el disco de destino, así que es una «restauración» y no una «instalación».

## Descarga

Busca la versión correspondiente en [Descargas](/es/downloads) y descarga los volúmenes uno a uno (`part1.rar`, `part2.rar`…). Todos los volúmenes deben estar en el mismo directorio.

## Extracción

En Windows, extrae el primer volumen con 7-Zip o WinRAR para recuperar la imagen completa:

```bat
"C:\Program Files\7-Zip\7z.exe" x "macOS Tahoe 26.4 恢复版.part1.rar" -oD:\macos-rdr
```

## Escritura

1. Instala R-Drive Image (QuickEFI usa su herramienta de línea de comandos `r-driveimagecl.exe`).
2. En QuickEFI haz clic en «Versión de restauración (N volúmenes)»: el programa descarga todos los volúmenes, extrae el `.rdr` y pasa automáticamente a la página «Grabación de imágenes».
3. Elige el USB, confirma el número de partición de origen (normalmente `1:1`; puedes comprobarlo abriendo la imagen con R-Drive Image) y haz clic en «Iniciar escritura».
4. Si no tienes R-Drive instalado, también puedes ejecutarlo manualmente:

```bat
"C:\Program Files\R-Drive Image\r-driveimagecl.exe" /a /o restore -s=1:1 -d=2 -a="D:\macos-rdr\xxx.rdr"
```

`-d` es el número del disco físico de destino (consúltalo con `diskpart` → `list disk`); **si eliges mal, borrarás todo el disco**.

::: danger Atención
- La versión de restauración sobrescribe todas las particiones del disco de destino, así que haz antes una copia de seguridad de tus datos.
- La variante `parche AVX2` sustituye el kernel dentro de la imagen de recuperación y solo es necesaria en CPU antiguas (sin AVX2).
- Tras extraer los volúmenes, el `.rdr` suele superar los 10 GB, así que reserva al menos 20 GB de disco.
:::
