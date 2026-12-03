# QuickEFI-RES

QuickEFI 的资源站：macOS 安装镜像索引、写盘指南与格式转换脚本。

- 站点：VitePress，部署在 GitHub Pages，自定义域名 `https://efires.opkg.cn/`（`docs/public/CNAME`），`base` 为 `/`
- 数据：`data/sources.json` 人工维护 → `scripts/gen-index.mjs` 探测大小 → `docs/public/data/releases.json`
- 客户端：QuickEFI 应用内置同一份 JSON 作为兜底，并默认从 `https://efires.opkg.cn/data/releases.json` 热更新

## 目录

```
data/sources.json          直链清单（唯二的数据源）
data/sizes.json            直链大小缓存（自动生成）
docs/                      VitePress 站点
  data/releases.json       构建时导入（自动生成，勿手改）
  public/data/releases.json 供客户端下载（自动生成，勿手改）
  guide/                   在线版 / 离线版 / 恢复版 / 转换
scripts/
  gen-index.mjs            生成索引并探测 Content-Length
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

## 维护直链

1. 编辑 `data/sources.json`：
   - `online`：macrecovery 的 board-id / MLB
   - `versions[].offline`：Apple `InstallAssistant.pkg` 或旧版 dmg 直链
   - `versions[].recovery`：共享站目录名与 RAR 分卷文件名
2. `npm run data:refresh`（忽略缓存重新探测）或 `npm run data`（复用缓存）
3. 提交 `data/*` 与 `docs/**/releases.json`

Apple 的 `swcdn.apple.com` 直链会随新版本发布下架旧包，返回 403 的条目应直接删除或替换成同一 build 的其他链接。

## 镜像来源

- Apple 官方 CDN：`swcdn.apple.com`、`updates.cdn-apple.com`
- 第三方共享站：`shared.pika.net.cn`（OpenList）
- 离线 PKG 方案依赖 [UnPlugged](https://github.com/corpnewt/UnPlugged)，由使用者在恢复环境里运行，本站不分发

本站只做索引，不托管、不转存任何镜像文件。

## 许可

MIT
