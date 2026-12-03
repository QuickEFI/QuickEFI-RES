#!/usr/bin/env bash
# DMG -> ISO / CDR。
# CDR 与 ISO 内容完全相同，只是扩展名不同（部分苹果工具认 .cdr）。
set -euo pipefail

usage() {
  cat <<'EOF'
用法: dmg2iso.sh <input.dmg> <output.iso|output.cdr>

macOS: 使用 hdiutil convert -format UDTO
Linux: 需要 dmg2img（apt install dmg2img / pacman -S dmg2img）
EOF
}

if [[ $# -lt 2 ]]; then
  usage
  exit 1
fi

IN="$1"
OUT="$2"
if [[ ! -f "$IN" ]]; then
  echo "找不到文件: $IN" >&2
  exit 1
fi

TMP_OUT="${OUT%.*}.iso"

if [[ "$(uname -s)" == "Darwin" ]]; then
  echo "==> hdiutil convert $IN"
  hdiutil convert "$IN" -format UDTO -o "${TMP_OUT%.*}"
  mv "${TMP_OUT%.*}.cdr" "$TMP_OUT"
else
  if ! command -v dmg2img >/dev/null 2>&1; then
    echo "缺少 dmg2img，先安装：sudo apt install dmg2img" >&2
    exit 2
  fi
  echo "==> dmg2img $IN"
  dmg2img "$IN" "$TMP_OUT"
fi

if [[ "$OUT" != "$TMP_OUT" ]]; then
  cp "$TMP_OUT" "$OUT"
fi

echo "完成: $OUT"
