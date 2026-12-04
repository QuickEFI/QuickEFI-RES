# Restore Version (R-Drive)

The restore version is an **R-Drive Image disk image** (`.rdr`) provided by third-party sharing sites and packaged as RAR split volumes. It overwrites the entire target disk, so it is a "restore" rather than an "install".

## Download

Find the matching version in [Downloads](/en/downloads) and download each split volume one by one (`part1.rar`, `part2.rar`…). All volumes must be placed in the same directory.

## Extract

On Windows, extract the first volume with 7-Zip or WinRAR to recover the complete image:

```bat
"C:\Program Files\7-Zip\7z.exe" x "macOS Tahoe 26.4 恢复版.part1.rar" -oD:\macos-rdr
```

## Write

1. Install R-Drive Image (QuickEFI calls its command-line tool `r-driveimagecl.exe`).
2. In QuickEFI, click "Restore Version (N volumes)": the program downloads all split volumes, extracts the `.rdr`, and switches to the "Image Burning" page automatically.
3. Select the USB drive, confirm the source partition index (commonly `1:1`, which you can check by opening the image in R-Drive Image), and click "Start Writing".
4. If R-Drive is not installed, you can also run it manually:

```bat
"C:\Program Files\R-Drive Image\r-driveimagecl.exe" /a /o restore -s=1:1 -d=2 -a="D:\macos-rdr\xxx.rdr"
```

`-d` is the target physical disk number (check it with `diskpart` → `list disk`); **picking the wrong one wipes the entire disk**.

::: danger Caution
- The restore version overwrites every partition on the target disk, so back up your data first.
- The `AVX2 patch` variant replaces the kernel inside the recovery image and is only needed for old CPUs (without AVX2).
- After extracting the split volumes, the `.rdr` is usually over 10GB, so reserve at least 20GB of disk space.
:::
