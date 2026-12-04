# Online Version (REC)

The online version writes only the recovery environment to the USB drive; the macOS system itself is downloaded over the network during installation, so USB usage stays small (about 700MB–1GB).

## Media Layout

```
USB drive (FAT32, a single partition is enough)
├─ EFI/                      OpenCore boot files
└─ com.apple.recovery.boot/
   ├─ BaseSystem.dmg
   └─ BaseSystem.chunklist
```

## Using QuickEFI

1. Image Management → Image Download → expand the corresponding major version → click "Online Recovery (REC)".
2. The program calls the `macrecovery.py` bundled with OpenCore to download `BaseSystem.dmg` / `.chunklist`, then switches to "Image Burning" automatically when done.
3. In "REC Recovery", select the USB drive's ESP or any FAT32 partition, and click "Write REC to Partition" (without formatting).
4. On the "Boot Generation" page, write the EFI generated for this machine's configuration to the ESP of the same USB drive.

## Manual (Windows)

```bat
:: 1. Prepare the USB drive (administrator)
diskpart
list disk
select disk 1
clean
convert gpt
create partition primary
format fs=fat32 quick
assign letter=E
exit

:: 2. Download the recovery image (requires Python)
python macrecovery.py -b Mac-CFF7D910A743CAAF -m 00000000000000000 -os latest download
```

Copy the entire generated `com.apple.recovery.boot` directory to `E:\`, then copy the EFI directory to `E:\EFI`.

## board-id by Version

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

::: tip Older versions
The recovery service for 10.7–10.12 often returns empty results, as Apple has largely shut it down; for these versions, use the offline dmg directly.
:::
