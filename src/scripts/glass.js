// 굴절 유리: 창 · 판 · 알약 뒤에 비치는 그림을 가장자리에서 실제로 휘게 한다.
// 판마다 크기에 맞는 굴절 지도(가장자리일수록 많이 휘는 그림)를 그려 SVG 필터로 만들고 backdrop-filter 에 건다.
// 크롬 계열에서만 된다. 사파리 · 파이어폭스는 CSS 유리(흐림 + 빛 고리)가 그대로 보인다.

const TARGETS = '.brand, .nav, .menu-btn, .glass-link, .hero-widget, .btn-ghost, .draft-bar, .node, .result, .looks, .ex-block, .price-main, .price-list, .start li, .faq details, .form';
const NS = 'http://www.w3.org/2000/svg';

// 둥근 사각형 판의 굴절 지도. 빨강 = 가로로 휘는 양, 초록 = 세로로 휘는 양 (128 이 0)
function drawMap(w, h, radius, bevel) {
  const k = Math.max(w, h) > 420 ? 0.5 : 1; // 큰 판은 반 크기로 그려 늘린다
  const cw = Math.max(2, Math.round(w * k)), ch = Math.max(2, Math.round(h * k));
  const raw = document.createElement('canvas');
  raw.width = cw; raw.height = ch;
  const ctx = raw.getContext('2d');
  const img = ctx.createImageData(cw, ch), d = img.data;
  const bx = w / 2, by = h / 2, r = Math.min(radius, bx, by);
  for (let y = 0; y < ch; y++) {
    for (let x = 0; x < cw; x++) {
      const px = (x + 0.5) / k - bx, py = (y + 0.5) / k - by;
      const qx = Math.abs(px) - bx + r, qy = Math.abs(py) - by + r;
      let nx = 0, ny = 0, dist;
      if (qx > 0 && qy > 0) {
        const l = Math.hypot(qx, qy);
        dist = r - l; nx = (qx / l) * Math.sign(px); ny = (qy / l) * Math.sign(py);
      } else if (qx > qy) { dist = -qx + r; nx = Math.sign(px); } else { dist = -qy + r; ny = Math.sign(py); }
      let m = 0;
      if (dist < bevel) {
        const t = 1 - Math.max(dist, 0) / bevel;
        m = 1 - Math.sqrt(1 - t * t); // 둥근 모서리 단면: 끝으로 갈수록 급하게 휜다
      }
      const i = (y * cw + x) * 4;
      d[i] = 128 - nx * m * 127; d[i + 1] = 128 - ny * m * 127; d[i + 2] = 128; d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return raw.toDataURL();
}

function el(name, attrs) {
  const n = document.createElementNS(NS, name);
  for (const key in attrs) n.setAttribute(key, attrs[key]);
  return n;
}

export function startGlass() {
  const chromium = !!window.chrome || /Chrom(e|ium)\//.test(navigator.userAgent);
  if (!chromium || !CSS.supports('backdrop-filter', 'blur(1px)')) return;

  const svg = el('svg', { width: 0, height: 0, 'aria-hidden': 'true', style: 'position:absolute;width:0;height:0;pointer-events:none' });
  const defs = el('defs', {});
  svg.appendChild(defs);
  document.body.appendChild(svg);

  let count = 0;
  const built = new WeakMap();

  function build(node) {
    const w = node.offsetWidth, h = node.offsetHeight;
    if (w < 8 || h < 8) return;
    let st = built.get(node);
    if (st && st.w === w && st.h === h) return;
    const radius = parseFloat(getComputedStyle(node).borderTopLeftRadius) || 0;
    const bevel = Math.max(8, Math.min(Math.min(w, h) * 0.34, 36));
    const scale = bevel * 4.2;
    if (!st) {
      const id = 'lg-' + (++count);
      const f = el('filter', { id, x: 0, y: 0, width: w, height: h, filterUnits: 'userSpaceOnUse', 'color-interpolation-filters': 'sRGB' });
      const image = el('feImage', { x: 0, y: 0, preserveAspectRatio: 'none', result: 'map' });
      f.appendChild(image);
            // 색마다 조금씩 다르게 휘어 가장자리에 무지개 빛이 생긴다
      const disp = [
        ['r', 1, '1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0'],
        ['g', 0.88, '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0'],
        ['b', 0.76, '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0'],
      ].map(([name, mul, matrix]) => {
        const dm = el('feDisplacementMap', { in: 'SourceGraphic', in2: 'map', xChannelSelector: 'R', yChannelSelector: 'G' });
        f.appendChild(dm);
        f.appendChild(el('feColorMatrix', { type: 'matrix', values: matrix, result: name }));
        return [dm, mul];
      });
      f.appendChild(el('feComposite', { in: 'r', in2: 'g', operator: 'arithmetic', k1: 0, k2: 1, k3: 1, k4: 0, result: 'rg' }));
      f.appendChild(el('feComposite', { in: 'rg', in2: 'b', operator: 'arithmetic', k1: 0, k2: 1, k3: 1, k4: 0 }));
      defs.appendChild(f);
      st = { id, f, image, disp };
      built.set(node, st);
      const css = 'url(#' + id + ') saturate(1.3)';
      node.style.webkitBackdropFilter = css;
      node.style.backdropFilter = css;
      node.classList.add('lg-on');
    }
    st.w = w; st.h = h;
    st.f.setAttribute('width', w); st.f.setAttribute('height', h);
    st.image.setAttribute('width', w); st.image.setAttribute('height', h);
    st.image.setAttribute('href', drawMap(w, h, radius, bevel));
    st.disp.forEach(([dm, mul]) => dm.setAttribute('scale', (scale * mul).toFixed(1)));
  }

  let queued = new Set(), timer = 0;
  const ro = new ResizeObserver((entries) => {
    entries.forEach((e) => queued.add(e.target));
    clearTimeout(timer);
    timer = setTimeout(() => { queued.forEach(build); queued = new Set(); }, 80);
  });
  document.querySelectorAll(TARGETS).forEach((node) => ro.observe(node));
}
