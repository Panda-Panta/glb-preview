# GLB 模型在线预览

基于自包含 Three.js GLB 查看器与 GitHub Pages 构建的 3D 模型在线预览站点。

- **在线预览**：https://panda-panta.github.io/glb-preview/
- **默认模型**：梵醺儿（`Femme Soule - Rigged.glb`）
- **指定模型链接**：在网址后附加 `?model=文件名`，例如 `?model=Femme%20Soule%20-%20Rigged.glb`

## 如何上传新模型

1. 将新的 `.glb` 文件上传到仓库的 `models/` 目录下（支持网页端直接 `Add file -> Upload files`，也支持子目录）。
2. 提交到 `main` 分支后，GitHub Actions 会自动扫描 `models/` 目录生成 `models.json` 并重新部署 GitHub Pages。
3. 稍等约 1 分钟刷新预览页面，即可在左上角模型下拉列表或使用方向键 `←` / `→` 切换查看。

高模等不进入网站展示的模型可单独存放在 `archive/`。该目录保留在仓库中，但不会被网站模型列表扫描，也不会复制至 Pages 发布产物。仓库仍为公开仓库。

> 提示：也随时可以将本地 `.glb` 文件直接拖入网页临时预览。
