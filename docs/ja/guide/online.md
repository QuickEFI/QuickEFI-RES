# オンライン版（REC）

オンライン版はリカバリ環境だけを USB メモリに書き込み、インストール時に macOS 本体をネットワークからダウンロードするため、USB メモリの使用量は小さくて済みます（約 700MB~1GB）。

## メディア構成

```
U 盘（FAT32，单分区即可）
├─ EFI/                      OpenCore 引导
└─ com.apple.recovery.boot/
   ├─ BaseSystem.dmg
   └─ BaseSystem.chunklist
```

## QuickEFI を使う

1. イメージ管理 → イメージダウンロード → 該当するメジャーバージョンを展開 → 「オンラインリカバリ（REC）」をクリックします。
2. プログラムが OpenCore 同梱の `macrecovery.py` を呼び出して `BaseSystem.dmg` / `.chunklist` をダウンロードし、完了すると自動で「イメージ書き込み」に切り替わります。
3. 「REC リカバリ」で USB メモリの ESP または任意の FAT32 パーティションを選択し、「REC をパーティションに書き込む」（フォーマットなし）をクリックします。
4. 「ブート生成」ページで、本機の構成に合わせて生成した EFI を同じ USB メモリの ESP に書き込みます。

## 手動（Windows）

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

生成された `com.apple.recovery.boot` ディレクトリをまるごと `E:\` にコピーし、続いて EFI ディレクトリを `E:\EFI` にコピーします。

## バージョン別 board-id

| バージョン | board-id | MLB |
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

::: tip 旧バージョン
10.7~10.12 のリカバリサービスは空の応答を返すことが多く、Apple 側ではほぼ停止しています。これらのバージョンはオフライン dmg を直接使うことをおすすめします。
:::
