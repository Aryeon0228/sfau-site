import { useEffect, useRef, useState } from 'react';

const JOBS = ['노무', '법률', '세무 · 회계', '의료', '광고 대행', '기타'];

// 상담 신청. 접수처가 정해지면 submit 안에서 보낸다.
export default function ContactForm() {
  const form = useRef(null);
  const [status, setStatus] = useState('');
  // 스크립트가 붙기 전에는 누를 수 없다. 그 전에 누르면 적은 값이 주소창으로 나간다
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  function submit(e) {
    e.preventDefault();
    const el = form.current;
    if (!el.checkValidity()) {
      setStatus('이름 · 연락처를 적고 동의에 표시해 주세요.');
      el.querySelector(':invalid')?.focus();
      return;
    }
    setStatus('시안 단계라 아직 접수되지 않습니다. 접수처 연결 후 동작합니다.');
  }

  return (
    <form className="form" ref={form} onSubmit={submit} method="post" noValidate>
      <div className="row2">
        <div className="field">
          <label htmlFor="f-name">이름</label>
          <input id="f-name" name="name" autoComplete="name" required />
        </div>
        <div className="field">
          <label htmlFor="f-office">사무소 이름</label>
          <input id="f-office" name="office" autoComplete="organization" />
        </div>
      </div>
      <div className="row2">
        <div className="field">
          <label htmlFor="f-tel">연락처</label>
          <input id="f-tel" name="tel" type="tel" autoComplete="tel" placeholder="010-0000-0000" required />
        </div>
        <div className="field">
          <label htmlFor="f-job">업종</label>
          <select id="f-job" name="job">
            {JOBS.map((job) => <option key={job}>{job}</option>)}
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="f-msg">문의 내용</label>
        <textarea id="f-msg" name="msg" placeholder="운영 중인 채널, 궁금한 점" />
      </div>
      <label className="agree">
        <input type="checkbox" name="agree" required />
        상담 목적의 개인정보 수집 · 이용 동의
      </label>
      <button className="btn btn-primary" type="submit" disabled={!ready}>상담 신청</button>
      <p className="form-status" role="status" aria-live="polite">{status}</p>
    </form>
  );
}
