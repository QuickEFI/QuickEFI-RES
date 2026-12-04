# 디스크 작성 가이드

QuickEFI는 macOS 설치 미디어를 세 가지로 분류합니다. 유형을 잘못 선택하는 것이 가장 흔한 실패 원인입니다.

| 유형 | 미디어 구조 | 필요 사항 | 적합한 경우 |
| --- | --- | --- | --- |
| [온라인판(REC)](/ko/guide/online) | 단일 FAT32 파티션: `EFI` + `com.apple.recovery.boot` | 설치할 때 네트워크 연결 가능 | 네트워크 카드가 있고 USB 공간을 아끼고 싶은 경우 |
| [오프라인판(PKG)](/ko/guide/offline) | 이중 파티션: FAT32(부팅) + ExFAT(PKG + UnPlugged) | 16GB USB(Tahoe는 32GB) | 네트워크 카드가 없고 오프라인 설치가 필요한 경우 |
| [복구판(R-Drive)](/ko/guide/recovery) | 전체 디스크에 `.rdr` 기록 | R-Drive Image, 8GB+ 분할 볼륨 | 전체 디스크 복원, 데이터 마이그레이션 포함 |

::: warning 세 가지 개념을 혼동하지 마십시오
- **PKG는 직접 부팅할 수 없습니다**: `InstallAssistant.pkg`는 설치 패키지일 뿐이며, 반드시 데이터 파티션에 넣고 Recovery 안의 UnPlugged로 압축을 풀어야 합니다.
- **DMG/ISO는 디스크 작성에 필수가 아닙니다**: 가상 머신에만 필요하며, [형식 변환](/ko/guide/convert)을 참고하십시오.
- **복구판은 설치 디스크가 아닙니다**: `.rdr`은 R-Drive의 디스크 이미지이며 대상 디스크의 모든 파티션을 덮어씁니다.
:::

## 공통 전제 조건

- 사용 가능한 OpenCore EFI(QuickEFI로 생성 가능).
- Windows에서 작업하려면 관리자 권한이 필요하며, 파티션/디스크 작성 시 대상 디스크가 지워집니다.
- Sonoma(14) 이후 버전은 Recovery가 기본적으로 FAT32/ExFAT를 마운트하지 못하므로, 오프라인판은 이전 버전(Monterey) Recovery로 부팅해야 합니다.
