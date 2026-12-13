# 刘鹏飞 · Pengfei Liu

中英法三语个人主页，面向 GitHub Pages。首页使用简体中文，英语和法语分别位于 `/en/` 和 `/fr/`。

## 更新内容

- 在 `src/content.mjs` 编辑三种语言的文案。
- 运行 `node src/build.mjs` 更新 `docs/` 下的三个页面。构建无需安装依赖。
- 样式、ADAS Canvas 模拟和语言切换脚本位于 `docs/assets/`。

## 本地预览

```sh
python3 -m http.server 8000 --directory docs
```

打开 [http://localhost:8000](http://localhost:8000)。

GitHub Pages 发布源为 `main` 分支的 `/docs` 目录。
