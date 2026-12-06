// 모바일 메뉴
var menuBtn = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
menuBtn.addEventListener('click', function () {
  var open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
nav.addEventListener('click', function (e) {
  if (e.target.tagName === 'A') { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
});

var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// 첫 화면 영상: 움직임 줄이기 설정이면 멈추고, 화면 밖으로 나가면 쉰다
var wallVideos = document.querySelectorAll('.wall video');
// 첫 화면 배경 영상: 멈추면 다시 튼다. 움직임 줄이기 설정이면 첫 장면만 보인다
var heroBg = document.querySelector('.hero-bg');
if (heroBg) {
  if (calm) { heroBg.removeAttribute('autoplay'); heroBg.pause(); }
  else {
    var keep = function () { if (heroBg.paused && !document.hidden) heroBg.play().catch(function () {}); };
    ['pause', 'canplay'].forEach(function (ev) { heroBg.addEventListener(ev, keep); });
    document.addEventListener('visibilitychange', keep);
    keep();
  }
}
if (calm) {
  wallVideos.forEach(function (v) { v.removeAttribute('autoplay'); v.pause(); });
} else if ('IntersectionObserver' in window) {
  var vio = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { en.isIntersecting ? en.target.play().catch(function () {}) : en.target.pause(); });
  });
  wallVideos.forEach(function (v) { vio.observe(v); });
}

// 스크롤 등장: 화면에 들어올 때 한 번만 나타난다
var pending = [];
if (!calm) {
  ['.hero-copy > *', '.wall-clip', '.story > *', '.section-head',
    '.examples > *', '.price > *', '.start > *', '.faq', '.contact > *'].forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (el, i) {
      if (el.closest('.pin')) return;
      el.classList.add('reveal');
      el.style.transitionDelay = Math.min(i, 5) * 60 + 'ms';
      pending.push(el);
    });
  });
}
// 숫자 굴리기: 화면에 들어올 때 0 에서 제 값까지 한 번 올라간다
var counters = calm ? [] : [].slice.call(document.querySelectorAll('[data-count]'));
function runCount(el) {
  var end = +el.dataset.count, digits = +(el.dataset.digits || 0), t0 = performance.now(), dur = 1200;
  function fmt(v) { return v.toLocaleString('ko-KR', { minimumFractionDigits: digits, maximumFractionDigits: digits }); }
  function tick(now) {
    var t = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - t, 3);
    el.textContent = fmt(end * e);
    if (t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
// 화면 아래 끝의 9할 선을 넘은 것은 모두 보인다. 메뉴로 건너뛴 구획도 빠지지 않는다
function showReached() {
  var line = innerHeight * 0.9;
  pending = pending.filter(function (el) {
    if (el.getBoundingClientRect().top < line) { el.classList.add('in'); return false; }
    return true;
  });
  counters = counters.filter(function (el) {
    var r = el.getBoundingClientRect();
    if (r.top < line && r.bottom > 0) { runCount(el); return false; }
    return r.bottom > 0 || r.top > line;
  });
}

// 스크롤 고정 연출: 넓은 화면에서는 구획을 붙잡아 두고 스크롤에 따라 단계가 진행된다
// lead: 단계가 시작되기 전에 쓰는 구간 (영상이 층으로 벌어지는 동안)
var pins = [
  { el: document.getElementById('check'), last: 4, lead: 0, allDoneAtEnd: true },
  { el: document.getElementById('layers'), last: 4, lead: 0.25, allDoneAtEnd: false }
].map(function (p) {
  p.pin = p.el.querySelector('.pin');
  p.inner = p.el.querySelector('.pin-inner');
  p.seq = p.el.querySelectorAll('[data-seq]');
  p.bar = p.el.querySelector('.pin-bar span');
  p.stack = p.el.querySelector('.stack');
  return p;
});
var pinned = false, ticking = false;
function onScroll() {
  ticking = false;
  showReached();
  if (!pinned) return;
  pins.forEach(function (p) {
    // 붙잡힌 화면의 실제 높이로 잰다 (휴대폰 주소창이 접혀도 어긋나지 않는다)
    var r = p.pin.getBoundingClientRect(), room = r.height - (p.inner.offsetHeight + 64);
    var prog = Math.max(0, Math.min(1, -r.top / room));
    var q = p.lead ? (prog - p.lead) / (1 - p.lead) : prog;
    var step = q < 0 ? -1 : Math.min(p.last, Math.floor(q * (p.last + 1)));
    p.seq.forEach(function (el) {
      var n = +el.dataset.seq;
      el.dataset.state = n < step ? 'done' : n === step ? 'on' : 'wait';
      if (p.allDoneAtEnd && step === p.last && n === p.last) el.dataset.state = 'done';
    });
    if (p.stack) p.stack.style.setProperty('--r', p.lead ? Math.min(1, prog / p.lead) : 1);
    p.bar.style.transform = 'scaleX(' + prog + ')';
  });
}
function setup() {
  var want = !calm && innerWidth >= 1024 && innerHeight >= 720;
  if (want !== pinned) {
    pinned = want;
    pins.forEach(function (p) {
      p.el.classList.toggle('js-pin', pinned);
      if (!pinned) {
        p.seq.forEach(function (el) { delete el.dataset.state; });
        if (p.stack) p.stack.style.removeProperty('--r');
      }
    });
  }
  onScroll();
}
addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener('resize', setup);
setup();
