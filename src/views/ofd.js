/**
 * OFD（GB/T 33190）预览：只做分页 / 缩放 / 路由这一层，解析与绘制交给开源组件
 * @ofdjs/viewer（MIT，vendor/ofd/ofdjs.js，Canvas 2D 渲染，pdf.js 风格 API）。
 * 组件按需加载，不进入首屏；文件字节始终留在本机浏览器里。
 */
import { el } from '../util.js';

let modPromise = null;
const loadOfd = () => (modPromise ||= import('../../vendor/ofd/ofdjs.js').catch((err) => {
  modPromise = null;
  throw new Error(`OFD 渲染组件加载失败：${err?.message || err}`);
}));

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

/** 渲染器入口：签名与 docviewers.js 里的其它渲染器一致 */
export async function renderOfd(host, src, ctx) {
  const { getDocument } = await loadOfd();
  const doc = await getDocument(src.blob);
  const total = doc.numPages;
  if (!total) throw new Error('这个 OFD 里没有可显示的页面');

  const wrap = el('div', 'ofd');
  const stage = el('div', 'ofd-stage');
  const canvas = el('canvas', 'ofd-page');
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', 'OFD 页面');
  const bar = el('div', 'ofd-bar');
  const prev = el('button', 'btn', '‹ 上一页');
  const next = el('button', 'btn', '下一页 ›');
  prev.type = next.type = 'button';
  const label = el('span', 'ofd-label');
  const range = el('input', 'ofd-range');
  range.type = 'range';
  range.min = '1';
  range.max = String(total);
  const zoomOut = el('button', 'icon-btn text-btn', 'A−');
  const zoomIn = el('button', 'icon-btn text-btn', 'A+');
  zoomOut.type = zoomIn.type = 'button';
  zoomOut.title = '缩小';
  zoomIn.title = '放大';
  const zoomLabel = el('span', 'ofd-zoom');
  bar.append(prev, label, range, next, zoomOut, zoomLabel, zoomIn);
  const warn = el('span', 'ofd-warn');
  warn.hidden = true;
  bar.appendChild(warn);
  wrap.append(stage, bar);
  host.replaceChildren(wrap);

  const pages = new Map();
  let cur = -1;
  let zoom = 1;
  let alive = true;
  let task = null;
  let seq = 0;
  let chain = Promise.resolve();

  const report = () => {
    label.textContent = `${cur + 1} / ${total}`;
    range.value = String(cur + 1);
    prev.disabled = cur === 0;
    next.disabled = cur === total - 1;
    zoomLabel.textContent = `${Math.round(zoom * 100)}%`;
    // 兼容提示会在逐页渲染时累积，每次刷新工具条时重新读取
    const diagnostics = Array.isArray(doc.diagnostics) ? doc.diagnostics : [];
    warn.hidden = !diagnostics.length;
    if (diagnostics.length) {
      warn.textContent = `⚠ ${diagnostics.length} 项兼容提示`;
      warn.title = diagnostics.slice(0, 10).map((d) => d?.message || d?.code || String(d)).join('\n');
    }
    ctx.status(`第 ${cur + 1} / ${total} 页  ·  ${Math.round(zoom * 100)}%${diagnostics.length ? '  ·  部分内容可能未完全还原' : ''}`);
  };

  /** 逐个绘制：同一 canvas 只能有一个渲染任务，串行执行并跳过过期的请求 */
  const draw = async (i) => {
    if (!alive) return;
    cur = i;
    report();
    if (task) {
      const prev = task;
      task = null;
      try { prev.cancel(); } catch { /* 已完成 */ }
      try { await prev.promise; } catch { /* AbortError */ }
    }
    if (!alive) return;
    const page = pages.get(i) || await doc.getPage(i + 1);
    if (!alive) return;
    pages.set(i, page);
    const base = page.getViewport({ scale: 1 });
    const fit = clamp((stage.clientWidth - 32) / (base.width || 1), 0.2, 2);
    const viewport = page.getViewport({ scale: fit * zoom });
    stage.replaceChildren(canvas);
    const context = canvas.getContext('2d');
    context.clearRect(0, 0, canvas.width, canvas.height);
    const renderTask = page.render({
      canvasContext: context,
      viewport,
      pixelRatio: Math.min(window.devicePixelRatio || 1, 2),
    });
    task = renderTask;
    try {
      await renderTask.promise;
    } catch (err) {
      if (err?.name === 'AbortError' || !alive) return;
      throw err;
    }
    if (!alive || cur !== i) return;
    stage.scrollTop = 0;
    ctx.onPosition(i ? String(i + 1) : null);
  };

  const show = (i, force = false) => {
    i = clamp(i, 0, total - 1);
    if (i === cur && !force) return chain;
    const my = ++seq;
    // 排队执行，队列里只运行最后一次请求，避免快速翻页 / 缩放时并发渲染
    chain = chain.then(
      () => (my === seq ? draw(i) : undefined),
      () => (my === seq ? draw(i) : undefined),
    );
    return chain;
  };

  const setZoom = (dir) => {
    zoom = clamp(zoom * (dir > 0 ? 1.2 : 1 / 1.2), 0.4, 3);
    show(cur, true).catch((err) => console.warn('OFD 渲染失败', err));
  };
  prev.addEventListener('click', () => show(cur - 1).catch((err) => console.warn('OFD 渲染失败', err)));
  next.addEventListener('click', () => show(cur + 1).catch((err) => console.warn('OFD 渲染失败', err)));
  range.addEventListener('input', () => show(Number(range.value) - 1).catch((err) => console.warn('OFD 渲染失败', err)));
  zoomOut.addEventListener('click', () => setZoom(-1));
  zoomIn.addEventListener('click', () => setZoom(1));
  let resizeTimer = 0;
  const onResize = () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { if (alive && cur >= 0) show(cur, true).catch(() => {}); }, 150);
  };
  window.addEventListener('resize', onResize);
  await show((Number(ctx.at) || 1) - 1);

  return {
    goto: (at) => show((Number(at) || 1) - 1),
    zoom: (dir) => setZoom(dir),
    destroy() {
      alive = false;
      clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
      if (task) { try { task.cancel(); } catch { /* 已完成 */ } }
      doc.destroy?.();
    },
  };
}
