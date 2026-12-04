---
layout: home

hero:
  name: QuickEFI Resources
  text: macOS Install Images and USB Writing Resources
  tagline: Online recovery, offline PKG, and R-Drive restore images, all direct links; paired with OpenCore USB writing and format conversion scripts
  actions:
    - theme: brand
      text: Browse All Resources
      link: /en/downloads
    - theme: alt
      text: How to Build an Offline Installer Drive
      link: /en/guide/offline

features:
  - title: Three Kinds of Images
    details: The online version restores over the network with macrecovery; the offline version is Apple's official InstallAssistant.pkg; the restore version is R-Drive's .rdr split volumes, covering everything from Lion to Tahoe.
  - title: Ready-Made Themes
    details: ModernView, Skadi's Night Sky, and AsusROG are packaged as OC theme bundles and can be installed directly from the QuickEFI theme marketplace.
  - title: Works on Windows Too
    details: The offline version skips format conversion entirely—just put the PKG on the USB drive's data partition, then boot into Recovery and let UnPlugged expand and install it on the spot.
  - title: Index Only
    details: Every file comes from Apple's CDN or sharing sites. This site does not host the images themselves; it only maintains direct links, checksum information, and usage notes.
  - title: Data from a Single Source
    details: The QuickEFI client and this site share the same releases.json, so updating the index once takes effect on both sides at the same time.
---

## How to Choose

| Need | Which to pick | Notes |
| --- | --- | --- |
| The machine has a working network card | Online version (REC) | Around 700MB; the rest is downloaded over the network during installation |
| No working network card / want an offline install | Offline version (PKG) | 12–19GB; a 16GB USB drive is the minimum, 32GB is recommended for Tahoe |
| Want a full-disk restore (including an already installed system) | Restore version (R-Drive) | 8–14GB split volumes; requires R-Drive Image to be installed |
| Building a virtual machine (VMware/PD) | Convert the offline version to DMG/ISO | The conversion scripts only run on macOS/Linux, see [Format Conversion](/en/guide/convert) |

## Version Coverage

- **10.7 – 10.12**: Apple's official dmg (`InstallMacOSX.dmg` / `InstallOS.dmg`); 10.9 Mavericks has been delisted by Apple
- **10.13 – 10.15**: Apple provides no public direct links; only the restore version is available
- **11 – 26**: Apple's official `InstallAssistant.pkg`, with the restore version also available

::: warning Direct Link Lifetime
Apple's `swcdn.apple.com` direct links retire older packages as new versions are released. Dead links in the index return 403; when that happens, switch to another build of the same version, or refresh the index in [QuickEFI](https://github.com/QuickEFI/QuickEFI).
:::
