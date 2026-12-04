# 복구판(R-Drive)

복구판은 서드파티 공유 사이트에서 제공하는 **R-Drive Image 디스크 이미지**(`.rdr`)이며, RAR 분할 볼륨으로 패키징되어 있습니다. 대상 디스크 전체를 덮어쓰는 방식이므로 「설치」가 아니라 「복원」에 해당합니다.

## 다운로드

[리소스 다운로드](/ko/downloads)에서 해당 버전을 찾아 분할 볼륨(`part1.rar`, `part2.rar`…)을 하나씩 다운로드합니다. 분할 볼륨은 반드시 같은 디렉터리에 있어야 합니다.

## 압축 해제

Windows에서는 7-Zip 또는 WinRAR로 첫 번째 분할 볼륨의 압축을 풀면 전체 이미지가 복원됩니다.

```bat
"C:\Program Files\7-Zip\7z.exe" x "macOS Tahoe 26.4 恢复版.part1.rar" -oD:\macos-rdr
```

## 기록

1. R-Drive Image를 설치합니다(QuickEFI가 호출하는 것은 명령줄 도구 `r-driveimagecl.exe`입니다).
2. QuickEFI에서 「복구판(N개 볼륨)」을 클릭하면, 프로그램이 모든 분할 볼륨을 다운로드하고 `.rdr`의 압축을 푼 뒤 자동으로 「이미지 굽기」 페이지로 전환합니다.
3. USB를 선택하고 원본 파티션 번호를 확인한 뒤(일반적으로 `1:1`, R-Drive Image로 이미지를 열어 확인 가능) 「기록 시작」을 클릭합니다.
4. R-Drive가 설치되어 있지 않아도 수동으로 실행할 수 있습니다:

```bat
"C:\Program Files\R-Drive Image\r-driveimagecl.exe" /a /o restore -s=1:1 -d=2 -a="D:\macos-rdr\xxx.rdr"
```

`-d`는 대상 물리 디스크 번호입니다(`diskpart` → `list disk`로 확인). **잘못 선택하면 디스크 전체가 지워집니다**.

::: danger 주의
- 복구판은 대상 디스크의 모든 파티션을 덮어쓰므로 먼저 데이터를 백업하십시오.
- `AVX2 패치` 변형은 복구 이미지에서 커널을 교체한 것으로, 구형 CPU(AVX2 미지원)에만 필요합니다.
- 분할 볼륨의 압축을 풀면 `.rdr`이 보통 10GB 이상이므로 디스크에 최소 20GB를 확보하십시오.
:::
