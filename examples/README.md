# 示例

这里收集了各类文件的小样例，用来体验「一览」的预览能力。

> 提示：Markdown、CSV、JSON、HTML、SVG 文件可以在工具栏切换「预览 / 源码」。

## 分类

| 目录 | 内容 |
| --- | --- |
| `documents/` | PDF、EPUB、Word、Excel、PPT、iWork（Pages / Numbers）、邮件（.eml，含 HTML 正文、内嵌图片与附件）；`ofd/` 子目录下有 10 个国产版式文档样例（3 个真实文档：全格式 doc、复杂排版、格式较全 pdf；以及按 GB/T 33190 生成的文字与字体、矢量路径、图像、模板页与图层、批注与印章、电子发票等能力验证样例），另有 GB/T 33190—2016 标准原文 PDF。OFD 可翻页 / 缩放 |
| `code/` | 按用途再分：`web/` 前端、`backend/` 服务端、`native/` 客户端与系统、`functional/` 函数式、`scripts/` 脚本、`data/` 数据库与接口、`config/` 配置文件，共 40 多种语言 |
| `text/` | Markdown、JSON / JSON Lines、CSV（逗号 / 分号，含引号内换行）、TSV、日志（应用日志 / 访问日志）、Diff、字幕（SRT / WebVTT）、LaTeX / BibTeX、无扩展名文件（CHANGELOG）、GBK 与 UTF-16 编码的文本 |
| `media/` | `images/`：PNG、JPEG、WebP、AVIF、GIF / APNG / WebP 动图、SVG、BMP、ICO、TIFF（.tif / .tiff）<br>`videos/`：MP4（H.264 / AV1）、M4V、MOV、WebM（VP9）<br>`audio/`：MP3、M4A、OGG、Opus、WAV、FLAC |
| `fonts/` | TTF（霞鹜文楷子集、Liberation Sans、Inter Bold）、可变字体（Roboto Flex，可拖动字重轴）、OTF（Inter Italic、Source Serif 4、Source Code Pro，CFF 轮廓）、WOFF、WOFF2、EOT、TTC 字体集合；均为 OFL 开源字体，许可见 `LICENSE-OFL.txt` |
| `archives/` | 常见压缩包：`.zip`、`.tar`、`.tar.gz`、`.tgz` 各收录一组小文件，按格式分别命名与分目录，解压后互不覆盖；另有单文件 `.gz`；点开后可在浏览器里解压浏览 |
| `misc/` | Jupyter 笔记本（.ipynb）、日历（.ics）、联系人（.vcf，虚构数据）、自签名演示证书（.pem / .der）、Keynote（.key）、漫画（.cbz） |

### OFD 标准能力 demo

`documents/ofd/` 下的 6 个英文文件由 `scripts/make-ofd-examples.mjs` 生成（`npm run examples:ofd` 可重建），每个覆盖一组 GB/T 33190 标准对象：

| 文件 | 覆盖的标准能力 |
| --- | --- |
| `text-and-fonts.ofd` | TextObject / TextCode、DeltaX 逐字定位、CTM 仿射变换、HScale、Size、FillColor、Font（系统回退与 FontFile 嵌入字体） |
| `vector-paths.ofd` | PathObject 的 S/M/L/Q/B/A/C 命令、填充 / 描边、LineWidth、DashPattern、DrawParam 继承、Boundary 裁剪 |
| `images.ofd` | MultiMedia / MediaFile、ImageObject + CTM 单位矩形变换、PNG / JPEG、Alpha 通道 |
| `template-and-layers.ofd` | TemplatePage / Template 引用、多 Layer、图层顺序、Visible |
| `annotations.ofd` | Document.xml 的 Annotations 引用、Annotation / Appearance、印章外观 ImageObject |
| `invoice.ofd` | 综合版式：表格路径、逐字定位文字、多资源、二维码与印章图片、多页 |

> 电子签章（SES）验签、JBIG2 编码等不在预览范围内，详见项目根 README 的 OFD 说明。

## 快捷键

- <kbd>⌘F</kbd> 查找，支持正则与区分大小写（PDF、Word、表格里也能用）
- <kbd>⌥Z</kbd> 切换自动换行
- <kbd>⌘B</kbd> 显示 / 隐藏侧边栏
- <kbd>⌘+</kbd> / <kbd>⌘−</kbd> 调整字号；在文档里是缩放

## 待办

- [x] 语法高亮
- [x] Markdown / CSV / JSON 预览
- [x] PDF / EPUB / Office 预览
- [ ] 更多示例

```js
// 代码块同样会高亮
const greet = (name) => `你好，${name}！`;
console.log(greet('世界'));
```
