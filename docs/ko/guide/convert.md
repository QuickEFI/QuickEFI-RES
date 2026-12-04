# 형식 변환(DMG / ISO / CDR)

::: tip 먼저 이 문장부터
**USB 설치 미디어를 만들 때는 변환이 필요하지 않습니다.** 오프라인판은 PKG를 데이터 파티션에 그대로 넣으면 됩니다([오프라인판](/ko/guide/offline) 참고).
PKG를 DMG/ISO로 바꾸는 것은 가상 머신(VMware / Parallels / QEMU)에서만 필요합니다.
:::

## 변환 경로

```
InstallAssistant.pkg
        │  pkgutil --expand-full（macOS）
        │  PKG2DMG（Linux）
        ▼
Install macOS.app  ──hdiutil create──▶  .dmg
        │  dmg2img / hdiutil convert
        ▼
      .iso（本质是 raw 光盘映像）
        │  改后缀
        ▼
      .cdr（与 ISO 完全相同，仅扩展名不同）
```

## macOS(가장 간단)

```bash
# 1. 解包（约需 25GB 空闲）
pkgutil --expand-full InstallAssistant.pkg expanded

# 2. 找到 app
APP=$(find expanded -maxdepth 2 -name "Install macOS*.app" | head -1)

# 3. 生成 DMG
hdiutil create -volname "Install macOS" -srcfolder "$APP" -ov -format UDZO "${APP%.app}.dmg"

# 4. 转 ISO / CDR
hdiutil convert "${APP%.app}.dmg" -format UDTO -o "${APP%.app}.cdr"
mv "${APP%.app}.cdr" "${APP%.app}.iso"   # 需要 ISO 时
```

스크립트를 사용할 수도 있습니다:

```bash
./scripts/pkg2dmg.sh InstallAssistant.pkg out/
./scripts/dmg2iso.sh out/InstallAssistant.dmg out/InstallAssistant.iso
```

## Linux / WSL

Linux에서는 기성 도구를 사용하는 것을 권장하며, HFS+ 이미지를 직접 조합하지 마십시오:

```bash
git clone https://github.com/Cdude1909/PKG2DMG --recursive --remote-submodules
cd PKG2DMG
sudo chmod +x pkg2dmg.sh
sudo ./pkg2dmg.sh          # 需要 Python 3.12+、16GB 空间
```

DMG를 만든 뒤 ISO로 변환합니다:

```bash
sudo apt install dmg2img
dmg2img InstallAssistant.dmg InstallAssistant.iso
cp InstallAssistant.iso InstallAssistant.cdr   # CDR = ISO 改名
```

::: warning 제약
- PKG2DMG는 Linux만 지원하며 Windows에서는 기본적으로 실행할 수 없습니다(QuickEFI도 Windows에서 변환 기능을 제공하지 않습니다).
- 변환 시 최대 디스크 사용량은 약 `PKG + DMG + ISO ≈ 45GB`입니다.
- 변환된 DMG/ISO는 가상 머신용입니다. USB 기록에는 여전히 온라인판 / 오프라인판 방식을 권장합니다.
:::
