# 咪历 MeNote PWA 发布到 GitHub Pages

当前版本：`v0.12.0-rc.18`

交付包：`MeNote-pwa-v0.12.0-rc.18.zip`
版本目录：`build/pwa-v0.12.0-rc.18/`

## 发布内容

GitHub Pages 仓库根目录应放置版本目录中的内容，不要只上传 ZIP：

```text
index.html
manifest.webmanifest
service-worker.js
VERSION
README_PWA.txt
assets/
```

`manifest.webmanifest`、`service-worker.js` 和所有资源均使用相对路径，可部署在 `https://用户名.github.io/MeNote-PWA/` 这类项目子路径。

## GitHub Pages 设置

建议使用单独的公开仓库 `Johnwonder66/MeNote-PWA`：

1. 独立 PWA 仓库可将上述文件提交到 `main` 分支根目录。
2. 打开仓库 `Settings → Pages`。
3. 独立仓库选择 `Deploy from a branch`、`main`、`/root`。
4. 主源码仓库也提供 `.github/workflows/deploy-pwa.yml`，可在 Pages 中选择 `GitHub Actions`，推送版本标签后自动部署。
5. 发布地址通常为 `https://Johnwonder66.github.io/MeNote-PWA/`，若从主仓库部署则以 Actions 返回地址为准。

## 命令行发布示例

以下命令会创建一个临时发布仓库。执行最终 `git push` 前必须确认目标仓库和登录身份：

```bash
cd "/Volumes/Lexar 1T/Documents/Codex/笔记App"
unzip MeNote-pwa-v0.12.0-rc.18.zip -d /tmp/menote-pwa-upload
cd /tmp/menote-pwa-upload/build/pwa-v0.12.0-rc.18
git init
git branch -M main
git remote add origin https://github.com/Johnwonder66/MeNote-PWA.git
git add index.html manifest.webmanifest service-worker.js VERSION README_PWA.txt assets
git commit -m "Publish MeNote PWA v0.12.0-rc.18"
git push -u origin main
```

## 安装和更新

- iPhone / iPad：用 Safari 打开 HTTPS 页面，选择“分享 → 添加到主屏幕”。
- Android：用 Chrome 或 Edge 打开页面，选择“安装应用”或“添加到主屏幕”。
- 更新版本后覆盖仓库根目录并提交；如仍显示旧版本，等待 Pages 部署完成后刷新，必要时移除旧主屏幕图标再添加。

## 边界

- PWA 数据默认保存在该站点对应的浏览器本地存储中，升级或清理站点数据前应导出备份。
- 浏览器版不能完整支持本地文件夹快捷方式、外部程序快捷方式或桌面原生桥接。
- 定位、通知和目录权限受浏览器及操作系统策略限制。
- GitHub Pages PWA 与 Mac、Windows 轻量版同步为 RC18；PWA 可按笔记本和分区筛选、选择保存位置并连续导出与桌面版相同的 AI 分析 JSON。
