#!/usr/bin/env bash
# 把 InstallAssistant.pkg 转成 DMG（macOS 原生）。
# Linux 请使用 PKG2DMG：https://github.com/Cdude1909/PKG2DMG
set -euo pipefail

usage() {
  cat <<'EOF'
用法: pkg2dmg.sh <InstallAssistant.pkg> [输出目录]

要求:
  macOS 12+，空闲磁盘 >= 30GB
  Linux 请改用 PKG2DMG（本脚本只走 macOS 原生工具链）
EOF
}

if [[ $# -lt 1 ]]; then
  usage
  exit 1
fi

PKG="$1"
OUT_DIR="${2:-.}"
if [[ ! -f "$PKG" ]]; then
  echo "找不到文件: $PKG" >&2
  exit 1
fi

if [[ "$(uname -s)" != "Darwin" ]]; then
  echo "当前系统不是 macOS。Linux 请用 PKG2DMG：" >&2
  echo "  git clone https://github.com/Cdude1909/PKG2DMG --recursive --remote-submodules" >&2
  echo "  cd PKG2DMG && sudo ./pkg2dmg.sh" >&2
  exit 2
fi

mkdir -p "$OUT_DIR"
WORK="$(mktemp -d "${TMPDIR:-/tmp}/pkg2dmg.XXXXXX")"
trap 'rm -rf "$WORK"' EXIT

echo "==> 解包 $PKG"
pkgutil --expand-full "$PKG" "$WORK/expanded"

APP="$(find "$WORK/expanded" -maxdepth 3 -name 'Install macOS*.app' -print -quit)"
if [[ -z "$APP" ]]; then
  echo "解包后没有找到 Install macOS*.app" >&2
  exit 3
fi

NAME="$(basename "$APP" .app)"
DMG="$OUT_DIR/$NAME.dmg"

echo "==> 生成 DMG: $DMG"
hdiutil create -volname "$NAME" -srcfolder "$APP" -ov -format UDZO "$DMG"

echo "完成: $DMG"
echo "如需 ISO: ./dmg2iso.sh \"$DMG\" \"${DMG%.dmg}.iso\""
