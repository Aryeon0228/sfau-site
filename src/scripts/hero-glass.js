// 첫 화면 유리 프리즘: 배경 영상을 WebGL 로 그리고, 그 위에 뒤 그림을 굴절시키는 유리 판을 얹는다.
// WebGL 이 안 되거나 움직임 줄이기 설정이면 아무것도 하지 않는다 (영상이 그대로 보인다).

const VERT = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform sampler2D u_tex;
uniform sampler2D u_mark;   // 큰 글자 (유리가 글자도 함께 굴절시킨다)
uniform vec2 u_res;      // 캔버스 크기 (px)
uniform vec2 u_vid;      // 영상 크기 (px)
uniform vec2 u_center;   // 유리 판 중심 (px, 위가 0)
uniform vec2 u_half;     // 유리 판 반쪽 크기 (px)
uniform float u_radius;  // 모서리 둥글기 (px)
uniform float u_angle;   // 기울기 (rad)

// 영상을 화면에 꽉 차게 (object-fit: cover, 세로 위치 55%)
vec3 video(vec2 px) {
  float s = max(u_res.x / u_vid.x, u_res.y / u_vid.y);
  vec2 shown = u_vid * s;
  vec2 off = (shown - u_res) * vec2(0.5, 0.55);
  vec2 uv = (px + off) / shown;
  vec3 v = texture2D(u_tex, clamp(uv, 0.0, 1.0)).rgb;
  vec2 muv = px / u_res;
  float m = texture2D(u_mark, clamp(muv, 0.0, 1.0)).a;
  return mix(v, vec3(0.93, 0.95, 0.97), m);
}

mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }

// 둥근 사각형까지의 거리 (안쪽이 음수)
float sdBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, u_res.y - gl_FragCoord.y);
  vec2 p = rot(-u_angle) * (px - u_center);
  float d = sdBox(p, u_half, u_radius);

  // 거리의 기울기 = 유리 가장자리가 바라보는 방향
  float e = 1.5;
  vec2 g = vec2(
    sdBox(p + vec2(e, 0.0), u_half, u_radius) - sdBox(p - vec2(e, 0.0), u_half, u_radius),
    sdBox(p + vec2(0.0, e), u_half, u_radius) - sdBox(p - vec2(0.0, e), u_half, u_radius)
  );
  g = rot(u_angle) * normalize(g + 1e-5);

  vec3 col = video(px);

  // 유리 아래 그림자
  float sh = smoothstep(70.0, 0.0, sdBox(p - rot(-u_angle) * vec2(18.0, 30.0), u_half, u_radius));
  col *= 1.0 - 0.38 * sh * step(0.0, d);

  if (d < 1.0) {
    float bevel = 44.0;
    float t = clamp(-d / bevel, 0.0, 1.0);        // 0 = 가장자리, 1 = 평평한 안쪽
    float bend = pow(1.0 - t, 2.2);               // 가장자리일수록 많이 휜다
    vec2 lens = (px - u_center) * -0.07 + vec2(14.0, 10.0);          // 안쪽은 살짝 확대
    vec2 off = g * bend * -130.0 + lens;
    // 색마다 조금씩 다르게 휘어 가장자리에 무지개 빛이 생긴다
    vec3 glass = vec3(
      video(px + off * 0.94).r,
      video(px + off).g,
      video(px + off * 1.07).b
    );
    // 빛은 왼쪽 위에서
    float lit = max(dot(g, normalize(vec2(-0.6, -0.8))), 0.0);
    float back = max(dot(g, normalize(vec2(0.6, 0.8))), 0.0);
    float rim = pow(1.0 - t, 9.0);
    glass += vec3(0.95, 0.98, 1.0) * rim * (1.1 * lit + 0.4 * back);
    glass += vec3(0.62, 0.71, 1.0) * 0.012;        // 유리 자체의 옅은 푸른 기
    // 안쪽을 비스듬히 지나는 반사 띠
    float streak = smoothstep(0.0, 0.5, sin((p.x + p.y * 0.6) * 0.012 + 1.2)) * 0.06 * t;
    glass += streak;
    col = mix(col, glass, smoothstep(1.0, -1.0, d));
  }
  gl_FragColor = vec4(col, 1.0);
}
`;

export function startHeroGlass() {
  const hero = document.querySelector('.hero');
  const video = document.querySelector('.hero-bg');
  const canvas = document.querySelector('.hero-gl');
  if (!hero || !video || !canvas) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
  if (!gl) return;

  function compile(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  }
  const vs = compile(gl.VERTEX_SHADER, VERT), fs = compile(gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return;
  const prog = gl.createProgram();
  gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'a_pos');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

  // 큰 글자를 그림으로 그려 둘째 텍스처로 올린다
  const markCanvas = document.createElement('canvas');
  const markTex = gl.createTexture();
  gl.activeTexture(gl.TEXTURE1);
  gl.bindTexture(gl.TEXTURE_2D, markTex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.activeTexture(gl.TEXTURE0);
  function drawMark() {
    const el = document.querySelector('.hero-mark');
    if (!el || !w) return;
    const cs = getComputedStyle(el), size = parseFloat(cs.fontSize);
    const hr = hero.getBoundingClientRect(), r = el.getBoundingClientRect();
    markCanvas.width = w; markCanvas.height = h;
    const c = markCanvas.getContext('2d');
    c.clearRect(0, 0, w, h);
    c.font = cs.fontWeight + ' ' + size + 'px ' + cs.fontFamily;
    c.textAlign = 'center'; c.textBaseline = 'middle';
    if ('letterSpacing' in c) c.letterSpacing = cs.letterSpacing;
    const top = r.top - hr.top, grad = c.createLinearGradient(0, top, 0, top + r.height);
    grad.addColorStop(0.3, 'rgba(255,255,255,0.2)'); grad.addColorStop(1, 'rgba(255,255,255,0.02)');
    c.fillStyle = grad;
    c.fillText(el.textContent, w / 2, top + r.height / 2);
    gl.activeTexture(gl.TEXTURE1);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, markCanvas);
    gl.activeTexture(gl.TEXTURE0);
  }

  const u = {};
  ['u_tex', 'u_mark', 'u_res', 'u_vid', 'u_center', 'u_half', 'u_radius', 'u_angle'].forEach((n) => { u[n] = gl.getUniformLocation(prog, n); });

  let dpr = 1, w = 0, h = 0;
  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 1.5);
    w = hero.clientWidth; h = hero.clientHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    drawMark();
  }
  resize();
  gl.uniform1i(u.u_tex, 0); gl.uniform1i(u.u_mark, 1);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawMark);
  addEventListener('resize', resize);

  // 유리 판은 마우스를 천천히 따라온다. 손가락 화면에서는 제자리에서 흔들린다
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const home = () => (w >= 900 ? { x: w * 0.56, y: h * 0.44 } : { x: w * 0.6, y: h * 0.28 });
  let target = home(), pos = home();
  if (fine) {
    hero.addEventListener('pointermove', (ev) => {
      const r = hero.getBoundingClientRect();
      target = { x: ev.clientX - r.left, y: ev.clientY - r.top };
    });
    hero.addEventListener('pointerleave', () => { target = home(); });
  }

  addEventListener('resize', () => { target = home(); pos = home(); });

  let visible = true, ready = false, shown = false;
  new IntersectionObserver((en) => { visible = en[0].isIntersecting; }).observe(hero);

  function frame(now) {
    requestAnimationFrame(frame);
    if (!visible || video.readyState < 2) return;
    try {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, video);
      ready = true;
    } catch (err) { return; }
    if (!ready) return;
    if (!shown) { shown = true; hero.classList.add('gl-on'); }

    const t = now / 1000;
    if (!fine) target = home();
    pos.x += (target.x - pos.x) * 0.06;
    pos.y += (target.y - pos.y) * 0.06;
    const big = w >= 900;
    const half = big ? [150, 205] : [92, 126];
    gl.uniform2f(u.u_res, canvas.width, canvas.height);
    gl.uniform2f(u.u_vid, video.videoWidth, video.videoHeight);
    gl.uniform2f(u.u_center, (pos.x + Math.sin(t * 0.5) * 10) * dpr, (pos.y + Math.cos(t * 0.4) * 12) * dpr);
    gl.uniform2f(u.u_half, half[0] * dpr, half[1] * dpr);
    gl.uniform1f(u.u_radius, (big ? 44 : 28) * dpr);
    gl.uniform1f(u.u_angle, 0.32 + Math.sin(t * 0.35) * 0.12);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  requestAnimationFrame(frame);
}
