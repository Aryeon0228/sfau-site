import { useRef, useState } from 'react';

// 결과물 영상 고르기. 영상을 바꾸려면 아래 목록만 고친다.
const LOOKS = [
  { id: 'sample-leave', label: '완성 예시' },
  { id: 'look-ivory', label: '아이보리' },
  { id: 'look-blue', label: '깊은 파랑' },
  { id: 'look-gold', label: '블랙 골드' },
];

export default function Player() {
  const [current, setCurrent] = useState(LOOKS[0].id);
  const video = useRef(null);

  function pick(id) {
    if (id === current) return;
    setCurrent(id);
    // src 가 바뀐 뒤에 재생한다
    requestAnimationFrame(() => video.current?.play().catch(() => {}));
  }

  return (
    <>
      <div className="player">
        <video
          ref={video}
          src={`${import.meta.env.BASE_URL}assets/video/${current}.mp4`}
          poster={`${import.meta.env.BASE_URL}assets/img/${current}.jpg`}
          controls
          playsInline
          preload="metadata"
          aria-label="숏폼 영상 예시"
        />
      </div>
      <div className="looks" role="tablist" aria-label="영상 고르기">
        {LOOKS.map((look) => (
          <button
            key={look.id}
            type="button"
            className="look"
            role="tab"
            aria-selected={look.id === current}
            onClick={() => pick(look.id)}
          >
            {look.label}
          </button>
        ))}
      </div>
    </>
  );
}
