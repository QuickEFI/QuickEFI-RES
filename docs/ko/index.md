---
layout: home

hero:
  name: QuickEFI 리소스 사이트
  text: macOS 설치 이미지와 디스크 작성 리소스
  tagline: 온라인 복구, 오프라인 PKG, R-Drive 복구판까지 모두 직링크로 제공하며, OpenCore 디스크 작성과 형식 변환 스크립트도 함께 제공합니다
  actions:
    - theme: brand
      text: 전체 리소스 둘러보기
      link: /ko/downloads
    - theme: alt
      text: 오프라인 설치 디스크 만드는 방법
      link: /ko/guide/offline

features:
  - title: 세 가지 이미지
    details: 온라인판은 macrecovery로 네트워크 복구를 수행합니다. 오프라인판은 Apple 공식 InstallAssistant.pkg입니다. 복구판은 R-Drive의 .rdr 분할 볼륨이며 Lion부터 Tahoe까지 지원합니다.
  - title: 사전 제작 테마
    details: ModernView, 스카디의 밤하늘, AsusROG가 OC 테마 팩으로 정리되어 있어 QuickEFI 테마 마켓에서 바로 설치할 수 있습니다.
  - title: Windows에서도 사용 가능
    details: 오프라인판은 형식을 변환하지 않고 PKG를 USB 데이터 파티션에 그대로 넣은 뒤, Recovery로 부팅해 UnPlugged가 현장에서 압축을 풀고 설치합니다.
  - title: 색인만 운영
    details: 모든 파일은 Apple CDN 또는 공유 사이트에서 제공됩니다. 본 사이트는 이미지 본체를 보관하지 않고 직링크, 검증 정보, 사용 설명만 유지합니다.
  - title: 데이터 동일 소스
    details: QuickEFI 클라이언트와 본 사이트는 동일한 releases.json을 사용하므로, 색인을 한 번 갱신하면 양쪽에 동시에 적용됩니다.
---

## 선택 방법

| 요구 사항 | 선택 | 설명 |
| --- | --- | --- |
| 사용 가능한 네트워크 카드가 있는 컴퓨터 | 온라인판(REC) | 약 700MB, 설치할 때 나머지 내용을 네트워크로 다운로드 |
| 네트워크 카드가 없거나 오프라인 설치를 원함 | 오프라인판(PKG) | 12~19GB, USB는 16GB 이상 필요, Tahoe는 32GB 권장 |
| 전체 디스크 복원(설치된 시스템 포함) | 복구판(R-Drive) | 8~14GB 분할 볼륨, R-Drive Image 설치 필요 |
| 가상 머신 제작(VMware/PD) | 오프라인판을 DMG/ISO로 변환 | 변환 스크립트는 macOS/Linux에서만 실행되며, [형식 변환](/ko/guide/convert)을 참고하십시오 |

## 버전 지원 범위

- **10.7 ~ 10.12**: Apple 공식 dmg(`InstallMacOSX.dmg` / `InstallOS.dmg`), 10.9 Mavericks는 공식 배포가 종료되었습니다
- **10.13 ~ 10.15**: Apple이 공개 직링크를 제공하지 않아 복구판만 사용할 수 있습니다
- **11 ~ 26**: Apple 공식 `InstallAssistant.pkg`, 복구판도 함께 제공됩니다

::: warning 직링크 유효 기간
Apple의 `swcdn.apple.com` 직링크는 새 버전이 출시되면 이전 패키지가 내려갑니다. 색인에 있는 만료된 링크는 403을 반환하므로, 이 경우 같은 버전의 다른 build로 바꾸거나 [QuickEFI](https://github.com/QuickEFI/QuickEFI)에서 색인을 새로 고치십시오.
:::
