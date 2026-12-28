<a id="languages"></a>

# 刘鹏飞 · Pengfei Liu

**[中文](#zh) · [English](#en) · [Français](#fr)**

[pliu2021.github.io](https://pliu2021.github.io/) · ADAS · Node.js · WebGL 2 · Canvas 2D · GitHub Pages

> **Cinetic 首页影片实验分支 / Cinematic hero experiment.** 本分支将原山路首图替换为原始隧道追车画面的 8 秒无声影片，保留原有版式、多语言及感知模式。影片由 Cinetic Studio 逐帧渲染；感知模式使用独立匹配影片。构建与来源详见 [影片源码](tools/hero-cinetic/README.md)。下方原始山路演示的说明保留作为主线历史架构参考。

[![Cinetic hero poster](docs/assets/hero-cinetic-poster.webp)](docs/assets/hero-cinetic.mp4)

<a id="zh"></a>

## 中文

[浏览主页](https://pliu2021.github.io/) · [工作经历](https://pliu2021.github.io/#experience) · [本地运行](#zh-run) · [English](#en) · [Français](#fr)

这是一份面向辅助驾驶研发与项目交付的交互式简历。打开首页，先看车尾的反光和沿弯道掠过的光迹，再打开右下方的「感知模式」。同一辆车会显出轮廓、点阵和扫描标记，姓名、职位和联系入口始终留在原位。

这里有三种时间尺度。**构建时**把三种语言写入完整的 HTML。**首次开启感知模式时**，WebGL 2 对山路底图做一次图像处理。**场景可见时**，Canvas 2D 才持续更新随时间变化的部分。把工作分配到合适的时机，是这套实现最重要的设计选择。

> 山路和赛道底图由 AI 生成。点阵、目标框、车距和行驶轨迹都是为网页设计的视觉模拟。页面不读取摄像头、车辆信号或真实路测数据，也不运行目标检测模型。

### 1. 一次构建，三个独立入口

```mermaid
flowchart LR
  A["content.mjs"] --> B["build.mjs"]
  I["icons.mjs"] --> B
  Q["qualifications.mjs"] --> B
  J["src/resume/*.json"] --> B
  R["docs/assets"] -->|SHA-256| B
  B --> Z["docs/index.html"]
  B --> E["docs/en/index.html"]
  B --> F["docs/fr/index.html"]
  B --> G["bmw.html × 3"]
  B --> H["resume.html × 3"]
  Z --> P["GitHub Pages"]
  G --> P
  H --> P
  E --> P
  F --> P
```

1. [content.mjs](src/content.mjs) 将履历按语言组织。[qualifications.mjs](src/qualifications.mjs) 管理[宝马资质说明页](https://pliu2021.github.io/bmw.html)的三语内容和来源。[src/resume](src/resume) 存放中、英、法三份简历数据和界面文案。工作经历、学校、学位和在校项目保留各自的层级。例如，项目挂在所属学校下，模板据此决定是否输出项目区。
2. [build.mjs](src/build.mjs) 只用 Node.js 内置模块和仓库内的源码。它校验每种语言的导航项数量，对正文中的 HTML 特殊字符转义，用 [icons.mjs](src/icons.mjs) 输出内联 SVG，为每种语言生成履历和资质说明页，并为中、英、法三种语言生成简历子页。整个过程无需安装 npm 包或启动应用服务器。
3. 构建器并行读取清单中的 30 个资源，把文件内容的 SHA-256 前 12 个十六进制字符写入 `?v=`。CSS、脚本、图片或 PDF 改动后，相关引用随之更新。动态导入的地址也通过入口脚本的 `data-*` 属性获得相同版本信息。字体 URL 单独在 CSS 和预加载标签中维护，不在这份清单内。
4. 每份履历都有自己的 `lang`、标题、描述、canonical、`hreflang` 互链和 Open Graph 信息。`x-default` 指向中文根页。浏览器拿到 HTML 就能展示履历，搜索引擎和分享服务也能直接读取页面元数据。

语言栏用真实链接连接三个地址。[language.js](docs/assets/language.js) 根据视口顶部四分之一处经过的章节更新链接片段，滚到页底时优先选择联系区。因此在中文教育背景切换法语会进入 [`/fr/#education`](https://pliu2021.github.io/fr/#education)。跨语言保留的是章节，各版本可以有不同的文字长度。

#### 简历子页

联系方式一栏的「查看简历」按钮打开对应语言的简历子页：中文 [resume.html](https://pliu2021.github.io/resume.html)、英文 [en/resume.html](https://pliu2021.github.io/en/resume.html)、法文 [fr/resume.html](https://pliu2021.github.io/fr/resume.html)。简历只提供这三种语言；日语、德语、西班牙语、繁体中文、意大利语和瑞典语页面的按钮统一指向英文简历。

简历子页沿用 CV 站点的 A4 纸张版式：桌面显示 210 × 297 mm 单页，手机改为单栏卡片。页面不设顶部导航栏，只保留右上角（手机端为底部居中）的四个悬浮按钮：返回联系方式、切换语言、打印、导出 PDF。按钮沿用主站的黑、白、橙配色：50% 白色背景、1 px 原生背景模糊（Safari 使用 `-webkit-backdrop-filter`）、无阴影；悬停与展开状态变为橙色，语言菜单为深色面板并高亮当前语言。打印时隐藏按钮并锁定单张 A4。正文由 [src/resume](src/resume) 中的 JSON 经 [build.mjs](src/build.mjs) 渲染，版式与 CV 项目的 `resume/scripts/template.cjs` 一致，三页正文标记与 CV 站点输出一致。字体为按正文提取的 WOFF2 子集，位于 `docs/assets/resume/fonts/`；图片与三份单页 PDF 位于 `docs/assets/resume/`。简历页带有 `noindex, nofollow`，不进入 `sitemap.xml` 和 `llms.txt`；页面内的语言切换只列出中、英、法三种简历语言。

#### 悬浮导航与感知模式开关

顶部导航和「感知模式」开关共用 [styles.css](docs/assets/styles.css) 的圆角、高光和 1 px 轻磨砂。滚动超过 50 px 后，导航底色加深，橙色下划线跟随当前章节。手机展开菜单使用 2 px 模糊。点击开关或聚焦后按空格，滑块向右移动，轨道变为橙色，`aria-checked` 同步更新。

- **实时折射**。在支持 SVG 背景滤镜的浏览器中，[language.js](docs/assets/language.js) 为导航和开关分别生成位移图。`ResizeObserver` 在首次布局和尺寸变化时更新贴图，`feDisplacementMap` 随背景变化弯折边缘，文字和图标保持清晰。
- **Safari 与辅助功能**。为避开 WebKit 偶发的磨砂层错位，Safari 使用原生 CSS 模糊，滚动时导航保持原位。系统开启减少动态效果或降低透明度时停用折射。降低透明度或浏览器不支持背景模糊时，控件使用不透明底色。

### 2. 从山路照片到感知画面

![感知模式下的轮廓、车辆框与扫描带](readme/scan.jpg)

**先统一坐标。** 原图、扫描底图、SVG 的 `viewBox` 和动态画布共用 `1672 × 941` 的设计空间。车辆框从 `(780, 415)` 开始，宽 709、高 350。扫描带沿同一个矩形移动。窗口尺寸改变时，CSS 一起缩放和裁切整个 `.frame`，所以车灯、标记和车身能保持对齐。

**把静态计算做一次。** 首次开启时，[scan.js](docs/assets/scan.js) 等待图片解码，在一个未插入页面的 Canvas 上创建 WebGL 2 上下文。顶点着色器用一个全屏三角形覆盖图像。片元着色器按 `0.299R + 0.587G + 0.114B` 计算亮度，比较上下左右的采样值，用 `smoothstep` 将梯度幅度映射为轮廓强度，再叠加间隔 5 个纹理像素的点阵。结果复制到页面上的二维画布，随后释放纹理和程序，并在扩展可用时释放上下文。

**把动态计算留给当前帧。** [drive.js](docs/assets/drive.js) 沿六条道路轨迹用逆深度改变光迹的位置、长度和线宽。普通模式下，184 个粒子的初始位置由序号确定，两层山雾复用一张预绘纹理，尾灯和路面反射共享亮度周期。感知模式下，四道测距弧线扩散，扫描带经过五处预设特征点时依次点亮标记。

**让前景独立。** `.hero` 建立独立层叠上下文，背景使用 `contain: paint` 与 `pointer-events: none`，可交互文本位于上层。连续开关复用同一个异步任务，任务结束后再次读取 `aria-checked`。即使第一次着色尚未完成，最终画面仍跟随最后一次操作。WebGL 2 不可用时，原图、SVG 标记和二维扫描动画仍可使用。

### 3. 用一个投影函数绘制跟车场景

![工作经历左侧的跟车模拟与右侧的可展开履历](readme/experience.jpg)

[perception.js](docs/assets/perception.js) 在 `600 × 510` 的逻辑画布上绘制道路。设 `m` 为模拟纵向距离，`lane` 为横向车道坐标，`t` 为场景已运行的秒数。投影对应源码中的 `point()` 函数。

```text
s    = 23 / (23 + m)
bend = 105 + 50 × sin(0.44 × t)
x    = 270 + 184 × lane × s + bend × (1 − s)²
y    = 20 + 390 × s
```

例如，`m = 23` 时缩放因子为 0.5，相邻车道中心的水平距离从 184 缩到 92 个设计单位。道路网格、车道线、路侧散点、车辆位置和跟车走廊都使用这套投影，弯道变化时各层同步转向。主目标距离在 32 至 44 米之间变化，橙色目标框与蓝色走廊使用同一距离变量。

绘制顺序也影响阅读。程序先画道路，再用 `destination-in` 渐隐远近两端，恢复 `source-over` 后绘制车辆和距离文字。这样道路能融入背景，数字仍然清晰。车辆轮廓由 `Path2D` 路径绘制，场景无需视频、逐帧图片或三维模型文件。

### 4. 加载、绘制与资源开销

在本地 Chrome 的 `1440 × 900` 窗口中，从中文首页顶部开始记录脚本请求，得到以下顺序。

| 操作 | 新请求的模块 | 触发条件 |
| --- | --- | --- |
| 打开页面 | `language.js`、`drive.js`、`perception.js` | 工作经历已进入视口外扩 400 px 的预加载范围 |
| 第一次开启感知 | `scan.js` | 按需导入并保存初始化任务 |
| 再切换四次 | 无 | 复用已生成的扫描底图 |
| 滚动至页尾 | `moment.js` | 驾驶资质横幅接近视口 |

预加载与实际绘制分开判断。两个 Canvas 各自维护时钟，在可见比例达到 0.1% 且标签页处于前台时，通过 `requestAnimationFrame` 以约 30 次/秒为目标绘制。单次时间增量最多计入 100 ms，恢复显示时重置上一帧时间，避免把后台停留时间一次补进动画。实际帧率取决于设备和负载。

`ResizeObserver` 根据显示宽度和设备像素比调整画布，放大倍数最多为 2，像素宽度最多为 1700。以宽 600 CSS 像素、像素比为 3 的跟车画布为例，实际分配 `1200 × 1020`，相比直接按三倍分配减少约 56% 的像素。这里比较的是像素数量，无法据此推算设备功耗。

使用 Node.js 24.24.0 逐文件测量原始字节数和 gzip 级别 9 的大小。表中包含所有按需模块，不含 HTML、图片、字体或 HTTP 头。线上压缩方式与缓存命中情况会改变实际传输量。

| JS / CSS | B | gzip -9 (B) |
| --- | ---: | ---: |
| [language.js](docs/assets/language.js) | 9,074 | 3,202 |
| [drive.js](docs/assets/drive.js) | 7,409 | 2,985 |
| [scan.js](docs/assets/scan.js) | 2,651 | 1,217 |
| [perception.js](docs/assets/perception.js) | 5,611 | 2,372 |
| [moment.js](docs/assets/moment.js) | 1,159 | 626 |
| **Σ JS** | **25,904** | **10,402** |
| [styles.css](docs/assets/styles.css) | 27,683 | 7,443 |
| [moment.css](docs/assets/moment.css) | 1,634 | 667 |
| [qualifications.css](docs/assets/qualifications.css) | 3,232 | 1,180 |
| **Σ CSS** | **32,549** | **9,290** |

简历子页资源位于 `docs/assets/resume/`，不在上表统计范围内：`resume.css`、`page.css`、三个语言样式与 `resume.js` 原始共 23,270 B，gzip -9 共 7,227 B；15 个字体子集共 219,460 B。

首屏山路 WebP 为 142,626 字节，使用 `fetchpriority="high"`。下方赛道图使用 `loading="lazy"`、`srcset` 和 `sizes="90vw"`，由浏览器在 720 和 1440 像素宽的版本间选择。中文姓名使用仅含三个汉字的 2,632 字节字体子集。字体许可见 [Noto](docs/assets/fonts/pliu-noto-OFL.txt) 与 [Saira](docs/assets/fonts/pliu-saira-OFL.txt)。

### 5. 手机、触控与无障碍

- **构图**。桌面用双栏与粘性定位并列展示动画和履历。宽度不超过 940 px 时，工作经历改为单栏。首屏另按宽高比、`svh` 和容器单位 `cqw`、`cqh` 调整，竖屏把正文放在车辆上方。语言栏用等宽的 4 px 透明边框维持圆角间距，窄屏缩写保留完整的无障碍名称。
- **滚动横幅**。[moment.js](docs/assets/moment.js) 复制一份对辅助技术隐藏的列表。[moment.css](docs/assets/moment.css) 将两份列表平移恰好一份列表宽度加一段间距。周期等于这一距离除以 38 px/s，尺寸变化时重新计算。所有端均无暂停按钮，只有支持悬停的精细指针会在悬停时暂停。
- **减少动态效果**。跟随系统设置并响应运行中的变化。首屏清除动态叠层，跟车场景保留静帧，横幅恢复为可换行的单份列表。
- **键盘与降级**。提供跳至正文链接、可见焦点、`aria-current` 和感知开关状态。禁用 JavaScript 后，三种语言的正文、链接和原生 `details/summary` 仍可用。移动菜单与动态场景需要脚本。
- **微信**。只有中文版生成按钮与原生 `dialog`。优先使用 `commandfor`，必要时调用 `showModal()`。弹窗展示和下载共用同一张站内 PNG，二维码文件本身可公开访问。

<a id="zh-run"></a>

### 6. 本地运行、复查与发布

在仓库根目录执行以下命令。此版本用 Node.js 24.24.0 验证，Python 3 仅用于本地 HTTP 预览。

```sh
node src/build.mjs
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

打开 [中文](http://127.0.0.1:8000/)、[英文](http://127.0.0.1:8000/en/) 或 [法文](http://127.0.0.1:8000/fr/)。通过 HTTP 预览可以正常加载动态 ES 模块。需要复核体积时，在另一个终端运行下面的命令。

<details>
<summary>复现 JS 和 CSS 体积表</summary>

```sh
node --input-type=module <<'JS'
import { readdirSync, readFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'

for (const ext of ['.js', '.css']) {
  let raw = 0, gzip = 0
  for (const file of readdirSync('docs/assets').filter(f => f.endsWith(ext))) {
    const bytes = readFileSync('docs/assets/' + file)
    const size = gzipSync(bytes, { level: 9 }).length
    console.log(file, bytes.length, size)
    raw += bytes.length
    gzip += size
  }
  console.log(ext, raw, gzip)
}
JS
```

</details>

| 修改内容 | 维护位置与复查重点 |
| --- | --- |
| 履历或统计数字 | 同步更新 `src/content.mjs` 的三个语言对象，检查法语长文本和中文换行 |
| 导航与感知开关 | 在 Safari 反复滚动并调整宽度，检查磨砂与外框是否对齐。在 Chrome 检查两个控件各自的折射、键盘切换和减少动态效果 |
| 首屏车辆图片 | 一起校准 `build.mjs` 中的 SVG、`drive.js` 光迹与特征点、`styles.css` 的裁切位置 |
| 微信二维码 | 替换 `docs/assets/wechat.png`，核对解码值与下载文件，确认英语和法语页面没有微信入口 |
| 简历子页 | 从 CV 项目同步 `resume/content/{zh-CN,en,fr}.json` 与 `output/pdf/` 到 `src/resume/`、`docs/assets/resume/files/`，重新提取 `docs/assets/resume/fonts/` 子集后运行构建；检查联系方式按钮在 320–390 px 宽度下换行，打印预览为单页 A4 |
| 站点地址或新语言 | 检查 `site`、语言缩写、目录层级、canonical 与 `hreflang`，测试带章节片段的链接 |

修改源码或资源后重新运行 `node src/build.mjs`，检查 `git diff -- docs` 和 `git diff --check`。本次复查连续构建两次，两次输出一致。浏览器测试也覆盖了三语禁用脚本、首次开启感知、反复切换及 WebGL 2 不可用的情况。

GitHub Pages 从 `main` 分支的 `/docs` 发布，`.nojekyll` 保留静态目录结构。提交时将源码、资源和生成的 HTML 一起纳入。推送后可对照线上页面和本地文件中的 `?v=`，再检查移动端滚动、切换语言、键盘操作和系统减少动态效果。本文截图位于 `readme/`，不会进入网站资源请求。

[返回语言选择](#languages)

<a id="en"></a>

## English

[Visit the site](https://pliu2021.github.io/en/) · [Experience](https://pliu2021.github.io/en/#experience) · [Run locally](#en-run) · [中文](#zh) · [Français](#fr)

This interactive résumé presents Pengfei Liu’s work in advanced driver assistance systems (ADAS) and project delivery. Watch the tail lights reflect on the road, then use the switch at the lower right of the opening scene. Outlines, a dot pattern and a moving scan appear over the same car. The name, role and contact links stay in place.

The implementation divides the work across **three moments**. At build time, Node.js writes a résumé and a qualifications guide for each language. On the first switch to the perception view, WebGL 2 processes the mountain scene once. While a scene is visible, Canvas 2D redraws the parts that change over time. That separation keeps the résumé readable independently of the graphics pipeline.

> The mountain road and racetrack are AI-generated illustrations. The points, bounding boxes, distances and trajectories are visual simulations. The site uses no camera feed, vehicle telemetry, road-test data or object detection model.

### 1. One build, three entry points

```mermaid
flowchart LR
  A["content.mjs"] --> B["build.mjs"]
  I["icons.mjs"] --> B
  Q["qualifications.mjs"] --> B
  J["src/resume/*.json"] --> B
  R["docs/assets"] -->|SHA-256| B
  B --> Z["docs/index.html"]
  B --> E["docs/en/index.html"]
  B --> F["docs/fr/index.html"]
  B --> G["bmw.html × 3"]
  B --> H["resume.html × 3"]
  Z --> P["GitHub Pages"]
  G --> P
  H --> P
  E --> P
  F --> P
```

1. [content.mjs](src/content.mjs) groups the résumé by locale. [qualifications.mjs](src/qualifications.mjs) holds the three translations and sources for the [BMW qualifications guide](https://pliu2021.github.io/en/bmw.html). [src/resume](src/resume) stores the Chinese, English and French CV data and interface copy. Jobs, schools, degrees and projects retain their relationships. For example, each project belongs to a school, so the template can render a project section only where it applies.
2. [build.mjs](src/build.mjs) uses Node.js built-ins and local modules. It checks the number of navigation entries per locale, escapes special HTML characters in the copy and inserts inline SVGs from [icons.mjs](src/icons.mjs). It writes the résumé and qualifications guide for every locale and the CV subpage for Chinese, English and French. No npm installation or application server is required.
3. The builder reads 30 assets in parallel. Each URL gets a `?v=` suffix containing the first 12 hexadecimal characters of the file’s SHA-256 digest. A changed CSS file, script, image or PDF gets a new reference. The entry script passes versioned module URLs to dynamic imports through `data-*` attributes. Fonts are referenced separately in CSS and the preload tag, outside this manifest.
4. Each résumé has its own `lang`, title, description, canonical URL, alternate `hreflang` links and Open Graph metadata. The Chinese root is the `x-default` destination. Browsers, search crawlers and link previews can read the initial HTML directly.

The language selector links to real URLs. [language.js](docs/assets/language.js) tracks the last section to cross a line one quarter of the way down the viewport. It selects Contact at the bottom of the page and updates the language links with the current fragment. Switching from Education to French therefore opens [`/fr/#education`](https://pliu2021.github.io/fr/#education). The section stays consistent even when a translation changes the page height.

#### CV subpages

The **View CV** button in the contact section opens the CV subpage for that language: Chinese [resume.html](https://pliu2021.github.io/resume.html), English [en/resume.html](https://pliu2021.github.io/en/resume.html) and French [fr/resume.html](https://pliu2021.github.io/fr/resume.html). The CV is only offered in these three languages; on the Japanese, German, Spanish, Traditional Chinese, Italian and Swedish pages the button links to the English CV.

The subpages keep the A4 sheet layout of the CV site: a single 210 × 297 mm page on desktop and a single-column card on phones. There is no top navigation bar; four floating glass buttons sit at the top right (bottom centre on phones): back to contact, language switch, print and export PDF. They use the site palette of black, white and orange: a 50% white background, 1 px native backdrop blur (`-webkit-backdrop-filter` in Safari) and no shadow; hover and open states turn orange, and the language menu is a dark panel highlighting the current language. Printing hides the buttons and locks the output to one A4 page. The body is rendered by [build.mjs](src/build.mjs) from the JSON files in [src/resume](src/resume), following `resume/scripts/template.cjs` in the CV project; the markup matches the CV site output. Fonts are per-locale WOFF2 subsets in `docs/assets/resume/fonts/`; images and the three single-page PDFs sit in `docs/assets/resume/`. CV pages carry `noindex, nofollow` and stay out of `sitemap.xml` and `llms.txt`; their language switch lists only Chinese, English and French.

#### Floating navigation and the perception switch

The navigation bar and **Perception mode** switch share rounded edges, highlights and a 1 px blur in [styles.css](docs/assets/styles.css). After 50 px of scrolling, the bar darkens. An orange underline tracks the current section. The open mobile menu uses a 2 px blur. Click the switch or focus it and press Space to turn perception on. The thumb moves right, the track turns orange and `aria-checked` changes to `true`.

- **Live refraction.** Where SVG backdrop filters are supported, [language.js](docs/assets/language.js) builds a separate displacement map for each control. `ResizeObserver` updates the maps on initial layout and resize. As the background changes, `feDisplacementMap` bends it along the rim while labels and icons stay sharp.
- **Safari and accessibility.** Safari uses native CSS blur and keeps the bar in place while scrolling to avoid intermittent blur misalignment in WebKit. Reduced motion or reduced transparency disables refraction. The controls use an opaque background when transparency is reduced or backdrop blur is unavailable.

### 2. Turning a road scene into a perception view

![WebGL contours, vehicle overlay and scan band in the Chinese edition](readme/scan.jpg)

**A shared coordinate system.** The source image, processed image, SVG `viewBox` and animated canvas all use a `1672 × 941` design space. The target box starts at `(780, 415)` and measures `709 × 350`. The scanning band travels inside that same rectangle. CSS scales and crops the entire `.frame` as a unit, keeping the lights and markers aligned with the car across aspect ratios.

**One image-processing pass.** On first activation, [scan.js](docs/assets/scan.js) waits for image decoding and creates a WebGL 2 context on a detached canvas. A single full-screen triangle covers the image. The fragment shader computes luminance as `0.299R + 0.587G + 0.114B`, takes horizontal and vertical differences between neighboring samples and maps the gradient magnitude to edge intensity with `smoothstep`. It adds a dot pattern at five-texture-pixel intervals. The result is copied to the on-page 2D canvas. The texture and program are deleted, and the context is released when the relevant extension is available.

**Continuous motion.** [drive.js](docs/assets/drive.js) uses inverse depth along six road paths to control streak position, length and width. In the driving view, 184 particles have deterministic starting positions, two layers of mist reuse a pre-rendered texture, and the tail lights and road reflection follow the same brightness cycle. In the perception view, four range arcs expand while the scan highlights five predefined points on the car.

**A stable foreground.** The hero creates its own stacking context. The background uses `contain: paint` and `pointer-events: none`, with text and controls in a separate layer above it. Rapid toggles share one initialization promise. Once it resolves, the handler reads `aria-checked` again so the last input wins. If WebGL 2 is unavailable, the original image, SVG overlay and 2D scanning effects remain usable.

### 3. Projecting the traffic scene

![The traffic scene and expandable job history in the Chinese edition](readme/experience.jpg)

[perception.js](docs/assets/perception.js) draws the road in a `600 × 510` coordinate system. In the `point()` function, `m` is simulated longitudinal distance, `lane` is lateral position in lane units and `t` is elapsed scene time in seconds.

```text
s    = 23 / (23 + m)
bend = 105 + 50 × sin(0.44 × t)
x    = 270 + 184 × lane × s + bend × (1 − s)²
y    = 20 + 390 × s
```

At `m = 23`, the scale is 0.5. Adjacent lane centers are now 92 design units apart, down from 184 at the origin. Road markings, the grid, roadside points, vehicle positions and the highlighted corridor all follow the same bend. The primary target moves between 32 and 44 simulated meters. Its orange bracket and the blue corridor share one distance variable.

The draw order protects label contrast. A `destination-in` gradient fades the near and far ends of the road. The renderer then restores `source-over` before drawing vehicles and distance labels. The edges blend into the page while the numbers remain sharp. `Path2D` describes the vehicles, so the animation needs no video, image sequence or 3D model files.

### 4. Loading, drawing and resource costs

A local Chrome session starting at the top of the Chinese page with a `1440 × 900` viewport produced the following script requests.

| Interaction | Newly requested modules | Reason |
| --- | --- | --- |
| Open the page | `language.js`, `drive.js`, `perception.js` | Experience was already inside the 400 px preload margin |
| Enable perception | `scan.js` | First use starts and caches initialization |
| Toggle four more times | None | The processed image is reused |
| Scroll to the footer | `moment.js` | The qualifications banner approaches the viewport |

Loading and drawing have separate triggers. Each canvas has its own clock. Once at least 0.1% of the canvas intersects the viewport and the document is visible, `requestAnimationFrame` targets about 30 draws per second. Each step advances by at most 100 ms. Resuming resets the previous timestamp so the animation skips time spent in the background. Actual frame rates depend on the device and workload.

`ResizeObserver` sizes the drawing buffer from the displayed width and device pixel ratio. The scale tops out at 2× and the buffer width at 1,700 pixels. For a traffic scene displayed at 600 CSS pixels on a 3× screen, the buffer is `1200 × 1020`. That uses about 56% fewer pixels than a full 3× buffer. Energy use would require a separate measurement.

Node.js 24.24.0 measured each file separately, raw and compressed with gzip level 9. Totals include all optional modules and exclude HTML, images, fonts and HTTP headers. Actual network transfer depends on server compression and caching.

| JS / CSS | B | gzip -9 (B) |
| --- | ---: | ---: |
| [language.js](docs/assets/language.js) | 9,074 | 3,202 |
| [drive.js](docs/assets/drive.js) | 7,409 | 2,985 |
| [scan.js](docs/assets/scan.js) | 2,651 | 1,217 |
| [perception.js](docs/assets/perception.js) | 5,611 | 2,372 |
| [moment.js](docs/assets/moment.js) | 1,159 | 626 |
| **Σ JS** | **25,904** | **10,402** |
| [styles.css](docs/assets/styles.css) | 27,683 | 7,443 |
| [moment.css](docs/assets/moment.css) | 1,634 | 667 |
| [qualifications.css](docs/assets/qualifications.css) | 3,232 | 1,180 |
| **Σ CSS** | **32,549** | **9,290** |

CV subpage assets live in `docs/assets/resume/` and are not part of the table above: `resume.css`, `page.css`, the three locale stylesheets and `resume.js` total 23,270 B raw and 7,227 B with gzip -9; the 15 font subsets total 219,460 B.

The 142,626-byte mountain WebP has `fetchpriority="high"`. The racetrack uses `loading="lazy"`, `srcset` and `sizes="90vw"` so the browser can choose between 720- and 1440-pixel sources. The Chinese name uses a 2,632-byte font subset containing three characters. See the [Noto](docs/assets/fonts/pliu-noto-OFL.txt) and [Saira](docs/assets/fonts/pliu-saira-OFL.txt) font licenses.

### 5. Responsive design, touch and accessibility

- **Composition.** A sticky illustration sits beside the job history on desktop. Experience switches to one column at 940 px and below. Aspect ratio, `svh` and the container units `cqw` and `cqh` position the car below the text on portrait screens. A uniform 4 px transparent border keeps the selected language aligned with its rounded frame. Abbreviated labels retain full accessible names.
- **Scrolling qualifications.** [moment.js](docs/assets/moment.js) creates a duplicate list hidden from assistive technology. [moment.css](docs/assets/moment.css) translates both copies by one list width plus the gap. Dividing this distance by 38 px/s gives the duration, recalculated on resize. The full-width strip has no pause button. Hover pauses it only on devices with a fine, hover-capable pointer.
- **Reduced motion.** The site follows live changes to the system preference. The animated hero overlay clears, the traffic scene holds a still frame and the banner becomes one wrapping list.
- **Keyboard and fallback.** The page provides a skip link, visible focus, `aria-current` and a switch with an explicit state. With JavaScript disabled, all three résumés, language links and native `details/summary` disclosures remain usable. The mobile menu and animated scenes require scripts.
- **WeChat.** Only the Chinese document includes the button and native `dialog`. It uses `commandfor` with a `showModal()` fallback. Preview and download share a single publicly accessible local PNG.

<a id="en-run"></a>

### 6. Run, verify and publish

Run these commands from the repository root. The build was verified with Node.js 24.24.0. Python 3 is only used to serve the local preview.

```sh
node src/build.mjs
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Open [Chinese](http://127.0.0.1:8000/), [English](http://127.0.0.1:8000/en/) or [French](http://127.0.0.1:8000/fr/) over HTTP so the browser can load dynamic ES modules. To verify the size table, use a second terminal.

<details>
<summary>Reproduce the JavaScript and CSS measurements</summary>

```sh
node --input-type=module <<'JS'
import { readdirSync, readFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'

for (const ext of ['.js', '.css']) {
  let raw = 0, gzip = 0
  for (const file of readdirSync('docs/assets').filter(f => f.endsWith(ext))) {
    const bytes = readFileSync('docs/assets/' + file)
    const size = gzipSync(bytes, { level: 9 }).length
    console.log(file, bytes.length, size)
    raw += bytes.length
    gzip += size
  }
  console.log(ext, raw, gzip)
}
JS
```

</details>

| Change | Files and checks |
| --- | --- |
| Résumé or statistics | Update all three locale objects in `src/content.mjs`. Check long French labels and Chinese line breaks. |
| Navigation and perception switch | Scroll and resize repeatedly in Safari to check blur alignment. In Chrome, check each rim, keyboard toggling and reduced motion. |
| Hero image | Realign the SVG in `build.mjs`, the light paths and points in `drive.js` and the crop in `styles.css`. |
| WeChat QR code | Replace `docs/assets/wechat.png`, verify the decoded link and downloaded file, and check that English and French omit the button. |
| CV subpages | Sync `resume/content/{zh-CN,en,fr}.json` and `output/pdf/` from the CV project to `src/resume/` and `docs/assets/resume/files/`, regenerate the subsets in `docs/assets/resume/fonts/` and rebuild. Check that the contact button wraps at 320–390 px and that print preview is one A4 page. |
| Site address or new language | Review `site`, short labels, directory depth, canonical URLs and `hreflang`. Test links with section fragments. |

After changing source or assets, run `node src/build.mjs` again, then inspect `git diff -- docs` and `git diff --check`. Two consecutive builds produced identical files. Browser checks also covered all three languages with JavaScript disabled, first activation, repeated toggles and a simulated lack of WebGL 2.

GitHub Pages publishes `/docs` on `main` with `.nojekyll`. Commit source, assets and generated HTML together. After pushing, compare the live `?v=` values with the local output and check touch scrolling, language switching, keyboard access and reduced motion. Screenshots in `readme/` stay outside the published site.

[Back to languages](#languages)

<a id="fr"></a>

## Français

[Voir le site](https://pliu2021.github.io/fr/) · [Expérience](https://pliu2021.github.io/fr/#experience) · [Lancer en local](#fr-run) · [中文](#zh) · [English](#en)

Ce CV interactif présente le parcours de Pengfei Liu dans le développement de systèmes avancés d’aide à la conduite (ADAS) et le pilotage de projets. Sur la page d’accueil, observez les reflets des feux arrière sur la chaussée, puis activez le mode de perception en bas à droite. Les contours de la voiture, une trame de points et un faisceau de balayage apparaissent. Le nom, le poste et les liens de contact restent à leur place.

Le site répartit le travail en **trois temps**. Lors de la génération du site, Node.js produit le CV et le guide des qualifications dans chaque langue. À la première activation du mode de perception, WebGL 2 traite l’image de montagne en une seule passe. Tant que la scène est visible, Canvas 2D actualise les éléments qui évoluent dans le temps. Le CV reste ainsi lisible indépendamment du rendu graphique.

> Les images de la route de montagne et du circuit ont été générées par IA. Les points, les cadres, les distances et les trajectoires sont des simulations visuelles. Le site n’utilise ni flux de caméra, ni télémétrie, ni données d’essais routiers, ni modèle de détection d’objets.

### 1. Une seule génération pour trois langues

```mermaid
flowchart LR
  A["content.mjs"] --> B["build.mjs"]
  I["icons.mjs"] --> B
  Q["qualifications.mjs"] --> B
  J["src/resume/*.json"] --> B
  R["docs/assets"] -->|SHA-256| B
  B --> Z["docs/index.html"]
  B --> E["docs/en/index.html"]
  B --> F["docs/fr/index.html"]
  B --> G["bmw.html × 3"]
  B --> H["resume.html × 3"]
  Z --> P["GitHub Pages"]
  G --> P
  H --> P
  E --> P
  F --> P
```

1. [content.mjs](src/content.mjs) regroupe les contenus par langue. [qualifications.mjs](src/qualifications.mjs) contient les trois versions et les sources du [guide des qualifications BMW](https://pliu2021.github.io/fr/bmw.html). [src/resume](src/resume) rassemble les CV chinois, anglais et français ainsi que les libellés d’interface. Les emplois, les écoles, les diplômes et les projets conservent leurs liens. Chaque projet est rattaché à son établissement, ce qui détermine où apparaît la rubrique des projets étudiants.
2. [build.mjs](src/build.mjs) utilise les modules intégrés à Node.js et les fichiers du dépôt. Le script vérifie le nombre de liens de navigation par langue, échappe les caractères HTML spéciaux du texte et insère les SVG fournis par [icons.mjs](src/icons.mjs). Il produit le CV et le guide des qualifications pour chaque langue, ainsi que la page CV pour le chinois, l’anglais et le français. La génération ne demande aucune installation de paquets npm ni aucun serveur applicatif.
3. Le script lit en parallèle les 30 ressources du manifeste. Il ajoute à chaque URL un paramètre `?v=` contenant les 12 premiers caractères hexadécimaux de l’empreinte SHA-256 du fichier. Une modification du CSS, d’un script, d’une image ou d’un PDF change donc son URL. Les imports dynamiques récupèrent ces adresses via les attributs `data-*` du script principal. Les polices sont référencées séparément dans le CSS et la balise de préchargement.
4. Chaque CV définit son attribut `lang`, son titre, sa description, son URL canonique, ses liens `hreflang` et ses métadonnées Open Graph. La racine chinoise sert de destination `x-default`. Le HTML initial contient déjà le CV et les informations nécessaires aux aperçus de partage.

Le sélecteur de langue utilise de vrais liens. [language.js](docs/assets/language.js) repère la dernière section ayant franchi une ligne située au quart de la hauteur de la fenêtre. En bas de page, la rubrique Contact est prioritaire. Le script reporte le fragment courant sur les liens de langue. Depuis la rubrique Formation en chinois, le passage au français ouvre donc [`/fr/#education`](https://pliu2021.github.io/fr/#education). La rubrique reste la même, quelle que soit la longueur de la traduction.

#### Pages CV

Le bouton **Voir le CV** de la rubrique Contact ouvre la page CV correspondante : chinois [resume.html](https://pliu2021.github.io/resume.html), anglais [en/resume.html](https://pliu2021.github.io/en/resume.html) et français [fr/resume.html](https://pliu2021.github.io/fr/resume.html). Le CV n’est proposé que dans ces trois langues ; sur les pages japonaise, allemande, espagnole, chinoise traditionnelle, italienne et suédoise, le bouton renvoie au CV anglais.

Les pages reprennent la feuille A4 du site CV : une page de 210 × 297 mm sur ordinateur et une carte à une colonne sur téléphone. Il n’y a pas de barre de navigation supérieure : quatre boutons flottants en verre se placent en haut à droite (en bas au centre sur téléphone) — retour au contact, changement de langue, impression et export PDF. Ils reprennent la palette du site, noir, blanc et orange : fond blanc à 50 %, flou d’arrière-plan natif de 1 px (`-webkit-backdrop-filter` sur Safari) et aucune ombre ; le survol et l’ouverture passent à l’orange, et le menu des langues est un panneau sombre qui met en évidence la langue active. À l’impression, les boutons disparaissent et la sortie reste verrouillée sur une seule page A4. Le corps est généré par [build.mjs](src/build.mjs) à partir des JSON de [src/resume](src/resume), selon `resume/scripts/template.cjs` du projet CV ; le balisage correspond à la sortie du site CV. Les polices sont des sous-ensembles WOFF2 par langue dans `docs/assets/resume/fonts/` ; les images et les trois PDF d’une page se trouvent dans `docs/assets/resume/`. Les pages CV portent `noindex, nofollow` et restent hors de `sitemap.xml` et de `llms.txt` ; leur sélecteur de langue ne propose que le chinois, l’anglais et le français.

#### Barre de navigation flottante et interrupteur du mode perception

La barre et l’interrupteur **Mode perception** partagent les mêmes arrondis, reflets et flou léger de 1 px dans [styles.css](docs/assets/styles.css). Après 50 px de défilement, le fond de la barre s’assombrit. Un trait orange souligne la rubrique active. Sur mobile, le menu déplié utilise un flou de 2 px. Pour activer le mode, cliquer sur l’interrupteur ou lui donner le focus et appuyer sur Espace. Le curseur glisse à droite, le fond devient orange et `aria-checked` passe à `true`.

- **Réfraction en temps réel.** Lorsque le navigateur prend en charge les filtres SVG d’arrière-plan, [language.js](docs/assets/language.js) crée une carte de déplacement pour chaque commande. `ResizeObserver` actualise ces cartes au premier affichage et au redimensionnement. Le filtre `feDisplacementMap` déforme le fond le long des bords tout en préservant la netteté des textes et des icônes.
- **Safari et accessibilité.** Pour éviter un décalage intermittent du flou dans WebKit, Safari utilise le flou CSS natif et maintient la barre à la même hauteur pendant le défilement. La réduction des animations ou de la transparence désactive la réfraction. Le fond devient opaque si la transparence est réduite ou si le flou d’arrière-plan est indisponible.

### 2. De la route de montagne à la vue de perception

![Contours, cadre du véhicule et balayage dans la version chinoise](readme/scan.jpg)

**Un repère commun.** L’image d’origine, l’image traitée, le `viewBox` du SVG et le canevas animé partagent un espace de `1672 × 941` unités. Le cadre du véhicule commence en `(780, 415)` et mesure `709 × 350`. Le faisceau parcourt ce même rectangle. Le CSS redimensionne et recadre le conteneur `.frame` en bloc, ce qui maintient les feux et les repères alignés sur la voiture.

**Un seul traitement de l’image.** À la première activation, [scan.js](docs/assets/scan.js) attend le décodage de l’image, puis crée un contexte WebGL 2 sur un canevas détaché du document. Un triangle couvre toute l’image. Le shader de fragments calcule la luminance avec `0.299R + 0.587G + 0.114B`, compare les échantillons voisins sur les deux axes et applique `smoothstep` à la norme du gradient pour faire ressortir les contours. Il superpose une trame de points espacés de cinq pixels de texture. Le résultat est copié sur le canevas 2D de la page. Le script libère la texture et le programme, ainsi que le contexte si l’extension correspondante est disponible.

**Un mouvement continu.** [drive.js](docs/assets/drive.js) utilise l’inverse de la profondeur pour faire varier la position, la longueur et l’épaisseur des traînées lumineuses sur six trajectoires. Dans la vue routière, les positions initiales de 184 particules sont déterministes. Deux nappes de brume réutilisent une texture précalculée. La luminosité des feux arrière et celle de leur reflet évoluent ensemble. Dans la vue de perception, quatre arcs se déploient et le faisceau éclaire successivement cinq points prédéfinis du véhicule.

**Un premier plan stable.** La scène crée son propre contexte d’empilement. L’arrière-plan utilise `contain: paint` et `pointer-events: none`. Le texte et les commandes occupent une couche supérieure. Les activations rapprochées partagent la même promesse d’initialisation. À la fin du calcul, le script relit `aria-checked` pour respecter le dernier choix. Si WebGL 2 est indisponible, l’image d’origine, les repères SVG et le balayage 2D restent disponibles.

### 3. Projection de la scène de suivi de véhicule

![Simulation de suivi et expériences professionnelles dépliables dans la version chinoise](readme/experience.jpg)

[perception.js](docs/assets/perception.js) dessine la route dans un repère de `600 × 510` unités. Dans la fonction `point()`, `m` désigne la distance longitudinale simulée, `lane` la position latérale exprimée en largeurs de voie et `t` le temps écoulé dans la scène en secondes.

```text
s    = 23 / (23 + m)
bend = 105 + 50 × sin(0.44 × t)
x    = 270 + 184 × lane × s + bend × (1 − s)²
y    = 20 + 390 × s
```

Pour `m = 23`, le facteur d’échelle vaut 0,5. L’écart entre les centres de deux voies passe de 184 à 92 unités. Le quadrillage, les marquages, les points en bord de route, les positions des véhicules et le couloir de suivi utilisent la même projection. Ils suivent donc le même virage. La distance du véhicule principal varie de 32 à 44 mètres simulés. Son cadre orange et le couloir bleu dépendent de la même variable.

L’ordre de dessin préserve la lisibilité. Un dégradé en mode `destination-in` estompe les deux extrémités de la route. Le moteur rétablit ensuite `source-over` avant de dessiner les véhicules et les distances. La chaussée se fond dans l’arrière-plan et les chiffres restent nets. Les silhouettes sont tracées avec `Path2D`, sans vidéo, séquence d’images ni modèle 3D à télécharger.

### 4. Chargement, rendu et poids des ressources

Voici les requêtes de scripts observées dans Chrome en local, en partant du haut de la page chinoise avec une fenêtre de `1440 × 900` pixels.

| Action | Nouveaux modules demandés | Déclencheur |
| --- | --- | --- |
| Ouverture de la page | `language.js`, `drive.js`, `perception.js` | La rubrique Expérience se trouve déjà dans la marge de préchargement de 400 px |
| Première activation du mode de perception | `scan.js` | Le script lance et mémorise l’initialisation |
| Quatre changements de mode supplémentaires | Aucun | L’image traitée est réutilisée |
| Défilement vers le pied de page | `moment.js` | Le bandeau des qualifications approche de la zone visible |

Le chargement et le dessin ont des déclencheurs distincts. Chaque canevas possède sa propre horloge. Dès que 0,1 % au moins de sa surface apparaît à l’écran et que le document est visible, la boucle `requestAnimationFrame` vise environ 30 rendus par seconde. Chaque pas est limité à 100 ms. À la reprise, l’horodatage précédent est réinitialisé pour éviter de rattraper le temps passé en arrière-plan. La cadence réelle dépend de l’appareil et de sa charge.

`ResizeObserver` adapte la résolution à la largeur affichée et à la densité de pixels de l’écran. Le facteur d’échelle est plafonné à 2 et la largeur du tampon à 1 700 pixels. Pour une scène de suivi affichée sur 600 pixels CSS avec une densité de 3×, le tampon mesure `1200 × 1020` pixels. Cela représente environ 56 % de pixels en moins par rapport à un tampon à 3×. La consommation énergétique nécessiterait une mesure distincte.

Les tailles des fichiers du site ont été mesurées fichier par fichier avec Node.js 24.24.0, avant et après compression gzip de niveau 9. Les totaux incluent tous les modules facultatifs et excluent le HTML, les images, les polices et les en-têtes HTTP. Le volume transféré dépend de la compression du serveur et du cache.

| JS / CSS | octets | gzip -9 (octets) |
| --- | ---: | ---: |
| [language.js](docs/assets/language.js) | 9 074 | 3 202 |
| [drive.js](docs/assets/drive.js) | 7 409 | 2 985 |
| [scan.js](docs/assets/scan.js) | 2 651 | 1 217 |
| [perception.js](docs/assets/perception.js) | 5 611 | 2 372 |
| [moment.js](docs/assets/moment.js) | 1 159 | 626 |
| **Σ JS** | **25 904** | **10 402** |
| [styles.css](docs/assets/styles.css) | 27 683 | 7 443 |
| [moment.css](docs/assets/moment.css) | 1 634 | 667 |
| [qualifications.css](docs/assets/qualifications.css) | 3 232 | 1 180 |
| **Σ CSS** | **32 549** | **9 290** |

Les ressources des pages CV se trouvent dans `docs/assets/resume/` et n’entrent pas dans le tableau ci-dessus : `resume.css`, `page.css`, les trois feuilles de langue et `resume.js` totalisent 23 270 octets bruts et 7 227 octets en gzip -9 ; les 15 sous-ensembles de polices pèsent 219 460 octets.

L’image WebP de montagne pèse 142 626 octets et porte l’attribut `fetchpriority="high"`. L’image du circuit utilise `loading="lazy"`, `srcset` et `sizes="90vw"`. Le navigateur choisit entre les versions de 720 et 1 440 pixels de large. La police du nom chinois ne contient que trois caractères et pèse 2 632 octets. Les licences des polices [Noto](docs/assets/fonts/pliu-noto-OFL.txt) et [Saira](docs/assets/fonts/pliu-saira-OFL.txt) sont incluses.

### 5. Mise en page adaptative, tactile et accessibilité

- **Composition.** Sur ordinateur, l’illustration reste visible à côté du parcours professionnel pendant le défilement. À 940 px de large ou moins, la section passe sur une colonne. Le format de la fenêtre, `svh` et les unités de conteneur `cqw` et `cqh` aident à placer la voiture sous le texte en portrait. Une bordure transparente uniforme de 4 px aligne la sélection de langue sur son cadre arrondi. Les libellés abrégés conservent leur nom accessible complet.
- **Bandeau défilant.** [moment.js](docs/assets/moment.js) duplique la liste et masque la copie aux technologies d’assistance. [moment.css](docs/assets/moment.css) décale les deux listes de la largeur d’une liste augmentée de l’espacement. La durée correspond à cette distance divisée par 38 px/s. Elle est recalculée au redimensionnement. Le bandeau occupe toute la largeur, sans bouton de pause. Le survol le suspend uniquement avec un dispositif de pointage précis compatible.
- **Réduction des animations.** Le site réagit aux changements de préférence du système. La couche animée de l’accueil s’efface, la scène de suivi se fige et le bandeau redevient une liste unique avec retour à la ligne.
- **Clavier et fonctionnement sans script.** Un lien d’évitement, un indicateur de focus visible, `aria-current` et un interrupteur dont l’état est explicite facilitent la navigation. Sans JavaScript, les trois CV, les liens de langue et les éléments natifs `details/summary` fonctionnent toujours. Le menu mobile et les animations programmées nécessitent les scripts.
- **WeChat.** Seule la page chinoise contient le bouton et la boîte de dialogue native `dialog`. Elle utilise `commandfor` et, à défaut, `showModal()`. L’aperçu et le téléchargement utilisent le même fichier PNG local, accessible publiquement.

<a id="fr-run"></a>

### 6. Lancer, vérifier et publier

Exécuter ces commandes à la racine du dépôt. La génération a été vérifiée avec Node.js 24.24.0. Python 3 sert uniquement à la prévisualisation locale.

```sh
node src/build.mjs
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Ouvrir la version [chinoise](http://127.0.0.1:8000/), [anglaise](http://127.0.0.1:8000/en/) ou [française](http://127.0.0.1:8000/fr/) en HTTP pour permettre le chargement dynamique des modules ES. Pour vérifier les tailles, utiliser un second terminal.

<details>
<summary>Reproduire les mesures JavaScript et CSS</summary>

```sh
node --input-type=module <<'JS'
import { readdirSync, readFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'

for (const ext of ['.js', '.css']) {
  let raw = 0, gzip = 0
  for (const file of readdirSync('docs/assets').filter(f => f.endsWith(ext))) {
    const bytes = readFileSync('docs/assets/' + file)
    const size = gzipSync(bytes, { level: 9 }).length
    console.log(file, bytes.length, size)
    raw += bytes.length
    gzip += size
  }
  console.log(ext, raw, gzip)
}
JS
```

</details>

| Modification | Fichiers et vérifications |
| --- | --- |
| CV ou chiffres clés | Mettre à jour les trois langues dans `src/content.mjs`. Vérifier les libellés longs en français et les retours à la ligne en chinois. |
| Navigation et interrupteur | Dans Safari, faire défiler et redimensionner plusieurs fois la fenêtre pour vérifier l’alignement du flou. Dans Chrome, vérifier la réfraction des deux commandes, le clavier et la réduction des animations. |
| Image d’accueil | Recaler le SVG dans `build.mjs`, les trajectoires et les points dans `drive.js`, puis le cadrage dans `styles.css`. |
| Code QR WeChat | Remplacer `docs/assets/wechat.png`, vérifier le lien décodé et le fichier téléchargé, puis contrôler l’absence du bouton en anglais et en français. |
| Pages CV | Synchroniser `resume/content/{zh-CN,en,fr}.json` et `output/pdf/` du projet CV vers `src/resume/` et `docs/assets/resume/files/`, régénérer les sous-ensembles de `docs/assets/resume/fonts/` puis relancer la génération. Vérifier le retour à la ligne du bouton de contact entre 320 et 390 px et l’aperçu d’impression sur une page A4. |
| Adresse du site ou langue supplémentaire | Vérifier `site`, les abréviations, la profondeur des dossiers, les URL canoniques et les liens `hreflang`. Tester les liens vers les sections. |

Après toute modification du code ou des ressources, relancer `node src/build.mjs` puis examiner `git diff -- docs` et `git diff --check`. Lors de cette vérification, deux générations successives ont produit des fichiers identiques. Les tests dans le navigateur ont aussi couvert les trois langues sans JavaScript, la première activation, les changements de mode répétés et l’indisponibilité simulée de WebGL 2.

GitHub Pages publie le dossier `/docs` de la branche `main` avec le fichier `.nojekyll`. Enregistrer ensemble le code source, les ressources et les pages HTML générées. Après publication, comparer les valeurs `?v=` en ligne et en local, puis vérifier le défilement tactile, le changement de langue, le clavier et la réduction des animations. Les captures du dossier `readme/` restent hors du site publié.

[Retour au choix de la langue](#languages)
