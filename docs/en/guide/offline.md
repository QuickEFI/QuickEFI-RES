# Offline Version (PKG + UnPlugged)

The offline version puts Apple's official `InstallAssistant.pkg` on the USB drive's data partition exactly as it is, **without any format conversion**. After booting into Recovery, the UnPlugged script expands and installs it on the spot, with no network access needed at any point.

## How It Works

- `InstallAssistant.pkg` cannot boot by itself; it is only an installer package.
- The USB drive is split into two partitions: FAT32 holds the OpenCore boot files and recovery environment, ExFAT holds the PKG and the script.
- Inside Recovery, run [UnPlugged](https://github.com/corpnewt/UnPlugged) and execute `pkgutil --expand-full` to extract `Install macOS.app`, then launch the official installer.

## Media Layout

```
USB drive
├─ Partition 1: FAT32, about 2GB (volume label OPENCORE)
│  ├─ EFI/
│  └─ com.apple.recovery.boot/
│     ├─ BaseSystem.dmg
│     └─ BaseSystem.chunklist
└─ Partition 2: ExFAT, remaining space (volume label UNPLUGGED)
   ├─ InstallAssistant.pkg
   └─ UnPlugged.command
```

## Capacity and Pairing Rules

| Version | USB drive | Boot Recovery |
| --- | --- | --- |
| 10.13 ~ 13 | 16GB | Recovery of the same version |
| 14 Sonoma / 15 Sequoia / 26 Tahoe | 32GB | **Monterey's** `BaseSystem.dmg` |

- Recovery and the PKG must be the **same major version** (matching major versions is enough; patch versions may differ).
- Newer Recovery images from 14 onward cannot mount FAT32/ExFAT, so `com.apple.recovery.boot` must contain Monterey's recovery image, while the PKG should be the version you want to install.
- The ExFAT cluster size must be ≤ 1024KB, otherwise mounting fails in Recovery.

## Using QuickEFI

1. Image Management → Image Download → expand the major version → "Offline Installer (PKG)", and wait for the download to finish.
2. The page switches to "Image Burning" automatically. In "Offline Installer Drive (PKG written as-is)", select the USB drive and the existing OpenCore `EFI` directory, then click "Create Two-Partition Installer Drive". Use the EFI directory that QuickEFI generated for this machine's configuration.
3. The program then does the following in order: rebuild the GPT with two partitions → write `EFI` to the FAT32 partition → download and write `com.apple.recovery.boot` → copy the PKG to the ExFAT partition. For 14 Sonoma and later it switches to Monterey's Recovery automatically.
4. Download `UnPlugged.command` from [UnPlugged](https://github.com/corpnewt/UnPlugged) and copy it to the root of the ExFAT partition (the program does not fetch this script over the network).
5. Boot and select the USB drive → OpenCore → macOS Base System → erase the target disk with Disk Utility (APFS / GUID) → run in Terminal:

```bash
cd /Volumes/UNPLUGGED
bash UnPlugged.command
```

6. Select `Fully expand InstallAssistant.pkg`, then choose the target volume, confirm with `y`, and wait for the installer to start.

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

Then:

1. Copy `EFI` and `com.apple.recovery.boot` (including `BaseSystem.dmg` / `.chunklist`) to `E:\`.
2. Copy `InstallAssistant.pkg` and `UnPlugged.command` to `F:\`.
3. Eject the USB drive safely (make sure the cache has been flushed).

::: warning Common Pitfalls
- Forgot to include `BaseSystem.chunklist` → the boot entry does not appear.
- ExFAT was formatted with the default 4096KB cluster size → the data partition is not visible in Recovery.
- Used a same-version Recovery on 14+ → after booting into Recovery the data partition cannot be mounted, and `UNPLUGGED` does not appear under `/Volumes`.
:::
