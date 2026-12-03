#!/usr/bin/env python3
"""把收到的 OC 主题 zip 规范化为 Resources/Image/<Vendor>/<Theme>/ 结构。

用法：
    python scripts/repack-themes.py --source <目录> --out docs/public/themes

- 忽略 __MACOSX、.DS_Store 与 AppleDouble 文件
- 同一主题内容重复的 zip 只保留一份
- 输出 <id>.zip 与 themes.generated.json（供 data/themes.json 参考）
"""
from __future__ import annotations

import argparse
import hashlib
import json
import re
import zipfile
from pathlib import Path


def norm_id(value: str) -> str:
    return re.sub(r"[^0-9a-z]+", "-", value.lower()).strip("-")


def interesting(name: str) -> bool:
    base = name.rsplit("/", 1)[-1]
    return (
        not name.startswith("__MACOSX/")
        and "/._" not in name
        and not name.endswith("/.DS_Store")
        and not name.endswith("/")
    )


def collect(zip_path: Path) -> tuple[str, str, dict[str, bytes]] | None:
    with zipfile.ZipFile(zip_path) as archive:
        files: dict[str, bytes] = {}
        vendor = ""
        theme = ""
        for info in archive.infolist():
            name = info.filename.replace("\\", "/")
            if not interesting(name):
                continue
            parts = name.split("/")
            if len(parts) < 3:
                continue
            if not vendor:
                vendor, theme = parts[0], parts[1]
            if parts[0] != vendor or parts[1] != theme:
                continue
            files["/".join(parts[2:])] = archive.read(info)
    if not vendor or not theme or not files:
        return None
    if not any(name.lower().endswith(".icns") for name in files):
        return None
    return vendor, theme, files


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--source", action="append", required=True)
    parser.add_argument("--out", default="docs/public/themes")
    parser.add_argument("--meta", default="data/themes.generated.json")
    args = parser.parse_args()

    out_dir = Path(args.out)
    out_dir.mkdir(parents=True, exist_ok=True)

    seen: dict[str, str] = {}
    generated = []
    for source in args.source:
        for zip_path in sorted(Path(source).rglob("*.zip")):
            collected = collect(zip_path)
            if collected is None:
                print(f"skip (not a theme): {zip_path.name}")
                continue
            vendor, theme, files = collected
            digest = hashlib.sha256()
            for relative in sorted(files):
                digest.update(relative.encode())
                digest.update(files[relative])
            sha = digest.hexdigest()
            if sha in seen:
                print(f"duplicate: {zip_path.name} == {seen[sha]}")
                continue
            seen[sha] = zip_path.name

            theme_id = norm_id(f"{vendor}-{theme}")
            target = out_dir / f"{theme_id}.zip"
            with zipfile.ZipFile(target, "w", zipfile.ZIP_DEFLATED) as archive:
                for relative, data in sorted(files.items()):
                    archive.writestr(
                        f"Resources/Image/{vendor}/{theme}/{relative}", data
                    )
            generated.append(
                {
                    "id": theme_id,
                    "name": theme,
                    "author": vendor,
                    "variant": f"{vendor}\\{theme}",
                    "size": target.stat().st_size,
                    "sha256": hashlib.sha256(target.read_bytes()).hexdigest(),
                }
            )
            print(f"built {target} ({target.stat().st_size} bytes, {len(files)} files)")

    meta_path = Path(args.meta)
    meta_path.parent.mkdir(parents=True, exist_ok=True)
    meta_path.write_text(
        json.dumps(generated, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )


if __name__ == "__main__":
    main()
