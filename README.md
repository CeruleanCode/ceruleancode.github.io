# CeruleanCode 官网

CeruleanCode 组织的静态介绍站，使用 [Astro](https://astro.build/) 构建，视觉规范参照 Apple 式排版，但配色收敛为黑与白（不使用蓝色强调色）。中英双语，纯静态输出，无前端框架、无追踪脚本。

## 页面

| 路径 | 内容 |
| --- | --- |
| `/` | 首页：定位宣言、旗舰项目 PiliPlus-Next、在维护项目网格（3 张）、组织简介、取舍宣言 |
| `/projects/` | 全部项目列表 + 内部实验说明 + 开源入口 |
| `/about/` | 组织档案（名称、地点、方式、授权、联系）与四段说明 |
| `/en/` `/en/projects/` `/en/about/` | 以上三页的英文版本 |

右上角的语言按钮在每个页面互相跳转（`/` ↔ `/en/`、`/projects/` ↔ `/en/projects/`）。

## 命令

```bash
npm install      # 首次安装依赖
npm run dev      # 本地开发，默认 http://localhost:4321
npm run build    # 产物输出到 dist/
npm run preview  # 预览构建产物
```

## 目录

```
src/
  components/
    GlobalNav.astro       顶部导航（含语言切换）
    SiteFooter.astro      页脚
    pages/                Home / ProjectsPage / AboutPage，各接收 lang 参数
  layouts/        Base.astro（head、字体、导航、页脚、滚动淡入脚本）
  pages/          index.astro、projects.astro、about.astro（中文薄壳）
                  en/index.astro、en/projects.astro、en/about.astro（英文薄壳）
  i18n/           content.ts（zh / en 全部界面文案）
  data/           projects.ts（组织信息与项目清单）
  styles/         tokens.css（黑白变量）、base.css（排版与版式）
public/           favicon.png、apple-touch-icon.png、og-image.png、robots.txt
assets/           org-avatar.jpg（组织图标原图，1024×1024）与 make-icons.py（图标生成脚本）
```

## 改文案

- 界面文案：`src/i18n/content.ts`。`const zh` 是基准字典，`export type Dict = typeof zh` 把它固定成类型，`const en: Dict` 因此缺字段会直接在构建时失败。
- 项目清单与项目文案：`src/data/projects.ts` 的 `projects` 数组，每个项目带 `zh` / `en` 两套 `{ tagline, description, details, tags }`。首页、项目页、页脚会同步变化。
  - `featured: true` 的项目会作为首页暗色旗舰 tile；缺省取数组第一项。
  - `archived: true` 的项目不出现在首页网格与项目页主列表，而是进项目页底部「已归档」区块。
  - 首页网格只渲染 `maintained`（非归档项目），项目页主列表同理。
- 页面结构：`src/components/pages/*.astro` 是真正的模板；`src/pages/**` 下的六个文件只是传 `lang` 的薄壳。

## 加语言

1. 在 `src/i18n/content.ts` 加第三份字典（`const ja: Dict = {...}`），并扩展 `Lang` 与 `content`。
2. `localePrefix` 里加上该语言的前缀（如 `/ja`），`otherLang` 按需扩展。
3. 复制 `src/pages/en/` 三个薄壳到新目录，改成对应的 `lang`。
4. `GlobalNav.astro` 的语言按钮目前是两个语言互切，三种以上需要改成下拉。

## 图标

组织图标原图是 `assets/org-avatar.jpg`，派生产物由脚本生成：

```bash
python assets/make-icons.py   # 需要 Pillow
```

产出五个文件：`public/favicon.png`（96×96，裁到帽子与面部）、`public/apple-touch-icon.png`（180×180，整图交给 iOS 自己圆角）、`public/avatar.png`（256×256，圆形透明底，用于关于页首屏）、`public/avatar-mark.png`（192×192，同样是面部裁切，用于导航与页脚的 26px 小图标）、`public/og-image.png`（1200×630，黑底 + 圆形头像 + 字标，用于链接预览）。og:image 与 twitter:image 只在设置了 `SITE_URL` 时输出，因为它们必须是绝对地址。

## 设计约定

- 只用一个强调色：黑（`--ink #1d1d1f`）；分层靠表面色变化（`#fff` / `#f5f5f7` / `#272729` / `#000`）与导航的 `backdrop-filter`，不用渐变、不给卡片加阴影。
- 字号层级来自 tokens：正文 17px/1.47，hero 56px/1.07，字重只用 300/400/600/700。
- 全幅色块之间不加圆角，卡片 18px、按钮胶囊 9999px。
- 页面上唯一的彩色元素是组织头像：导航与页脚的 26px 小图标用面部裁切版（`avatar-mark.png`），关于页首屏的 88px 圆图用整图版（`avatar.png`）；除此之外不引入任何彩色强调色。

## 部署

线上地址：<https://ceruleancode.github.io/>（源码仓库 <https://github.com/CeruleanCode/ceruleancode.github.io>，公开）。

推送 `main` 即触发 `.github/workflows/deploy.yml`：`npm ci` → `npm run build`（构建时注入 `SITE_URL=https://ceruleancode.github.io`）→ `upload-pages-artifact` → `deploy-pages`。仓库的 Pages 发布来源已设为 GitHub Actions（不是分支直出），所以不需要提交 `dist/`。

`dist/` 是纯静态产物，也可以直接放到任何静态托管（Cloudflare Pages、Vercel、Netlify、对象存储）。

站点链接全部以根路径 `/` 开头，因此需要部署在域名根目录下。本地部署时设置环境变量 `SITE_URL=https://你的域名`，构建产物才会写入 canonical、og:url 与 zh/en 的 hreflang 互指；不设置时这些标签不输出，不会出现指向错误域名的链接。

```bash
SITE_URL=https://example.com npm run build
```

## 授权

站点代码本身不设统一开源协议；站内提到的各个项目按其仓库声明的许可发布（如 PiliPlus-Next 为 GPL-3.0）。
