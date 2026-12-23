# M PRO (멀티프로페셔널) 공식 홈페이지

1984년 한국영상프로덕션으로 출발한 **M PRO(멀티프로페셔널)** 의 반응형 공식 홈페이지이자 영업용 랜딩페이지입니다.
정적 HTML · CSS · JavaScript로만 구성되어 있어 별도 빌드 없이 **GitHub Pages에 바로 배포**할 수 있습니다.

- 저장소: `nasc1956-debug/Mpro-official` (public, `main` 브랜치 `/` 루트)
- 배포 예정 주소: `https://nasc1956-debug.github.io/Mpro-official/`

---

## 1. 폴더 구조

```
mpro/site/
├── index.html          메인 공식 홈페이지 (단일 페이지 + 앵커 섹션)
├── privacy.html        개인정보 처리 안내 (제작 의뢰 접수 관련)
├── css/
│   └── style.css       전체 스타일 (다크 네이비 · 스틸 블루 · 골드 테마 / 반응형)
├── js/
│   ├── config.js       ★ 설정 파일 (연락처 · 블로그 · Google Form 링크)
│   └── main.js         메뉴 · 스크롤 · 등장 효과 · 문의 링크 · 갤러리 라이트박스 동작
├── media/
│   ├── mpro-official-main-web.mp4  ★ 대표 메인 영상 — M PRO 공식 회사소개 홍보영상 (HD 1280×720, 3분 50초, H.264 CRF26+AAC 128k, +faststart, 약 42.5MB)
│   ├── mpro-full-promo-web.mp4     보조 — M PRO AI 제작 홍보영상 (FHD 1920×1080, 약 38.7MB)
│   ├── mpro-full-promo-poster.jpg  AI 제작 홍보영상 포스터 (1600×900)
│   ├── mpro-control-room-10s.mp4   조종실 지시·편집 현장 10초 클립 (FHD 1920×1080, 약 2.7MB)
│   └── mpro-control-room-poster.jpg 조종실 클립 포스터 (1280×720)
├── assets/
│   ├── favicon.svg     사이트 아이콘
│   ├── poster-official-main.jpg  대표 메인 영상 포스터 (1280×720, 00:05 해양플랜트 장면)
│   ├── og-cover.png    SNS/OG 대표 이미지 (1200×630)
│   ├── gallery/        현장 사진 14장 — gallery-01~12.jpg (1600px 폭, JPG q82) + gallery-13.jpg (1000×563, 블로그 영상 대표 장면) + director-v4.jpg (1600×900, q84)
│   └── blog/           blog-mpro-pr.jpg — 블로그 「M PRO PR」 글 카드 썸네일 (1000×536)
├── robots.txt          검색 로봇 안내 + sitemap 위치
├── sitemap.xml         검색엔진용 사이트맵
├── .gitignore
└── README.md
```

> 위 구조는 `mpro/site/` 폴더 안의 내용을 `Mpro-official` 저장소의 **루트(`/`)** 에 그대로 올리는 기준입니다.

---

## 2. 페이지 구성 (index.html)

| # | 섹션 | 내용 |
|---|---|---|
| 00 | Header | 로고, 주요 메뉴 7개(대표 영상 · 회사소개 · 사업분야 · 주요 프로젝트 · 현장 갤러리 · 보유 장비 · 블로그), `제작 의뢰` 버튼, 모바일 메뉴, 스크롤 진행선 |
| 01 | Hero | 40여 년 조선해양 현장 기록 + AI 영상 콘텐츠 / CTA `제작 의뢰·문의하기`, `포트폴리오 보기` / 핵심 지표 패널 |
| 01 | Film Showcase | **[대표] M PRO 공식 회사소개 홍보영상**(3분 50초 · HD 720p, 전체 폭 배치 `film-card-featured`) + [보조] **M PRO AI 제작 홍보영상**(2분 48초 · FHD 1080p) + **조종실 지시·편집 현장 10초 클립** (`preload="metadata"` + `poster`) |
| 02 | About M PRO | 회사 소개, 핵심 사실 4개(1984 · 40+ · 6대 분야 · Offshore), 핵심 역량 4카드, 원스톱 제작 시스템 |
| 03 | Business | 6대 사업 분야 카드(조선해양·플랜트 / 드론·항공 / AI 영상 / 타임랩스·다큐 / 방송·광고 / 사진 앨범·아카이브) — 카드별 `이 분야 문의하기` |
| 04 | Projects & History | 1984 → 2027 타임라인. 2027년 우성 관광개발 프로젝트는 **`예정` 배지**와 각주로 예정 사업임을 명시 |
| 05 | Field Gallery | 현장 사진 14컷 반응형 그리드(조선해양·FPSO·드론·해상풍력 13장 + 조종실 대표 컷) — 클릭 시 라이트박스 모달(←/→ 이동, Esc·배경 클릭 닫기, 모바일 스와이프) |
| 06 | Equipment | 4K·8K 시네마 카메라, 대형 항공 드론, 지상파 방송용 스위처 시스템, 후반 제작·마스터링 |
| 07 | Process | 문의·상담 → 기획·견적 → 촬영·AI 제작 → 검수·납품 4단계 |
| 08 | FAQ | 자주 묻는 질문 6개 (접기/펼치기 + FAQPage 구조화 데이터 연동) |
| 09 | Blog & Exhibition | M PRO 전시장 · 공식 네이버 블로그(`https://blog.naver.com/mprokr`) 연동 카드 + **블로그 주요 기록** 6장 카드(대표 글 제목·분류·날짜·요약, 각 글 링크) |
| 10 | Contact | `신청서 폼으로 접수` 흐름 3단계 + 문의 카드(신청서 폼 / 이메일 / 담당 / 이메일·블로그·주소) |
| — | Footer | 사업 분야·바로가기 링크, 연락처, 개인정보 처리 안내 링크 |

- SEO: title / description / keywords / canonical / Open Graph / Twitter Card
- 구조화 데이터(JSON-LD): `Organization`, `WebSite`, `FAQPage`, `VideoObject` 3건(공식 회사소개 홍보영상·AI 제작 홍보영상·조종실 클립)
- 접근성: 건너뛰기 링크, 시맨틱 태그, `aria-*`, 키보드 포커스, `prefers-reduced-motion` 대응, 이미지 대체 텍스트(장식 SVG는 `aria-hidden`)

---

## 3. 로컬에서 미리보기

```bash
cd mpro/site
python3 -m http.server 8080
# 브라우저에서 http://localhost:8080/ 열기 (모바일은 개발자도구 기기 모드로 확인)
```

별도 서버 없이 `index.html` 파일을 더블클릭해 열어도 대부분 동작하지만,
링크·구조화 데이터 확인은 로컬 HTTP 서버 사용을 권장합니다.

---

## 4. ★ 설정 파일 (`js/config.js`) — Google Forms 연동 방법

모든 연락처·링크는 `js/config.js` 한 곳에서 관리합니다.

```js
window.MPRO_CONFIG = {
  brandName: "M PRO",
  email: "nasc1956@naver.com",
  blogUrl: "https://blog.naver.com/mprokr",
  address: "부산시 연제구 고분로20번길 60",
  googleFormUrl: "",                       // ← 3단계에서 Google Form 링크 입력
  mailSubjectDefault: "M PRO 제작 의뢰 문의"
};
```

### 3단계: Google Forms 신청서를 만든 뒤 (한 줄만 교체)

1. `nasc1956@gmail.com` 계정으로 **M PRO 영상·콘텐츠 제작 상담 및 의뢰서** Google Form을 생성합니다.
2. Form의 **보내기 → 링크** 에서 URL을 복사합니다. (예: `https://forms.gle/xxxxxxxx`)
3. `js/config.js` 의 `googleFormUrl: ""` 안에 그 URL을 붙여넣습니다.
4. 커밋 후 push하면 끝입니다. 별도 수정 없이 홈페이지의 모든 `신청서 폼으로 접수` 버튼이 해당 Form으로 연결됩니다.

### 현재 상태 (googleFormUrl이 빈 값일 때)

- `신청서 폼으로 접수` 버튼 → **이메일 앱이 열리며** `nasc1956@naver.com` 으로 문의 메일이 작성됩니다.
  (제목·본문에 희망 분야·프로젝트명·일정·예산 항목이 미리 채워집니다.)
- 문의 카드 제목 옆에 `온라인 신청서 준비 중` 배지와 안내 문구가 자동 표시됩니다.
- `googleFormUrl` 이 채워지면 배지·안내 문구가 자동으로 숨겨지고 버튼이 새 창으로 Form을 엽니다.

### 사업 분야 카드의 `이 분야 문의하기`

카드를 누르면 Contact 섹션으로 이동하며, 선택한 분야가
`선택한 문의 분야: ○○` 로 표시되고 이메일 제목·본문의 희망 분야에 자동 반영됩니다.
(`googleFormUrl` 이 채워진 뒤에는 Form 자체의 '희망 서비스' 항목을 선택하도록 안내하면 됩니다.)

---

## 5. GitHub Pages 배포 (main / 루트)

1. 저장소 `nasc1956-debug/Mpro-official` 의 **Settings → Pages** 로 이동
2. **Build and deployment → Source: Deploy from a branch**
3. **Branch: `main` / `/ (root)`** 선택 → **Save**
4. 1~2분 뒤 `https://nasc1956-debug.github.io/Mpro-official/` 접속 확인

### 배포 후 주소가 바뀌는 경우

아래 파일에 배포 주소(`https://nasc1956-debug.github.io/Mpro-official/`)가 적혀 있습니다.
저장소명·도메인이 달라지면 일괄 교체하세요.

- `index.html` — `canonical`, `og:url`, `og:image`, `twitter:image`, JSON-LD 내부 URL
- `privacy.html` — `canonical`
- `sitemap.xml` — `<loc>` 2곳
- `robots.txt` — `Sitemap` 주소

---

## 6. 콘텐츠 수정 가이드

| 바꾸고 싶은 내용 | 수정 위치 |
|---|---|
| 이메일 · 블로그 · 주소 · Form 링크 | `js/config.js` |
| 사업 분야 카드 문구 | `index.html` 의 `#business` 섹션 |
| 연혁·프로젝트 타임라인 | `index.html` 의 `#projects` 섹션 (`tl-item`) |
| FAQ 질문·답변 | `index.html` 의 `#faq` 섹션 **+** `<head>` 의 JSON-LD `FAQPage` 동일 내용 |
| 대표 영상·포스터·캡션 | `index.html` 의 `#film` 섹션 + `media/` 파일 |
| 현장 사진·캡션 | `index.html` 의 `#gallery` 섹션 + `assets/gallery/` 파일 (`data-gallery-title`, `data-gallery-desc`, `alt`) |
| 블로그 주요 기록 카드 | `index.html` 의 `#blog` 섹션 `.blog-archive-grid` + `assets/blog/` 파일 (제목·분류·날짜·요약·글 링크) |
| 개인정보 처리 안내 | `privacy.html` |
| 색상·타이포·간격 | `css/style.css` 상단 `:root` 변수 |

---

## 7. 표기 원칙 (콘텐츠 수정 시 반드시 유지)

- **전화번호(휴대폰 번호)는 홈페이지 어디에도 넣지 않습니다.** 공개 연락처는 이메일(`nasc1956@naver.com`)만 사용합니다.
- 방송사 관련 표기는 **`방송국 외주 제작`** (또는 `방송국 외주 제작 업체`)으로만 표기합니다. 특정 방송사 명칭은 사용하지 않습니다.
- 공개 승인된 사실만 게시합니다: 브랜드 `M PRO / 멀티프로페셔널`, 직함·성명 `AI콘텐츠 총괄국장 나승천`, 이메일, 블로그, 주소, 사업 분야, 나레이션 원고 기준의 연혁·장비·실적.
- **2027년 우성 관광개발 프로젝트는 예정 사업**으로 표기하고, 각주로 변동 가능성을 명시합니다.
- 확인되지 않은 실적·고객사·수상·장비 모델명·가격은 추가하지 않습니다.
- 실제 제작 이미지·영상이 준비되기 전에는 임시 스톡·AI 이미지를 실적 사진처럼 사용하지 않습니다. (현재 사이트는 장식용 벡터 그래픽만 사용)
- 이 사이트는 M PRO 전용 공간입니다. 다른 브랜드·개인 작가 활동 관련 내용·링크·계정을 섞지 않습니다.

---

## 8. 제작·검증 이력

### v3 (2026-12-23) — 블로그 동기화 점검(신규 글 없음) · 블로그 주요 기록 카드 반영
- `blog.naver.com/mprokr` 재점검: 전체 18개 글, 최신 「M PRO PR」(2026-09-17) — 06:39 점검과 동일(신규 글 0)
- `#gallery`에 미사용 안전 사진 1컷 추가 → 현장 사진 14컷 (`gallery-13.jpg` = 블로그 「BW FPSO — 스틸컷팅에서 출항까지」 영상 대표 장면, 1000×563, 조선소 골리앗 크레인·건조 중 선체)
- `#blog` 섹션 아래 **블로그 주요 기록** 카드 6장 추가(「M PRO PR」·「기상」·「항해」·「한화 인펙스 프로젝트」·「BW FPSO — 스틸컷팅에서 출항까지」·「JDN 풍력발전기 하부구조물」) — 각 카드는 해당 블로그 글로 새 창 이동
- 금지어 점검 0건, PC 1280×800 · 모바일 390×844 가로 넘침 0 · 콘솔 오류 0
- 미리보기: `downloads/mpro_blog_sync_pc.png`, `downloads/mpro_blog_sync_mobile.png`

### v2 (2026-12-23) — 대표 영상·현장 갤러리 반영
- `#film` 대표 영상 쇼케이스 섹션 추가: 전체 홍보영상 웹 최적화본(1920×1080, CRF 26, +faststart, 38.7MB) + 조종실 10초 클립(2.7MB), 각 `poster` 지정
- `#gallery` 현장 사진 13컷 반응형 그리드 + 라이트박스 모달 추가 (`gallery-06.jpg`는 하단 서명 워터마크 제거를 위해 상단 기준 16:9 크롭)
- 섹션 번호 재정렬(01~10), 배경 교차(`section-alt`) 재배치, 상단 메뉴 7개로 변경(제작 프로세스는 푸터 바로가기에 유지)
- 미리보기: `downloads/mpro_site_v2_pc_preview.png`, `downloads/mpro_site_v2_mobile_preview.png`
- 금지어 점검 0건, tracked 파일 최대 38.7MB(< 50MB)

### v1 (2026-12-23) — 초기 제작

- 제작일: 2026-12-23
- 금지어 자동 점검(grep) 결과: **0건** (전화번호 조각, 특정 방송사 명칭, 타 브랜드·출판 관련 표현 전부 없음)
- 화면 검증: PC 1280×800 / 모바일 390×844 스크린샷 캡처 완료, 320~1440px 전 구간 가로 스크롤 없음
- 미리보기 이미지: `downloads/mpro_site_pc_preview.png`, `downloads/mpro_site_mobile_preview.png`
- 상세 QA 스크린샷: `handoffs/🌐-m-pro-공식-홈페이지-로컬-제작/qa/`

### 다음 단계에서 남은 일

1. `nasc1956@gmail.com` 으로 Google Forms 신청서 + Google Sheets 주문관리 시트 구축 → `js/config.js` 의 `googleFormUrl` 에 링크 입력
2. 실제 제작 사진·영상(공개 승인분) 확보 시 포트폴리오 섹션 확장
3. GitHub Pages 활성화 확인 및 검색엔진 등록(네이버 서치어드바이저 · Google Search Console)
