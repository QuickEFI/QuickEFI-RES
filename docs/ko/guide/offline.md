# 오프라인판(PKG + UnPlugged)

오프라인판은 Apple 공식 `InstallAssistant.pkg`를 형식 변환 없이 그대로 USB 데이터 파티션에 넣습니다. Recovery로 부팅한 뒤 UnPlugged 스크립트로 현장에서 압축을 풀어 설치하며, 전 과정에서 네트워크가 필요하지 않습니다.

## 원리

- `InstallAssistant.pkg` 자체는 부팅할 수 없으며 설치 패키지일 뿐입니다.
- USB를 두 개의 파티션으로 나눕니다. FAT32에는 OpenCore 부팅과 복구 환경을, ExFAT에는 PKG와 스크립트를 넣습니다.
- Recovery에서 [UnPlugged](https://github.com/corpnewt/UnPlugged)를 실행하고 `pkgutil --expand-full`로 `Install macOS.app`의 압축을 푼 다음, 공식 설치 프로그램을 시작합니다.

## 미디어 구조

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

## 용량과 페어링 규칙

| 버전 | USB | 부팅 Recovery |
| --- | --- | --- |
| 10.13 ~ 13 | 16GB | 동일 버전 Recovery |
| 14 Sonoma / 15 Sequoia / 26 Tahoe | 32GB | **Monterey의** `BaseSystem.dmg` |

- Recovery와 PKG는 **동일한 메이저 버전**이어야 합니다(메이저 버전만 같으면 되고 패치 버전은 달라도 됩니다).
- 14 이후의 새 Recovery는 FAT32/ExFAT를 마운트하지 못하므로, `com.apple.recovery.boot`에는 Monterey 복구 이미지를 넣고 PKG는 설치하려는 버전을 사용합니다.
- ExFAT 클러스터 크기는 1024KB 이하여야 하며, 그렇지 않으면 Recovery 마운트에 실패합니다.

## QuickEFI 사용

1. 이미지 관리 → 이미지 다운로드 → 메이저 버전 펼치기 → 「오프라인 설치 패키지(PKG)」를 선택하고 다운로드가 끝날 때까지 기다립니다.
2. 페이지가 자동으로 「이미지 굽기」로 전환되면, 「오프라인 설치 디스크(PKG 원본 그대로 기록)」에서 USB와 기존 OpenCore `EFI` 디렉터리를 선택하고 「이중 파티션 설치 디스크 만들기」를 클릭합니다. EFI 디렉터리는 QuickEFI로 이 컴퓨터 구성에 맞춰 생성한 것을 사용합니다.
3. 프로그램이 순서대로 GPT 이중 파티션 재구성 → FAT32의 `EFI` 기록 → `com.apple.recovery.boot` 다운로드 및 기록 → PKG를 ExFAT 파티션에 복사합니다. 14 Sonoma 이후는 자동으로 Monterey Recovery로 전환됩니다.
4. [UnPlugged](https://github.com/corpnewt/UnPlugged)에서 `UnPlugged.command`를 다운로드해 ExFAT 파티션 루트에 복사합니다(프로그램이 이 스크립트를 네트워크로 가져오지 않습니다).
5. 부팅 시 USB 선택 → OpenCore → macOS Base System → 디스크 유틸리티에서 대상 디스크 지우기(APFS / GUID) → 터미널에서 실행:

```bash
cd /Volumes/UNPLUGGED
bash UnPlugged.command
```

6. `Fully expand InstallAssistant.pkg`를 선택하고 대상 볼륨을 고른 뒤 `y`로 확인하고, 설치 프로그램이 시작될 때까지 기다립니다.

## 수동(Windows)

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

그다음:

1. `EFI`와 `com.apple.recovery.boot`(`BaseSystem.dmg` / `.chunklist` 포함)를 `E:\`에 복사합니다.
2. `InstallAssistant.pkg`와 `UnPlugged.command`를 `F:\`에 복사합니다.
3. USB를 안전하게 분리합니다(캐시가 모두 기록되었는지 확인).

::: warning 자주 발생하는 문제
- `BaseSystem.chunklist`를 넣지 않음 → 부팅 항목이 나타나지 않습니다.
- ExFAT에 기본 4096KB 클러스터를 사용 → Recovery에서 데이터 파티션이 보이지 않습니다.
- 14+에서 동일 버전 Recovery를 사용 → Recovery 진입 후 데이터 파티션이 마운트되지 않고, `/Volumes` 아래에 `UNPLUGGED`가 보이지 않습니다.
:::
