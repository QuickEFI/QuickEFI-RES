# QuickEFI-RES

QuickEFI 的资源站：macOS 安装镜像索引、写盘指南与格式转换脚本。

- 站点：VitePress，部署在 GitHub Pages，自定义域名 `https://efires.opkg.cn/`（`docs/public/CNAME`），`base` 为 `/`
- 数据：`data/{pkg,rec,rdr,themes}.json` 人工维护 → `scripts/gen-index.mjs` 探测大小 → `docs/public/data/*.json`
- 下载：索引同时给出资源站地址（`/dl/pkg/...`、`/dl/rdr/...`）与上游 `origin`，客户端先走资源站、失败回退上游
- 客户端：QuickEFI 应用内置合并索引作为兜底，默认从 `https://efires.opkg.cn/data/` 热更新

## 目录

```
data/pkg.json              离线安装包（PKG / 旧版 DMG）
data/rec.json              在线恢复参数（board-id / MLB）
data/rdr.json              恢复版 RAR 分卷
data/themes.json           主题元数据（zip 位于 docs/public/themes/）
data/hardware/             校对后的 efidata / iigpufb / 主板名称表
data/sizes.json            直链大小缓存（自动生成）
docs/                      VitePress 站点
  data/releases.json       构建时导入（自动生成，勿手改）
  public/data/*.json       供客户端下载（自动生成，勿手改）
  guide/                   在线版 / 离线版 / 恢复版 / 转换
scripts/
  gen-index.mjs            生成拆分索引、合并视图并探测 Content-Length
  normalize-hardware.mjs   核显型号校对、主板名规范为「芯片组-型号」
  repack-themes.py         主题 zip 规范化为 Resources/Image/<Vendor>/<Theme>
  pkg2dmg.sh               macOS: PKG → DMG
  dmg2iso.sh               DMG → ISO / CDR
```

## 本地开发

```bash
npm install
npm run data        # 需要网络：请求直链获取大小（有缓存）
npm run dev
npm run build
```

只改文档不需要 `npm run data`，直接 `npm run dev` 即可。

## 维护索引

1. 编辑对应文件：
   - `data/pkg.json`：`catalog[].versions[]`，`origin` 为 Apple 直链
   - `data/rec.json`：`entries[]` 的 `boardId` / `mlb` / `osType`
   - `data/rdr.json`：`catalog[].versions[].parts[]`，`origin` 为共享站直链
   - `data/themes.json`：主题元数据与 sha256
2. `npm run data:refresh`（忽略缓存重新探测）或 `npm run data`（复用缓存）
3. 提交 `data/*` 与 `docs/public/data/*.json`

Apple 的 `swcdn.apple.com` 直链会随新版本发布下架旧包，返回 403 的条目应直接删除或替换成同一 build 的其他链接。

## 镜像来源

- Apple 官方 CDN：`swcdn.apple.com`、`updates.cdn-apple.com`
- 第三方共享站：`shared.pika.net.cn`（OpenList）
- 离线 PKG 方案依赖 [UnPlugged](https://github.com/corpnewt/UnPlugged)，由使用者在恢复环境里运行，本站不分发

本站只做索引，不托管、不转存任何镜像文件。

## 许可

MIT
