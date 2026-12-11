---
version: alpha
name: SFAU 판매 홈페이지
description: 전문직 사무소 대표에게 숏폼 · 블로그 자동화 프로그램을 소개하고 상담 신청을 받는 한 장짜리 소개 페이지
colors:
  primary: "#2346C9"
  primary-hover: "#1B38A6"
  on-primary: "#FFFFFF"
  error: "#C62828"
  success: "#1E7B3C"
  light:
    surface: "#FFFFFF"
    surface-subtle: "#F4F6FA"
    primary-subtle: "#EAF0FE"
    on-surface: "#131A2B"
    on-surface-muted: "#465066"
    on-surface-faint: "#626C80"
    outline: "#D6DBE6"
    outline-strong: "#7F899D"
  dark:
    surface: "#11151E"
    surface-raised: "#1A2030"
    on-surface: "#E7EAF2"
    on-surface-muted: "#B5BDCC"
    on-surface-faint: "#8E98AA"
    outline: "#2D3547"
    outline-strong: "#606B82"
    primary: "#9DB6FF"
    on-primary: "#0F1730"
    primary-subtle: "#1E2947"
  ink:
    surface: "#0F1730"
    surface-raised: "#1A2444"
    outline: "#33405F"
    on-surface: "#EEF1F8"
    on-surface-muted: "#B9C2D6"
    accent: "#9DB6FF"
typography:
  display: { fontFamily: NanumSquareNeoHeavy, fontSize: 48px, fontWeight: 400, lineHeight: 1.2 }
  headline-lg: { fontFamily: NanumSquareNeoHeavy, fontSize: 36px, fontWeight: 400, lineHeight: 1.25 }
  headline-md: { fontFamily: NanumSquareNeoHeavy, fontSize: 30px, fontWeight: 400, lineHeight: 1.25 }
  title-md: { fontFamily: IBM Plex Sans KR, fontSize: 20px, fontWeight: 600, lineHeight: 1.25 }
  body-lg: { fontFamily: IBM Plex Sans KR, fontSize: 20px, fontWeight: 400, lineHeight: 1.5 }
  body-md: { fontFamily: IBM Plex Sans KR, fontSize: 16px, fontWeight: 400, lineHeight: 1.6 }
  body-sm: { fontFamily: IBM Plex Sans KR, fontSize: 14px, fontWeight: 400, lineHeight: 1.6 }
  label-md: { fontFamily: IBM Plex Sans KR, fontSize: 16px, fontWeight: 600, lineHeight: 1.25 }
rounded: { md: 8px, lg: 10px }
spacing: { control-height: 44px, section: 96px, section-mobile: 64px, max-width: 1120px }
---

## 현재 적용안 (2026-12-08)

A안의 제품 중심 구성을 적용했다. 첫 화면과 핵심 문구 띠는 네이비, 결과물부터 상담까지는 흰색과 연한 파랑을 번갈아 쓴다. 아래 이전 사양은 디자인 변경 이력으로 보관한다.

- 로고는 public/sfau.svg를 헤더, 푸터, 파비콘에서 함께 사용한다.
- Pretendard Variable을 사용한다. 메인 제목은 900, 본문 구획 제목은 800이다.
- 첫 화면에는 실제 숏폼과 블로그 표지를 배치하고 자동 재생과 스크롤 고정을 사용하지 않는다.
- 운영 전 확인할 내용은 오류율의 측정 기준, 매출 비교 기간과 산정 기준, 인터뷰 영상, 사업자 정보, 상담 접수처 및 개인정보 안내다.

## 이전 디자인 기록

구매자는 노무 · 법률 사무소의 중장년 대표다. 화려함보다 "믿고 맡길 수 있다"가 먼저 읽혀야 한다. 흰 바탕에 짙은 글자, 로열 블루 하나만 주색으로 쓰고, 그림은 프로그램이 실제로 만든 영상 · 이미지만 쓴다. 샘플로 받은 venturecraft.kr 에서는 구획 순서(문제 → 기능 → 결과물 → 가격 → 순서 → 질문 → 상담)만 참고했고 색 · 그림 · 문구는 가져오지 않았다.

## Colors

- primary 는 주 버튼, 링크, 선택된 영상 단추, 구획의 아이콘에만 쓴다.
- ink 는 머리 줄, 첫 화면, "3중 점검", "영상 구성" 구획에 쓰는 짙은 남색이다. 가격 · 질문 · 상담은 밝게 둔다 (2026-12-06 김소연 님 결정). 밝은 화면 · 어두운 화면에서 같은 값이고, ink 위 주 버튼은 accent 바탕에 ink 글자다.
- 영상 · 블로그 이미지가 색을 많이 가지므로 페이지 자체에는 다른 색을 더하지 않는다.

## Typography

제목은 나눔스퀘어 네오 헤비 (2026-12-06 김소연 님 확정. 굵고 튼튼한 고딕을 선호, 명조 · 꾸밈 있는 글꼴은 싫어함), 본문 · 버튼은 IBM Plex Sans KR. 나눔스퀘어 네오는 네이버 글꼴 서버에서 불러오며 굵기가 글꼴 이름에 들어 있어 font-weight 는 400 으로 둔다. 크기 단계 12 · 14 · 16 · 20 · 24 · 30 · 36 · 48.

## Layout

최대 너비 1120, 좌우 여백 24. 구획 위아래 96(모바일 64). 분기점 639 · 1023. 첫 화면은 가운데 정렬로 큰 제목 → 두 줄 문구 → 주 버튼 하나 → 화면 폭을 넘는 영상 벽 순서이고 반반 틀을 쓰지 않는다. 첫 화면 제목만 72(태블릿 48, 모바일 36)로 단계 밖 크기를 쓴다 (2026-12-06 김소연 님이 참고 사이트를 보고 승인한 예외).

## Elevation & Depth

그림자를 쓰지 않는다. 구획은 `surface` 와 `surface-subtle` 을 번갈아 나눈다.

## Shapes

둥글기 8, 영상 · 판은 10. 아이콘은 Material Symbols 를 `assets/icons` 에 내려받아 CSS 마스크로 쓴다.

## Motion & Micro-interaction

버튼 색 150ms, 질문 펼침 화살표 200ms, 구획 등장 400ms, 숫자 굴리기 1200ms. 넓은 화면(1024 이상, 높이 720 이상)에서 "3중 점검"과 "영상 구성"은 화면을 붙잡고 스크롤에 따라 진행한다. 첫 화면 영상만 자동 재생한다. "움직임 줄이기" 설정이면 모두 끈다. 외부 움직임 라이브러리는 쓰지 않는다.

## Voice & Content Strategy

이름표 · 버튼은 개조식, 설명과 질문 답은 짧은 문장. 버튼 이름은 "도입 상담 신청"으로 통일한다. 요금이 따로 드는 것(AI 사용료)은 가격 구획에서 빼지 않는다.

## 프로젝트 구조 (2026-12-06 Astro + React 로 옮김)

- 틀: Astro. 결과물은 미리 만들어진 HTML 이라 검색에 걸린다. 움직이는 부품만 React 로 붙인다.
- `src/pages/index.astro`: 구획 순서
- `src/components/*.astro`: 구획 하나에 파일 하나 (Hero · Story · Check · Flow · Layers · Examples · Price · Start · Faq · Contact)
- `src/components/*.jsx`: React 부품 (Player 영상 고르기, ContactForm 상담 양식). `client:load` 로 붙인다
- `src/scripts/page.js`: 메뉴 · 스크롤 등장 · 숫자 굴리기 · 고정 연출
- `src/styles/global.css`: 토큰과 모든 스타일. 그림 경로는 `/assets/…`
- `public/assets/`: 영상 · 그림 · 아이콘
- `이전-한장/`: 옮기기 전의 index.html · styles.css 보관본
- 미리보기: `npm run dev` (포트 8801). 올릴 때: `npm run build` 뒤 `dist/` 폴더

## 다시 디자인 (2026-12-06, 김소연 님 요청)

참고: https://threeui.com/exuvia (리퀴드 글라스 · 빛줄), SceneAI 영상 히어로 프롬프트 두 개. 가져온 것은 분위기와 만드는 법이고, 그림 · 문구 · 글꼴은 가져오지 않았다.

- **첫 화면**: 화면을 채우는 배경 영상 한 편 + 위아래 · 왼쪽 어두운 덮개 + 뒤에 깔린 큰 "SFAU" + 왼쪽 아래 제목 · 버튼 + 오른쪽 아래 유리 알약 링크
- **유리 알약**: `--glass-fill`(155도 흰 그라데이션) + `--glass-tint`(잉크 50%) + `--glass-shadow`(안쪽 위 · 아래 흰 빛, 바깥 그림자) + 뒤 흐림 14px. 머리 줄 · 메뉴 · 시안 딱지 · 유리 링크에 쓴다
- **둥글기 예외**: 버튼과 알약은 999px, 어두운 구획의 카드는 20px. 작업실 기준 8~10 을 벗어나며, 김소연 님이 이 참고 사이트를 직접 골라서 따른다
- **빛줄**: 어두운 구획 가장자리의 1px 선 위로 강조색 빛이 6초에 한 번 지나간다. 움직임 줄이기 설정에서는 선만 남는다
- **영상 벽**: 첫 화면에서 빼서 바로 아래 띠(`Reel.astro`)로 옮겼다
- **구획 배치**: 어두움(첫 화면 · 영상 벽 · 3중 점검 · 영상 구성 · 결과물 · 시작 · 상담 · 바닥)과 밝음(대표 이야기 · 자동화 · 가격 · 질문)을 번갈아 둔다
- **어두운 구획의 색**: `.ink` 안에서는 `--text` · `--muted` · `--outline` · `--primary` · `--surface` 가 어두운 값으로 바뀐다. 구획을 어둡게 하려면 `section ink` 만 붙이면 된다
- **카드**: `--card-bg` · `--card-shadow`. 밝은 구획은 종이 바탕(#F4F6FA) 위 흰 카드, 어두운 구획과 다크 모드는 유리 판. 둥글기 20(작은 카드) · 28(큰 카드)
- **가격 카드**: 밝은 구획 위의 어두운 유리 카드, 금액은 제목 글꼴로 크게
- **큰 글자**: 구획 제목 32~52, 인용문 28~44, 숫자 64~104 (화면 폭에 따라). 바닥에 큰 "SFAU"

### 배경 영상 프롬프트 (힉스필드 Seedance 2.5, 16:9, 8초, 56크레딧)

```text
A single elegant balance scale made of thick clear glass and brushed silver metal, slowly rotating on its vertical axis in the center of the frame, floating in empty space. Deep navy ink background (#0F1730), completely dark and clean, no floor, no props. Soft key light from the upper left, cool icy blue rim light on the edges, subtle caustics and refraction inside the glass, gentle specular highlights. Slow, smooth, continuous rotation at constant speed, static locked camera, shallow depth of field. Premium 3D product render, photorealistic materials, minimal, calm. No text, no letters, no logos, no people, no gold, no yellow.
```

결과: 은빛 금속 저울이 남색 바탕에서 돈다. 유리 재질과 "바닥 없음"은 반영되지 않았다. 파일 `public/assets/video/hero-scale.mp4`.
- **맑은 유리**: 알약은 뒤 흐림을 14 → 7px 로 줄이고 가장자리에 빛 고리(`--ring`)를 둘렀다. 김소연 님이 처음 버전을 "미농지 같다"고 해서 고친 것
### 배경 영상 다시 뽑기 (2026-12-07, Seedance 2.5 omni_reference, 16:9, 8초, 1080p, 128크레딧)

첫 영상이 반복 지점에서 툭 튀어서 다시 뽑았다. 첫 영상의 첫 장면을 시작 그림과 끝 그림에 똑같이 넣어 이음매를 맞췄다.

```text
A silver metal balance scale on a deep navy background makes exactly one full, smooth 360-degree rotation around its vertical axis at perfectly constant speed, ending in exactly the same pose as the first frame so the clip loops seamlessly. The camera is completely static and locked, no zoom, no pan, no cuts. Lighting stays constant: soft key light from the upper left, cool blue rim light. The pans hang still, no swinging. Photorealistic premium 3D product render, clean and calm. No text, no letters, no logos, no people, no gold, no yellow.
```

결과: 첫 · 끝 장면이 같아 반복이 이어진다. 한 방향 등속 회전은 아니고 돌다가 정면으로 돌아온다. 지금 쓰는 파일이 이것이다.

## 화면 모드

- 다크 하나만 쓴다 (김소연 님 2026-12-07: "라이트모드는 없애줘, 하나만 잘 만들자"). 기기 설정이 밝은 모드여도 같은 어두운 화면이 나온다
- 이 문서의 "밝은 구획" · "밝은 화면" 설명은 옛 내용이다. 지금은 모든 구획이 어두운 바탕이다

## 굴절 유리 (창 · 판 · 알약)

- 파일: `src/scripts/glass.js`, 스타일은 `global.css` 끝의 "굴절 유리" 블록
- 방식: 판마다 크기에 맞는 굴절 지도를 그려 SVG 필터로 만들고 `backdrop-filter` 에 건다. 가장자리에서 뒤 그림이 휘고 색이 갈라진다
- 대상: 머리 줄 알약, 결과물 보기 버튼, 시안 띠, 단계 카드, 성과 카드, 모양 고르기, 결과물 설명 카드, 가격 카드 두 장, 시작 순서, 자주 묻는 질문, 상담 양식
- 유리 뒤 배경: 구획 바탕에 비스듬한 빛줄기와 번지는 빛 (유리가 휠 것이 있어야 유리로 보인다)
- 구획 경계: 빛줄기는 구획 위아래 끝 420px 에 걸쳐 바탕색으로 잦아들고, 맨 끝 72px 는 빛이 전혀 없다. 빛 띠는 가는 선 없이 넓고 흐린 띠만 쓰고 간격 · 폭 · 밝기를 불규칙하게 둔다 (규칙적인 띠가 눈에 거슬린다는 의견). 다크 모드에서는 모든 구획이 같은 어두운 색(#0B101C)으로 잦아들어 이어진다. 김소연 님이 경계에서 빛이 뚝 끊기는 것을 싫어해서 넣은 것
- 한계: 크롬 계열에서만 굴절. 사파리 · 파이어폭스는 기존 CSS 유리(흐림 + 빛 고리)로 보인다
- 첫 화면: three.js 임시 물체는 뺐다. 저울 영상만 쓴다

## 스크롤 공간감

- 위치: `global.css` 끝의 "공간감" 블록. 스크립트 없이 CSS 스크롤 연동 애니메이션(`animation-timeline: view()`)만 쓴다
- 첫 화면: 저울 영상은 천천히 커지며 뒤에 남고, 큰 SFAU 글자는 더 느리게 흐려지고, 문구와 버튼은 먼저 올라가 사라진다
- 구획 바탕: 빛줄기가 내용보다 느리게 흐른다
- 유리 판 · 제목 · 영상: 작게 뒤에 있다가 다가오며 제 크기가 된다. 영상 벽과 바닥 큰 글자는 지나가는 동안 커진다
- 꺼지는 경우: 움직임 줄이기 설정, 스크롤 연동을 지원하지 않는 브라우저(파이어폭스). 그때는 가만히 있는 화면

## 3중 점검 프리즘 (시안, 2026-12-07)

- 뜻: 초안 한 줄기 빛이 프리즘(SFAU)을 지나 법령 · 판례 · 기존 포스팅 세 갈래로 갈라져 카드를 밝힌다. 참고는 obsidianui 의 v-prism 이고, 가져온 것은 아이디어뿐이다 (코드 · three.js 는 쓰지 않음)
- 파일: `src/components/Check.astro` 의 `.prism`, 스타일은 `global.css` 끝의 "3중 점검 프리즘" 블록, 그림 `public/assets/img/prism.webp`
- 빛 색: 아이보리 #F2ECDD · 하늘 #9FD6FF · 파랑 #7F8DFF. 무지개 원색(빨강 · 노랑)은 쓰지 않는다
- 배치: 위에서 아래로만 읽힌다. AI 초안 → 프리즘 → 점검 세 장 → 결론. 넓은 화면은 점검 세 장을 한 줄에 두어 빛 세 갈래가 하나씩 닿고, 좁은 화면은 세 장을 세로로 쌓는다. 옆으로 흐르는 배치는 스크롤 방향과 어긋나 읽기 어렵다는 의견으로 버렸다
- 움직임: 넓은 화면에서는 스크롤 단계에 맞춰 빛줄기가 하나씩 켜진다. 좁은 화면에서는 항상 켜져 있다
- 프리즘 그림 프롬프트 (힉스필드 gpt_image_2_6, 1:1, 0.75크레딧). 검은 바탕을 밝기 기준으로 투명하게 바꿔 썼다

```text
A single solid triangular glass prism, equilateral, standing upright and seen straight from the front so it reads as a clean triangle with slight three-quarter depth, centered with generous empty margin, on a pure solid black background (#000000). Thick crystal-clear optical glass, polished beveled edges, crisp bright specular highlights along the left edges from a key light at the upper left, cool icy blue and soft ivory internal reflections, subtle refraction and faint caustics inside the glass. No light beams, no rainbow, no floor, no reflection surface, no shadow, no props. Photorealistic premium 3D product render, minimal, calm. No text, no letters, no logos, no gold, no yellow.
```

## 쥬스 시안에서 가져온 것 (2026-12-07)

- 쥬스(tryjuice.ai)로 개선안 한 장을 뽑아 `시안/juice-개선안-1.html` 에 두었다. 김소연 님 의견: AI 캐릭터만 빼면 디자인이 괜찮다
- 가져온 것: 첫 화면 아래 세 기둥 띠(`Pillars.astro`), 시작 네 단계의 작은 화면 그림(`Start.astro` 의 `.mini`, 설명용이고 실제 화면이 아니다)
- 가져오지 않은 것: 생성된 인물 그림, 청록 버튼, 쥬스가 지어낸 내용(7일 체험, 30분, 3D 캐릭터 기능)
- 첫 화면 (김소연 님: 쥬스 시안의 첫 화면 구성과 색감은 마음에 든다, 들어간 그림은 절대 쓰면 안 된다): 가운데 문구 · 버튼 두 개 → 둥근 액자 안의 저울 영상 → 양옆에 떠 있는 유리 창 두 개(추천 주제, 발행 전 점검. 설명용 그림). 전체 화면 영상 배경과 큰 SFAU 글자는 뺐다
- 색감: 첫 화면 바탕은 오른쪽 위에서 번지는 청록빛 남색(#132C40 → #102C48 → #0E1522). 주 버튼은 청록 #00C4DE 에 짙은 글자 #04141B. 생성된 인물 그림은 쓰지 않는다

## 전면 수정 (2026-12-10)

- 숫자 · 후기 · 사례는 지어내지 않는다. "오류율 제로", "매출 7.5배", "하루 커피 한 잔 값", "모든 SNS" 는 뺐다.
- 첫 화면 제목은 제품을 정의하는 한 문장이다. 길어서 글자를 줄였다 (`clamp(26px, 3.1vw, 42px)`).
- 신뢰 구획: 대표 본인 후기 한 개에 "만든 사람 본인 후기" 표시를 붙이고, 도입 사무소 사례 자리 둘은 점선 빈 카드로 둔다.
- 결과물 구획: 실제 영상 · 블로그 주소와 화면 캡처는 `Examples.astro` 맨 위 목록에 넣는다. 비어 있으면 점선 빈 자리로 나온다.
- 대괄호로 남긴 값 (부가세, 환불 규정, 설치 지원, FAQ 답 넷, 사업자 정보) 은 의뢰인 확인 뒤 채운다.

## A안과 합침 (2026-12-10)

- 디자인은 A안 (`31746de`: 밝은 바탕, 프리텐다드, 네이비 첫 화면), 내용은 같은 날 전면 수정의 기준을 따른다.
- A안에 있던 "오류율 제로", "오류 0%", "매출 7.5배", "하루 커피 한 잔 값", "모든 SNS", "확인 예정" 문구는 뺐다.
- A안에는 시작 단계 구획이 없어 설치 · 설치 지원 · PC 켜 둠 조건을 가격 목록에 넣었다.

## 노무 · 법률 전용으로 좁힘 (2026-12-10)

- 이 페이지에서는 의료 · 세무 · 회계를 언급하지 않는다.
- 첫 화면 아래 띠: 20년 전문직 대표 직접 개발 / 판례 · 법령 3중 점검 / 블로그 · 유튜브 · 인스타 · 틱톡 · 클립 자동 업로드.

## 차분한 아이보리 시안으로 교체 (2026-12-10)

- 김소연 님이 준 `SFAU 랜딩페이지 디자인.html` 을 그대로 옮겼다. 이 아래가 지금 기준이고, 위의 어두운 디자인 · A안 기록은 지난 것이다.
- 색: 아이보리 바탕 #FAF7F0, 딥네이비 #12305E, 옅은 황동색 #A98A54. 어두운 배경 구획은 쓰지 않는다.
- 글꼴: 제목 Noto Serif KR, 본문 Pretendard. 명조를 쓰지 않던 기존 취향과 다르지만 김소연 님이 고른 시안이라 따른다.
- 구조: 페이지 본문은 `src/pages/index.astro` 한 파일이다. 움직이는 부품은 `Player.jsx` (영상 고르기), `ContactForm.jsx` (상담 양식), `src/scripts/page.js` (예시 업종 · 점검 연출 · 점검 탭 · AI 비용 계산).
- 시안에서 옮기지 않은 것: 디자인 노트와 수정 프롬프트 구획, "수정 프롬프트 받기" 버튼, "세무 · 의료 준비 중" 문구 (이 페이지에서는 언급하지 않기로 함).
- 시안과 다르게 한 것: 결과물 구획의 숏폼 그림 두 장 자리에 실제 영상 고르기를 넣고, 블로그 예시 아래에 실제 블로그 이미지 5장을 넣었다. 마무리 카드에는 상담 양식을 넣었다.
- 실제 영상 · 블로그 주소와 화면 캡처는 `index.astro` 맨 위 목록에 넣는다. 비어 있으면 화면에 나오지 않는다.

## 첫 화면 오른쪽 그림 (2026-12-11)

- 숏폼 · 블로그 예시 카드 두 장은 채널 띠 아래 `#preview` 구획으로 내렸다. 두 업종의 글을 겹쳐 두어 탭을 눌러도 높이가 바뀌지 않는다.
- 첫 화면 오른쪽은 그림 한 장이다 (`public/assets/img/hero-art.webp`). 김소연 님 주문: 신뢰를 주면서 현대적이고 디지털적인 느낌.
- 내용: 반투명 유리 문서 세 장이 황동 고리 세 개를 지나고 (3중 점검), 앞에 남색 유리 확인 도장이 놓여 있다. 가장자리는 둥근 마스크로 바탕에 녹인다.
- 힉스필드 gpt_image_2_6, 1:1, 한 장.

```text
Premium minimal 3D product render for a legal-tech landing page hero. Centered composition with generous empty margin on a seamless warm ivory background (#FAF7F0), soft studio light from the upper left, gentle soft shadow on the ivory floor. Subject: three thick rounded sheets of frosted translucent glass, like blank document pages, floating upright in a staggered row with slight depth, each sheet with faint embossed horizontal lines but no readable writing. The sheets pass through three thin polished brass rings, one ring per sheet, suggesting three checkpoints. In front, a solid deep navy blue (#12305E) glossy glass seal disc with a single clean embossed check mark, tilted slightly toward the camera. Materials limited to frosted clear glass, deep navy glass, and muted brushed brass (#A98A54). Calm, trustworthy, modern, digital, precise. Solid volumes with soft speculars, no line art, no wireframes. No people, no hands, no text, no letters, no numbers, no logos, no bright yellow, no dark background.
```

## 회사 소개 문구 (2026-12-11, 대표님)

- 로고 아래 영문: SPECIALIST FIRM ADVANCEMENT UNION.
- 도입 사례 다음에 `#about` 회사 소개 구획: "전문직 브랜드 성장 플랫폼", 한 줄 소개, 사업 영역 다섯 가지, "전문직의 브랜드를 키우는 전문직 마케팅 그룹".
- 세무사 · 회계사는 회사 사업 영역 목록에만 나온다. 프로그램 설명은 노무 · 법률 전용 그대로다.
