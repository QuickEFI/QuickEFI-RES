# USB Writing Guide

QuickEFI splits macOS installation media into three types. Picking the wrong type is the most common cause of failure.

| Type | Media layout | Requirements | Best for |
| --- | --- | --- | --- |
| [Online version (REC)](/en/guide/online) | Single FAT32 partition: `EFI` + `com.apple.recovery.boot` | Network access during installation | Machines with a working network card that want to save USB space |
| [Offline version (PKG)](/en/guide/offline) | Two partitions: FAT32 (boot) + ExFAT (PKG + UnPlugged) | 16GB USB drive (32GB for Tahoe) | No network card, offline installation |
| [Restore version (R-Drive)](/en/guide/recovery) | Writes the `.rdr` to the whole disk | R-Drive Image, 8GB+ split volumes | Full-disk restore, migrating existing data |

::: warning Do not confuse these three concepts
- **A PKG cannot boot on its own**: `InstallAssistant.pkg` is only an installer package; it must be placed on the data partition and expanded by UnPlugged inside Recovery.
- **DMG/ISO are not required for writing a USB drive**: only virtual machines need them, see [Format Conversion](/en/guide/convert).
- **The restore version is not an installation disk**: `.rdr` is an R-Drive disk image that overwrites every partition on the target disk.
:::

## General Prerequisites

- A working OpenCore EFI (QuickEFI can generate one).
- Operating under Windows requires administrator privileges; partitioning/writing will wipe the target disk.
- From Sonoma (14) onward, Recovery cannot mount FAT32/ExFAT by default, so the offline version must be booted with a legacy (Monterey) Recovery.
