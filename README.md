# 刘鹏飞 · Pengfei Liu

面向 GitHub Pages 的三语个人主页。简体中文、英语和法语分别位于 `/`、`/en/` 和 `/fr/`。静态 HTML 包含全部简历内容，运行时无需第三方服务。

## 更新与预览

在 `src/content.mjs` 编辑三种语言的文案，在 `src/build.mjs` 和 `src/icons.mjs` 修改模板及图标。构建仅依赖 Node.js 内置模块。修改模板、文案或静态文件后请重新构建，刷新三个页面的资源版本号。

```sh
node src/build.mjs
python3 -m http.server 8000 --directory docs
```

打开 [本地预览](http://localhost:8000)。GitHub Pages 从 `main` 分支的 `/docs` 目录发布。提交时一并保留构建生成的三个 HTML 文件。

## 视觉和交互

- `docs/assets/styles.css` 管理不同屏幕的构图和减少动态效果偏好。字体文件和 OFL 授权位于 `docs/assets/fonts/`，中文标题字体只包含姓名三个字。
- `language.js` 管理导航、切换语言时的章节位置及交互模块的加载。工作经历使用原生 `details`。`drive.js` 绘制首屏光迹、微粒与车辆扫描，`perception.js` 绘制无边框跟车模拟。两处画面在可见时持续播放，离开视口或转入后台时暂停，系统开启减少动态效果时使用静态视图。资质滚动条使用 design-taste-frontend 的 marquee-row 组件。
- 山路和赛道图片为 AI 生成的场景。感知模式是视觉演示，`scan.js` 使用离屏 WebGL 2 对主图做一次边缘和点阵着色。车辆框与道路标记按主图的 1672 × 941 坐标手工定位，替换主图时需同步调整模板中的 SVG、`drive.js` 中的坐标和样式表中的定位。此演示不执行实时目标检测，也未使用真实路测数据。
