/**
 * 按 GB/T 33190（OFD）标准能力生成 examples/documents/ofd/ 下的 demo 文档。
 * 每个文件覆盖一组标准对象类型，用来检验阅读器对文字、图形、图像、模板页、
 * 图层、资源、批注与嵌入字体的还原能力。零额外依赖：只用 JSZip + Node 内置模块。
 *
 * 用法：npm run examples:ofd
 * 只写下面 DEMOS 里列出的英文文件名，用户放入的中文样例不会被覆盖。
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { deflateSync } from 'node:zlib';
import JSZip from 'jszip';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(root, 'examples/documents/ofd');
const NS = 'http://www.ofdspec.org/2016';

/* ------------------------------ XML 小工具 ------------------------------ */
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c]);
const attrs = (a) => Object.entries(a)
  .filter(([, v]) => v !== undefined && v !== null && v !== '')
  .map(([k, v]) => ` ${k}="${esc(v)}"`).join('');
const E = (name, a = {}) => `<ofd:${name}${attrs(a)}/>`;
const N = (name, a = {}, inner = '') => `<ofd:${name}${attrs(a)}>${inner}</ofd:${name}>`;
const xml = (body) => `<?xml version="1.0" encoding="UTF-8"?>${body}`;
const rootXml = (name, inner, a = {}) => xml(`<ofd:${name} xmlns:ofd="${NS}"${attrs(a)}>${inner}</ofd:${name}>`);

let seq = 100;
const nextId = () => String(++seq);

/** TextObject：可选 DeltaX 逐字定位、CTM 仿射变换、HScale 横向缩放 */
function text(s, o = {}) {
  const { x = 18, y = 40, w = 174, size = 4, font = 1, fill = '20 30 45', ctm, hscale, weight, advance } = o;
  const a = { ID: nextId(), Boundary: `${x} ${y} ${w} ${Math.max(size * 1.8, 5)}`, Font: font, Size: size };
  if (ctm) a.CTM = ctm;
  if (hscale) a.HScale = hscale;
  if (weight) a.Weight = weight;
  const chars = Array.from(s);
  const dx = advance === true
    ? chars.map((ch) => (/[\u3400-\u9fff]/.test(ch) ? size : size * 0.55).toFixed(2)).join(' ')
    : (typeof advance === 'string' ? advance : null);
  const code = N('TextCode', { X: 0, Y: size, DeltaX: dx }, esc(s));
  return N('TextObject', a, E('FillColor', { Value: fill }) + code);
}

/** 生成器沿用 SVG 习惯写 Z(闭合)/C(三次贝塞尔)；OFD 标准里对应 C(闭合)/B(贝塞尔) */
const ofdPath = (d) => d.replace(/\bZ\b/g, 'C').replace(/\bC(?=\s*-?[\d.])/g, 'B');

/** PathObject：AbbreviatedData 支持 S/M/L/Q/B/A/C，可指定 DrawParam */
function path(d, o = {}) {
  const { x = 18, y = 40, w = 174, h = 30, fill, stroke, lineWidth = 0.4, drawParam, ctm } = o;
  const a = { ID: nextId(), Boundary: `${x} ${y} ${w} ${h}`, Fill: fill ? 'true' : 'false', Stroke: stroke === false ? 'false' : 'true' };
  if (lineWidth) a.LineWidth = lineWidth;
  if (drawParam) a.DrawParam = drawParam;
  if (ctm) a.CTM = ctm;
  const inner = (fill ? E('FillColor', { Value: fill }) : '')
    + (stroke !== false ? E('StrokeColor', { Value: typeof stroke === 'string' ? stroke : '30 60 120' }) : '')
    + N('AbbreviatedData', {}, ofdPath(d));
  return N('PathObject', a, inner);
}

/** ImageObject 按 OFD 标准绘制单位矩形，实际尺寸由 CTM 缩放；Boundary 只给位置 */
const image = (resId, o = {}) => {
  let ctm = `${o.w} 0 0 ${o.h} 0 0`;
  if (o.ctm) {
    const [a, b, c, d, e = 0, f = 0] = o.ctm.split(/\s+/).map(Number);
    ctm = [a * o.w, b * o.w, c * o.h, d * o.h, e, f].join(' ');
  }
  return E('ImageObject', {
    ID: nextId(), ResourceID: resId, Boundary: `${o.x} ${o.y} ${o.w} ${o.h}`, CTM: ctm,
  });
};

/* ------------------------------ PNG 资源（不依赖图像库） ------------------------------ */
const CRC = (() => {
  const table = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c;
  }
  return table;
})();
function crc32(buf) {
  let c = -1;
  for (const b of buf) c = CRC[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ -1) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}
function png(w, h, pixel) {
  const raw = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) {
    const row = y * (w * 4 + 1);
    raw[row] = 0; // filter: none
    for (let x = 0; x < w; x++) {
      const [r, g, b, a] = pixel(x, y);
      const p = row + 1 + x * 4;
      raw[p] = r; raw[p + 1] = g; raw[p + 2] = b; raw[p + 3] = a;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; ihdr[9] = 6; // 8bit RGBA
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}
const gradientPng = () => png(180, 90, (x, y) => [
  Math.round(30 + 200 * x / 180), Math.round(70 + 150 * y / 90), Math.round(220 - 100 * x / 180), 255,
]);
const alphaPng = () => png(96, 96, (x, y) => {
  const d = Math.hypot(x - 48, y - 48);
  return d < 40 ? [30, 110, 200, Math.round(210 * (1 - d / 80))] : [255, 255, 255, 0];
});
const sealPng = () => png(128, 128, (x, y) => {
  const d = Math.hypot(x - 64, y - 64);
  const ring = d < 60 && d > 54;
  const inner = d < 17;
  const star = d < 43 && d > 37 && (x + y) % 14 < 7;
  return ring || inner || star ? [198, 32, 43, 255] : [255, 255, 255, 0];
});
const qrPng = () => png(96, 96, (x, y) => {
  const gx = Math.floor(x / 8), gy = Math.floor(y / 8);
  const finder = (gx < 3 && gy < 3) || (gx > 8 && gy < 3) || (gx < 3 && gy > 8);
  const on = finder ? (gx % 2 === 0 || gy % 2 === 0) : (gx * 7 + gy * 11 + (gx * gy) % 5) % 3 === 0;
  return on ? [18, 26, 38, 255] : [255, 255, 255, 255];
});

/* ------------------------------ OFD 容器 ------------------------------ */
/** 统一的模板页：页眉、分隔线与页脚 */
function templatePage(label) {
  return rootXml('Page', N('Content', {}, N('Layer', { ID: nextId(), Type: 'Background' },
    text(`OFD 标准能力示例  /  ${label}`, { x: 18, y: 16, size: 3, fill: '22 110 95' })
    + path('M 0 0.5 L 174 0.5', { x: 18, y: 27, w: 174, h: 1, stroke: '22 110 95', lineWidth: 0.4 })
    + text('GB/T 33190-2016  ·  全部内容在本机浏览器渲染', { x: 18, y: 280, size: 2.8, fill: '100 115 130' }))));
}

/** pages: 每项是一个 Content 内部字符串，或 { layers: [{ attrs, content }] } */
async function buildOfd({ name, title, docId, pages, resources = {}, extraFonts = '', annotations = null, templateLabel = 'OFD' }) {
  seq = 100;
  const zip = new JSZip();
  const media = Object.keys(resources).map((file, i) => ({
    id: String(10 + i), file,
    format: /jpe?g$/i.test(file) ? 'JPEG' : 'PNG',
  }));

  zip.file('OFD.xml', rootXml('OFD', N('DocBody', {},
    N('DocInfo', {},
      N('DocID', {}, docId) + N('Title', {}, esc(title))
      + N('Creator', {}, '一览 OFD demo generator') + N('CreationDate', {}, '2026-11-30'))
    + N('DocRoot', {}, 'Doc_0/Document.xml')), { Version: '1.0', DocType: 'OFD' }));

  const common = N('CommonData', {},
    N('MaxUnitID', {}, '999')
    + N('PageArea', {}, N('PhysicalBox', {}, '0 0 210 297'))
    + N('PublicRes', {}, 'PublicRes.xml')
    + E('TemplatePage', { ID: '10', BaseLoc: 'Tpl/Content.xml' }));
  const pagesXml = N('Pages', {}, pages.map((_, i) => E('Page', { ID: String(100 + i * 10), BaseLoc: `Pages/${i + 1}.xml` })).join(''));
  zip.file('Doc_0/Document.xml', rootXml('Document', common + pagesXml
    + (annotations ? N('Annotations', {}, 'Annots/Annotations.xml') : '')));

  const fonts = N('Fonts', {},
    E('Font', { ID: '1', FontName: 'SimSun', FamilyName: '宋体' })
    + E('Font', { ID: '2', FontName: 'Arial', FamilyName: 'Arial' })
    + extraFonts);
  const drawParams = N('DrawParams', {},
    N('DrawParam', { ID: '2', LineWidth: '0.4' }, E('StrokeColor', { Value: '22 110 95' }))
    + N('DrawParam', { ID: '3', LineWidth: '0.6' }, N('DashPattern', {}, '2 1') + E('StrokeColor', { Value: '180 60 50' }))
    + N('DrawParam', { ID: '4', LineWidth: '1.2' }, E('StrokeColor', { Value: '30 60 120' })));
  const multiMedias = N('MultiMedias', {}, media.map((m) => N('MultiMedia', { ID: m.id, Type: 'Image', Format: m.format },
    N('MediaFile', {}, m.file))).join(''));
  zip.file('Doc_0/PublicRes.xml', rootXml('Res', fonts + drawParams + multiMedias, { BaseLoc: 'Res' }));

  pages.forEach((p, i) => {
    const layers = typeof p === 'string'
      ? N('Layer', { ID: nextId(), Type: 'Body' }, p)
      : p.layers.map((l) => N('Layer', { ID: nextId(), ...l.attrs }, l.content)).join('');
    zip.file(`Doc_0/Pages/${i + 1}.xml`, rootXml('Page',
      E('Template', { TemplateID: '10' }) + N('Content', {}, layers)));
  });
  zip.file('Doc_0/Tpl/Content.xml', templatePage(templateLabel));
  for (const [file, buf] of Object.entries(resources)) zip.file(`Doc_0/Res/${file}`, buf);
  if (annotations) zip.file('Doc_0/Annots/Annotations.xml', rootXml('Annotations', annotations));

  const buf = await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE', compressionOptions: { level: 9 } });
  await writeFile(join(OUT, name), buf);
  console.log(`  ${name.padEnd(30)} ${(buf.length / 1024).toFixed(1)} KB`);
  return buf.length;
}

/* ------------------------------ 6 个 demo ------------------------------ */
async function main() {
  await mkdir(OUT, { recursive: true });
  const photo = await readFile(join(root, 'examples/media/images/sunset-small.jpeg'));
  const embedded = await readFile(join(root, 'examples/fonts/Inter-Bold.ttf'));
  const gradient = gradientPng();
  const alpha = alphaPng();
  const seal = sealPng();
  const qr = qrPng();
  console.log('生成 OFD 标准能力 demo：');

  // 1. 文字与字体：TextCode / DeltaX / CTM / HScale / Size / 颜色 / 嵌入字体
  await buildOfd({
    name: 'text-and-fonts.ofd', title: '文字与字体', docId: 'ofd-demo-text',
    templateLabel: '文字与字体',
    resources: { 'Inter-Bold.ttf': embedded },
    extraFonts: N('Font', { ID: '3', FontName: 'InterBold', FamilyName: 'Inter Bold' }, N('FontFile', {}, 'Inter-Bold.ttf')),
    pages: [
      text('文字与字体 / Text & Fonts', { y: 42, size: 8, fill: '22 110 95', advance: true })
      + text('TextCode 显式字距 DeltaX：中文等宽、英文按比例推进', { y: 62, size: 4, advance: true })
      + text('CTM 仿射变换：旋转与平移同一段文字', { y: 82, size: 4, ctm: '0.966 0.259 -0.259 0.966 4 0', fill: '150 60 50' })
      + text('HScale 横向压缩 0.8 的同一行文字', { y: 102, size: 5, hscale: '0.8' })
      + text('Size 字号 12mm 的大标题', { y: 124, size: 12, fill: '30 60 120' })
      + text('内嵌字体示例（Inter Bold 由 FontFile 加载）', { y: 158, size: 3.6 })
      + text('Embedded font: Inter Bold via FontFace', { y: 172, size: 5, font: 3, fill: '198 32 43' })
      + text('颜色：RGB / 灰度 / 不同字重的文字', { y: 200, size: 4, fill: '90 90 90', weight: '700' }),
      [2, 3, 4, 5, 6, 8, 10].map((s, i) => text(`字号 ${s} mm  ·  Size ${s}`, { y: 44 + i * 17, size: s, fill: i % 2 ? '20 30 45' : '22 110 95' })).join('')
      + text('逐字定位：按 DeltaX 逐字推进的中文', { y: 176, size: 4, advance: true })
      + text('CTM 缩放 1.4 倍', { y: 204, size: 5, ctm: '1.4 0 0 1.4 0 0', fill: '150 60 50' }),
    ],
  });

  // 2. 矢量图形：路径命令 / 填充描边 / 虚线 / DrawParam / 裁剪
  await buildOfd({
    name: 'vector-paths.ofd', title: '矢量图形与绘图参数', docId: 'ofd-demo-paths',
    templateLabel: '矢量图形',
    pages: [
      text('路径命令 M / L / C / Q / B / A / S / Z', { y: 40, size: 5, fill: '22 110 95' })
      + text('直线与折线（M / L）', { y: 56, size: 3 })
      + path('M 0 0 L 60 0 L 60 16 L 0 16 Z', { y: 62, w: 60, h: 16, fill: '230 240 255', stroke: '30 60 120' })
      + text('三次贝塞尔 C 与二次曲线 Q', { y: 88, size: 3 })
      + path('M 0 18 C 20 -6 40 42 60 18 Q 90 0 120 18', { y: 94, w: 120, h: 40, fill: null, stroke: '198 32 43', lineWidth: 0.8 })
      + text('B 命令与椭圆弧 A', { y: 142, size: 3 })
      + path('M 0 20 B 20 0 40 40 60 20 A 20 12 0 0 1 100 20', { y: 148, w: 110, h: 40, fill: null, stroke: '22 110 95', lineWidth: 0.8 })
      + text('填充 + 描边 + 圆角（S / Z）', { y: 196, size: 3 })
      + path('M 8 0 L 62 0 C 68 0 70 6 70 16 L 70 34 L 8 34 Z', { y: 202, w: 78, h: 34, fill: '255 240 220', stroke: '180 100 30' }),
      text('DrawParam 继承 / 虚线 DashPattern / 线宽', { y: 40, size: 5, fill: '22 110 95' })
      + path('M 0 0 L 160 0', { y: 58, w: 160, h: 4, stroke: false, lineWidth: 0.4, drawParam: '2' })
      + path('M 0 0 L 160 0', { y: 74, w: 160, h: 4, stroke: false, lineWidth: 0.6, drawParam: '3' })
      + path('M 0 0 L 160 0', { y: 90, w: 160, h: 4, stroke: false, lineWidth: 1.2, drawParam: '4' })
      + text('颜色：RGB / 灰度 / 半透明填充', { y: 112, size: 3 })
      + path('M 0 0 L 40 0 L 40 24 L 0 24 Z', { y: 120, w: 40, h: 24, fill: '30 60 120', stroke: false })
      + path('M 0 0 L 40 0 L 40 24 L 0 24 Z', { x: 60, y: 120, w: 40, h: 24, fill: '22 110 95', stroke: false })
      + path('M 0 0 L 40 0 L 40 24 L 0 24 Z', { x: 120, y: 120, w: 40, h: 24, fill: '198 32 43', stroke: false })
      + text('Boundary 裁剪：超出边界的路径被裁掉', { y: 160, size: 3 })
      + path('M -10 10 L 80 10 L 80 40 Z', { y: 168, w: 40, h: 26, fill: '230 240 255', stroke: '30 60 120' })
      + text('CTM 变换的图形', { y: 208, size: 3 })
      + path('M 0 0 L 40 0 L 40 24 L 0 24 Z', { y: 216, w: 40, h: 24, fill: null, stroke: '150 60 50', ctm: '1 0.2 -0.2 1 6 0' }),
    ],
  });

  // 3. 图像：MultiMedia / MediaFile / ImageObject / PNG / JPEG / Alpha / CTM
  await buildOfd({
    name: 'images.ofd', title: '图像资源', docId: 'ofd-demo-images',
    templateLabel: '图像资源',
    resources: { 'gradient.png': gradient, 'photo.jpeg': photo, 'alpha.png': alpha },
    pages: [
      text('图像对象 ImageObject + MultiMedia 资源', { y: 40, size: 5, fill: '22 110 95' })
      + text('PNG 渐变（程序生成，无外部依赖）', { y: 58, size: 3 })
      + image('10', { x: 18, y: 64, w: 90, h: 45 })
      + text('JPEG 照片（复用站点示例图片）', { x: 112, y: 58, w: 80, size: 3 })
      + image('11', { x: 112, y: 64, w: 72, h: 45 })
      + text('带 Alpha 通道的 PNG', { y: 126, size: 3 })
      + image('12', { x: 18, y: 132, w: 60, h: 60 })
      + text('CTM 变换后的图片', { x: 100, y: 126, w: 92, size: 3 })
      + image('10', { x: 100, y: 132, w: 72, h: 36, ctm: '0.94 0.34 -0.34 0.94 8 0' })
      + text('图片与文字混排：版式文档里图像按 Boundary 定位', { y: 208, size: 3.6 }),
      text('同一资源在页面里多次引用', { y: 40, size: 5, fill: '22 110 95' })
      + image('10', { x: 18, y: 52, w: 54, h: 27 })
      + image('10', { x: 78, y: 52, w: 54, h: 27 })
      + image('10', { x: 138, y: 52, w: 54, h: 27 })
      + image('11', { x: 18, y: 92, w: 78, h: 49 })
      + image('12', { x: 108, y: 92, w: 78, h: 78 })
      + text('资源 ID 由 PublicRes.xml 的 MultiMedia 声明，MediaFile 指向 Doc_0/Res 下的文件', { y: 182, size: 3.4 }),
    ],
  });

  // 4. 模板页与图层：TemplatePage / Template / 多 Layer / Visible
  await buildOfd({
    name: 'template-and-layers.ofd', title: '模板页与图层', docId: 'ofd-demo-layers',
    templateLabel: '模板页与图层',
    resources: { 'gradient.png': gradient },
    pages: [
      {
        layers: [
          { attrs: { Type: 'Background' }, content: path('M 0 0 L 174 0 L 174 60 L 0 60 Z', { x: 18, y: 46, w: 174, h: 60, fill: '235 245 242', stroke: false }) },
          { attrs: { Type: 'Body' }, content: text('模板页 TemplatePage 提供页眉 / 页脚 / 底纹', { y: 40, size: 5, fill: '22 110 95' })
            + text('背景图层：浅绿色底纹（Layer Type=Background）', { y: 56, size: 3.6 })
            + text('正文图层：文字绘制在背景之上（Layer Type=Body）', { y: 70, size: 3.6 })
            + text('两个图层按文档顺序叠加', { y: 84, size: 3.6 }) },
          { attrs: { Type: 'Foreground' }, content: path('M 0 0 L 40 0 L 40 20 L 0 20 Z', { x: 140, y: 54, w: 40, h: 20, fill: null, stroke: '198 32 43', lineWidth: 0.8 })
            + text('前景图层', { x: 142, y: 58, w: 36, size: 2.6, fill: '198 32 43' }) },
        ],
      },
      {
        layers: [
          { attrs: { Type: 'Background', Visible: 'true' }, content: image('10', { x: 18, y: 46, w: 174, h: 87 }) },
          { attrs: { Type: 'Body', Visible: 'true' }, content: text('Visible=true 的图层', { y: 44, size: 4, fill: '22 110 95' })
            + text('图层可见性、顺序与 Template 引用均由标准定义', { y: 142, size: 3.6 }) },
          { attrs: { Type: 'Body', Visible: 'false' }, content: text('Visible=false 的图层（检验阅读器是否遵循可见性）', { y: 170, size: 4, fill: '198 32 43' }) },
        ],
      },
    ],
  });

  // 5. 批注与印章外观：Annotations.xml / Annotation / Appearance + 页面印章图像
  await buildOfd({
    name: 'annotations.ofd', title: '批注与印章外观', docId: 'ofd-demo-annotations',
    templateLabel: '批注与印章',
    resources: { 'seal.png': seal },
    annotations: N('Annotation', { ID: '700', Type: 'Stamp', Creator: '一览', Subtype: 'Stamp' },
      N('Appearance', { Boundary: '120 190 40 40' },
        text('示例批注', { x: 122, y: 196, w: 36, size: 2.6, fill: '198 32 43' }))),
    pages: [
      text('批注 Annotations.xml 与印章外观', { y: 40, size: 5, fill: '22 110 95' })
      + text('Document.xml 通过 Annotations 引用 Annots/Annotations.xml', { y: 58, size: 3.4 })
      + text('页面上的印章由 ImageObject 引用 PNG 资源，按 Boundary 定位', { y: 72, size: 3.4 })
      + path('M 0 0 L 174 0 M 0 30 L 174 30 M 0 60 L 174 60', { y: 96, w: 174, h: 60, fill: null, stroke: '200 210 220', lineWidth: 0.3 })
      + text('落款单位：一览示例文档生成脚本', { y: 168, size: 4 })
      + image('10', { x: 118, y: 176, w: 48, h: 48 })
      + text('注：电子签章（SES）验签不属于预览范围，这里演示的是印章外观', { y: 238, size: 3, fill: '100 115 130' }),
      text('第二页继续演示批注结构', { y: 44, size: 5, fill: '22 110 95' })
      + text('批注文件里可以包含 Annotation / Appearance / StampAnnot 等标准元素', { y: 64, size: 3.4 })
      + image('10', { x: 18, y: 96, w: 42, h: 42, ctm: '0.94 0.34 -0.34 0.94 8 0' }),
    ],
  });

  // 6. 综合：电子发票版式（表格路径 + 逐字定位文字 + 二维码 + 印章 + 多页）
  await buildOfd({
    name: 'invoice.ofd', title: '电子发票版式（综合）', docId: 'ofd-demo-invoice',
    templateLabel: '电子发票（示例）',
    resources: { 'qr.png': qr, 'seal.png': seal },
    pages: [
      text('电子发票（演示用，非真实票据）', { y: 40, size: 7, fill: '22 110 95', advance: true })
      + text('发票代码 144000000000    发票号码 00000001', { y: 60, size: 3.4, advance: true })
      + path('M 0 0 L 174 0 L 174 70 L 0 70 Z M 0 24 L 174 24 M 0 48 L 174 48 M 60 0 L 60 70',
        { y: 72, w: 174, h: 70, fill: null, stroke: '30 60 120', lineWidth: 0.5 })
      + text('购买方', { x: 20, y: 80, w: 38, size: 3.2 })
      + text('名称：一览示例科技有限公司', { x: 62, y: 80, w: 128, size: 3.2 })
      + text('纳税人识别号：91440300MA00000000', { x: 20, y: 104, w: 170, size: 3.2 })
      + text('销售方', { x: 20, y: 128, w: 38, size: 3.2 })
      + text('名称：开源组件演示商店', { x: 62, y: 128, w: 128, size: 3.2 })
      + path('M 0 0 L 174 0 L 174 34 L 0 34 Z M 0 17 L 174 17 M 40 0 L 40 34 M 110 0 L 110 34',
        { y: 152, w: 174, h: 34, fill: null, stroke: '30 60 120', lineWidth: 0.5 })
      + text('项目', { x: 20, y: 158, w: 20, size: 3 })
      + text('规格 / 数量', { x: 42, y: 158, w: 66, size: 3 })
      + text('金额', { x: 112, y: 158, w: 60, size: 3 })
      + text('OFD 预览服务', { x: 20, y: 175, w: 20, size: 3 })
      + text('标准能力示例 / 1 项', { x: 42, y: 175, w: 66, size: 3 })
      + text('￥ 0.00', { x: 112, y: 175, w: 60, size: 3 })
      + image('10', { x: 18, y: 200, w: 40, h: 40 })
      + text('二维码（程序生成的占位图）', { x: 64, y: 206, w: 90, size: 3 })
      + image('11', { x: 132, y: 198, w: 50, h: 50 })
      + text('开票日期：2026-11-30    开票人：demo', { y: 254, size: 3.2 }),
      text('明细页 / 第二页', { y: 42, size: 6, fill: '22 110 95' })
      + path('M 0 0 L 174 0 L 174 96 L 0 96 Z M 0 24 L 174 24 M 0 48 L 174 48 M 0 72 L 174 72 M 88 0 L 88 96',
        { y: 60, w: 174, h: 96, fill: null, stroke: '30 60 120', lineWidth: 0.5 })
      + text('序号', { x: 20, y: 66, w: 66, size: 3.2 })
      + text('说明', { x: 90, y: 66, w: 100, size: 3.2 })
      + text('1', { x: 20, y: 90, w: 66, size: 3 })
      + text('文字与字体能力', { x: 90, y: 90, w: 100, size: 3 })
      + text('2', { x: 20, y: 114, w: 66, size: 3 })
      + text('矢量路径与绘图参数', { x: 90, y: 114, w: 100, size: 3 })
      + text('3', { x: 20, y: 138, w: 66, size: 3 })
      + text('图像、模板页与图层', { x: 90, y: 138, w: 100, size: 3 })
      + text('以上均为演示生成的占位内容，不构成任何真实票据。', { y: 172, size: 3, fill: '100 115 130' }),
    ],
  });
  console.log('完成。可运行 npm run examples 更新清单。');
}

main().catch((err) => { console.error(err); process.exit(1); });
