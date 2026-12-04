# 온라인판(REC)

온라인판은 복구 환경만 USB에 기록하고, 설치할 때 네트워크로 macOS 본체를 다운로드하므로 USB 사용량이 적습니다(약 700MB~1GB).

## 미디어 구조

```
U 盘（FAT32，单分区即可）
├─ EFI/                      OpenCore 引导
└─ com.apple.recovery.boot/
   ├─ BaseSystem.dmg
   └─ BaseSystem.chunklist
```

## QuickEFI 사용

1. 이미지 관리 → 이미지 다운로드 → 해당 메이저 버전 펼치기 → 「온라인 복구(REC)」 클릭.
2. 프로그램이 OpenCore에 포함된 `macrecovery.py`를 호출해 `BaseSystem.dmg` / `.chunklist`를 다운로드하고, 완료되면 자동으로 「이미지 굽기」로 전환합니다.
3. 「REC 복구」에서 USB의 ESP 또는 임의의 FAT32 파티션을 선택하고 「REC를 파티션에 기록」(포맷하지 않음)을 클릭합니다.
4. 「부팅 생성」 페이지에서 이 컴퓨터 구성에 맞춰 생성한 EFI를 같은 USB의 ESP에 기록합니다.

## 수동(Windows)

```bat
:: 1. 准备 U 盘（管理员）
diskpart
list disk
select disk 1
clean
convert gpt
create partition primary
format fs=fat32 quick
assign letter=E
exit

:: 2. 下载恢复镜像（需 Python）
python macrecovery.py -b Mac-CFF7D910A743CAAF -m 00000000000000000 -os latest download
```

생성된 `com.apple.recovery.boot` 디렉터리 전체를 `E:\`에 복사한 다음, EFI 디렉터리를 `E:\EFI`에 복사합니다.

## 버전별 board-id

| 버전 | board-id | MLB |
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

::: tip 구버전
10.7~10.12의 복구 서비스는 자주 빈 응답을 반환하며, Apple이 사실상 종료했습니다. 이러한 버전은 오프라인 dmg를 직접 사용하는 것을 권장합니다.
:::
