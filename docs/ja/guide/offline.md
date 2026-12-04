# オフライン版（PKG + UnPlugged）

オフライン版は Apple 公式の `InstallAssistant.pkg` をそのまま USB メモリのデータパーティションに置き、**フォーマット変換は一切行いません**。Recovery に起動したあと、UnPlugged スクリプトでその場で展開してインストールするため、ネットワークは必要ありません。

## 仕組み

- `InstallAssistant.pkg` 自体は起動できず、インストーラパッケージにすぎません。
- USB メモリを 2 つのパーティションに分けます。FAT32 に OpenCore のブート環境とリカバリ環境、ExFAT に PKG とスクリプトを置きます。
- Recovery 内で [UnPlugged](https://github.com/corpnewt/UnPlugged) を実行し、`pkgutil --expand-full` で `Install macOS.app` を展開してから、公式インストーラを起動します。

## メディア構成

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

## 容量と組み合わせのルール

| バージョン | USB メモリ | 起動用 Recovery |
| --- | --- | --- |
| 10.13 ~ 13 | 16GB | 同じバージョンの Recovery |
| 14 Sonoma / 15 Sequoia / 26 Tahoe | 32GB | **Monterey の** `BaseSystem.dmg` |

- Recovery と PKG は**同じメジャーバージョン**である必要があります（メジャーバージョンが一致していればよく、マイナーバージョンは異なってもかまいません）。
- 14 以降の新しい Recovery は FAT32/ExFAT をマウントできないため、`com.apple.recovery.boot` には Monterey のリカバリイメージを入れ、PKG はインストールするバージョンのものを使用します。
- ExFAT のクラスタサイズは 1024KB 以下である必要があります。そうでないと Recovery でのマウントに失敗します。

## QuickEFI を使う

1. イメージ管理 → イメージダウンロード → メジャーバージョンを展開 → 「オフラインインストーラ（PKG）」を選び、ダウンロードが完了するまで待ちます。
2. ページが自動で「イメージ書き込み」に切り替わるので、「オフラインインストールディスク（PKG をそのまま書き込み）」で USB メモリと既存の OpenCore `EFI` ディレクトリを選択し、「2 パーティションのインストールディスクを作成」をクリックします。EFI ディレクトリには、QuickEFI で本機の構成に合わせて生成したものを使用します。
3. プログラムは順に、GPT の 2 パーティションを再作成 → FAT32 に `EFI` を書き込み → `com.apple.recovery.boot` をダウンロードして書き込み → PKG を ExFAT パーティションへコピー、という処理を行います。14 Sonoma 以降では自動的に Monterey の Recovery が使われます。
4. [UnPlugged](https://github.com/corpnewt/UnPlugged) から `UnPlugged.command` をダウンロードし、ExFAT パーティションのルートにコピーします（このスクリプトをプログラムがネットワークから取得することはありません）。
5. 起動時に USB メモリを選択 → OpenCore → macOS Base System → ディスクユーティリティで対象ディスクを消去（APFS / GUID）→ ターミナルで実行：

```bash
cd /Volumes/UNPLUGGED
bash UnPlugged.command
```

6. `Fully expand InstallAssistant.pkg` を選択し、次に対象ボリュームを選んで `y` で確認し、インストーラが起動するまで待ちます。

## 手動（Windows）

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

そのあと：

1. `EFI` と `com.apple.recovery.boot`（`BaseSystem.dmg` / `.chunklist` を含む）を `E:\` にコピーします。
2. `InstallAssistant.pkg` と `UnPlugged.command` を `F:\` にコピーします。
3. USB メモリを安全に取り出します（キャッシュの書き込みが完了していることを確認してください）。

::: warning よくある落とし穴
- `BaseSystem.chunklist` を入れ忘れる → ブート項目が表示されません。
- ExFAT で既定の 4096KB クラスタを使う → Recovery からデータパーティションが見えません。
- 14 以降で同じバージョンの Recovery を使う → Recovery に入ってもデータパーティションをマウントできず、`/Volumes` に `UNPLUGGED` が表示されません。
:::
