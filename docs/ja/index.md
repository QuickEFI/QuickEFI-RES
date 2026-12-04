---
layout: home

hero:
  name: QuickEFI リソースサイト
  text: macOS インストールイメージと書き込み用リソース
  tagline: オンラインリカバリ、オフライン PKG、R-Drive リカバリ版はすべて直リンク。OpenCore の書き込みとフォーマット変換用スクリプトも用意しています
  actions:
    - theme: brand
      text: すべてのリソースを見る
      link: /ja/downloads
    - theme: alt
      text: オフラインインストールディスクの作り方
      link: /ja/guide/offline

features:
  - title: 3 種類のイメージ
    details: オンライン版は macrecovery でネットワークから復元します。オフライン版は Apple 公式の InstallAssistant.pkg。リカバリ版は R-Drive の .rdr 分割ファイルで、Lion から Tahoe まで対応しています。
  - title: プリセットテーマ
    details: ModernView、Skadi の夜空、ASUS ROG は OC テーマパッケージとして整理済みで、QuickEFI のテーママーケットからそのままインストールできます。
  - title: Windows でも使えます
    details: オフライン版はフォーマット変換をせず、PKG をそのまま USB メモリのデータパーティションに置きます。Recovery に入ったあと、UnPlugged がその場で展開してインストールします。
  - title: インデックスのみ
    details: すべてのファイルは Apple CDN または共有サイト由来です。当サイトはイメージ本体を置かず、直リンク、検証情報、使い方の説明だけを管理しています。
  - title: データは同一ソース
    details: QuickEFI クライアントと当サイトは同じ releases.json を共有しているため、インデックスを 1 回更新すれば両方に同時に反映されます。
---

## 選び方

| 用途 | 選ぶべきもの | 説明 |
| --- | --- | --- |
| 使えるネットワークカードがある | オンライン版（REC） | 約 700MB。インストール時にネットワークから残りの内容をダウンロードします |
| 使えるネットワークカードがない / オフラインで入れたい | オフライン版（PKG） | 12~19GB。USB メモリは 16GB 以上必要で、Tahoe では 32GB を推奨します |
| ディスク全体を復元したい（インストール済みのシステムを含む） | リカバリ版（R-Drive） | 8~14GB の分割ファイル。R-Drive Image が必要です |
| 仮想マシンを作る（VMware/PD） | オフライン版を DMG/ISO に変換 | 変換スクリプトは macOS/Linux でのみ動作します。[フォーマット変換](/ja/guide/convert) を参照してください |

## 対応バージョン

- **10.7 ~ 10.12**：Apple 公式 dmg（`InstallMacOSX.dmg` / `InstallOS.dmg`）。10.9 Mavericks は公式配布が終了しています
- **10.13 ~ 10.15**：Apple は公開直リンクを提供しておらず、リカバリ版のみ利用できます
- **11 ~ 26**：Apple 公式の `InstallAssistant.pkg`。リカバリ版も提供しています

::: warning 直リンクの有効期限
Apple の `swcdn.apple.com` 直リンクは、新しいバージョンの公開に伴って古いパッケージが配布終了になります。インデックス内の無効なリンクは 403 を返すため、その場合は同じバージョンの別の build に切り替えるか、[QuickEFI](https://github.com/QuickEFI/QuickEFI) でインデックスを更新してください。
:::
