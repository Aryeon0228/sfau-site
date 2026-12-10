import { useEffect, useRef, useState } from 'react';

// 자동화 네 단계. 넓은 화면에서는 왼쪽 휴대폰이 붙어 있고, 읽고 있는 단계에 맞춰 화면이 바뀐다.
// 연출은 Lucian UX/UI Prompt 377 "글을 따라 바뀌는 휴대폰 화면"을 참고해 새로 짰다. https://lucianlabs.dev/uxui-prompt/
const STEPS = [
  { icon: 'trending_up', title: '주제 추천', body: '네이버 · 유튜브의 검색 흐름을 매주 반영해 상위 노출에 유리한 주제를 고릅니다.' },
  { icon: 'edit_note', title: '글 · 영상 생성', body: '블로그 글과 이미지 5장, 9:16 숏폼 영상을 내 사무소 이름과 연락처로 만듭니다.' },
  { icon: 'fact_check', title: '3중 점검', body: '판례 · 법령 · 기존 포스팅과 대조합니다. 통과하지 못하면 올리지 않습니다.' },
  { icon: 'upload', title: '자동 업로드', body: '점검을 통과한 콘텐츠를 연결한 채널에 올립니다.', chips: '네이버 블로그 · 유튜브 · 인스타그램 · 틱톡 · 네이버 클립' },
];

// 휴대폰 안의 화면은 설명용 그림이다. 실제 프로그램 화면이 아니다.
const TOPICS = ['육아휴직 급여, 달마다 달라요', '연차수당 계산법', '퇴직금 중간정산 요건', '주휴수당 받는 조건'];
const CHECKS = [['balance', '법령 점검'], ['gavel', '판례 점검'], ['article', '기존 포스팅 점검']];

function Screens({ on }) {
  return (
    <div className="phone" aria-hidden="true">
      <div className="phone-screen">
        <div className="screen" data-on={on === 0}>
          <span className="screen-title">이번 주 추천 주제</span>
          {TOPICS.map((t, i) => (
            <span key={t} className={i === 0 ? 'screen-row pick' : 'screen-row'}>
              <span className="ic ic-trending_up" />{t}
            </span>
          ))}
        </div>
        <div className="screen" data-on={on === 1}>
          <span className="screen-title">블로그 이미지 5장</span>
          <img className="screen-img" src={`${import.meta.env.BASE_URL}assets/img/card-01.jpg`} alt="" />
          <span className="screen-thumbs">
            {[2, 3, 4, 5].map((n) => <img key={n} src={`${import.meta.env.BASE_URL}assets/img/card-0${n}.jpg`} alt="" />)}
          </span>
          <span className="screen-note">본문 2,500~3,500자 · 9:16 영상 1편</span>
        </div>
        <div className="screen" data-on={on === 2}>
          <span className="screen-title">발행 전 점검</span>
          {CHECKS.map(([icon, label]) => (
            <span key={label} className="screen-row">
              <span className={`ic ic-${icon}`} />{label}<span className="end">통과</span>
            </span>
          ))}
          <span className="screen-ok">발행 가능</span>
        </div>
        <div className="screen full" data-on={on === 3}>
          <img src={`${import.meta.env.BASE_URL}assets/img/sample-leave.jpg`} alt="" />
        </div>
      </div>
    </div>
  );
}

export default function FlowSteps() {
  const list = useRef(null);
  const [live, setLive] = useState(false);
  const [on, setOn] = useState(0);

  useEffect(() => {
    setLive(true);
    let ticking = false;
    // 화면 가운데에 가장 가까운 단계를 켠다
    function measure() {
      ticking = false;
      const mid = innerHeight / 2;
      let best = 0, gap = Infinity;
      [...list.current.children].forEach((el, i) => {
        const r = el.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - mid);
        if (d < gap) { gap = d; best = i; }
      });
      setOn(best);
    }
    function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(measure); } }
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    measure();
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); };
  }, []);

  return (
    <div className={live ? 'flow-phone live' : 'flow-phone'}>
      <div className="phone-col"><Screens on={on} /></div>
      <ol className="steps" ref={list}>
        {STEPS.map((s, i) => (
          <li key={s.title} className="step" data-on={i === on}>
            <span className="step-no num">0{i + 1} / 04</span>
            <span className={`ic ic-${s.icon}`} />
            <h3>{s.title}</h3>
            <p>{s.body}</p>
            {s.chips && <p className="chips">{s.chips}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}
