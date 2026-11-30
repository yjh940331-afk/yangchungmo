# 양충모 | 시민과 함께하는 경제도시 남원

양충모 전북특별자치도 남원시장의 **개인 브랜드 / 기록형 아카이브** 사이트입니다.
선거 캠프 사이트가 아니며, 인물 소개 + 시정 기록 + 언론 아카이브 + 자료실로 구성된 정적 원페이지 사이트입니다.

- 메인 도메인: `yangchungmo.kr` (www 는 apex 로 301 리다이렉트)
- 스택: Vite + React + TypeScript (백엔드/DB/관리자 없음)
- 배포: Cloudflare Pages
- 파일 저장: 추후 Cloudflare R2

## 폴더 구조

```
yangchungmo/
├─ index.html              ← SEO 메타 (title, OG, JSON-LD, canonical)
├─ public/
│  ├─ images/              ← 프로필 사진 등 (yang-profile.jpg 를 여기에)
│  ├─ press/               ← 자료실 PDF/ZIP
│  ├─ robots.txt
│  ├─ sitemap.xml
│  └─ _redirects           ← www → apex 리다이렉트
└─ src/
   ├─ data/siteContent.ts  ← ★ 모든 텍스트·데이터를 여기서 수정
   ├─ styles/global.css    ← 디자인 (색상은 맨 위 :root 변수)
   └─ components/          ← 섹션별 컴포넌트 (수정 불필요)
```

## 설치 & 개발

```bash
npm install       # 의존성 설치
npm run dev       # 개발 서버 (http://localhost:5173)
npm run build     # 프로덕션 빌드 → dist/
npm run preview   # 빌드 결과 로컬 확인
```

## 콘텐츠 수정 방법

**코드를 몰라도 `src/data/siteContent.ts` 파일 하나만 수정하면 됩니다.**

| 수정할 내용 | siteContent.ts 의 위치 |
| --- | --- |
| 메인 카피 / 서브 카피 / 주요 버튼 | `hero` |
| 소개 문단 / 3개 카드 | `about` |
| 경력 (연도 추가 포함) | `career.groups` — 검수 후 `year: '2021'` 형태로 추가 |
| 공약 5개 분야 | `vision.cards` |
| 첫 화면 최근 현장 | `recentFields` — 사진, 설명, 원문 출처를 입력하면 시정 기록에도 추가 |
| 주요 현안·최근 기록 | `cityIssues`와 `journal.entries` — 일지는 최신순으로 입력하고 `journal.updated` 갱신. 이미 공개한 `id`는 공유 링크에 사용되므로 유지 |
| 현장 갤러리 | `gallery.items` — 사진을 `public/images/gallery/` 에 넣고 `available: true` 로 변경 |
| 언론 보도 카드 | `media.items` — `sourceUrl: '#'` 을 실제 기사 URL 로 교체 |
| 자료실·말과 글 원문 | `pressKit.items`, `pressKit.speeches` — 발행 기관의 원문 URL 입력 |
| 열린시장실 메뉴 | `mayorOfficeLinks.groups` — 남원시 공식 페이지로 연결 |
| 남원시청/SNS/이메일 링크 | `contact` |
| 푸터 고지·출처 | `footer` |

색상·폰트 크기는 `src/styles/global.css` 맨 위 `:root` 변수만 수정하면 전체에 반영됩니다.

## 프로필 사진 넣기

1. `public/images/yang-profile.jpg` 로 사진을 넣습니다 (세로형 4:5 비율 권장, 800px 이상).
2. 사진이 없으면 자동으로 "준비 중" placeholder 그래픽이 표시됩니다.
3. OG 공유 이미지는 `public/images/og-image.jpg` (1200×630 권장).

## Cloudflare Pages 배포

1. 이 저장소를 GitHub 에 push 합니다 (`https://github.com/yjh940331-afk/yangchungmo.git`).
2. Cloudflare 대시보드 → **Workers & Pages → Create → Pages → Connect to Git** 에서 저장소 선택.
3. 빌드 설정:
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Build output directory: `dist`
4. 배포 후 **Custom domains** 에서 `yangchungmo.kr` 과 `www.yangchungmo.kr` 을 모두 추가합니다.
   - www → apex 리다이렉트는 `public/_redirects` 가 처리합니다 (www 도메인이 Pages 에 연결되어 있어야 동작).
5. 추후 `yangchungmo.com`, `양충모.kr` 도 같은 방식으로 Custom domain 추가 + 리다이렉트 규칙(Bulk Redirects 또는 _redirects)으로 연결할 수 있습니다.

## Cloudflare R2 로 이미지/PDF 옮기기

1. R2 버킷 생성 → **Public access** 활성화 (또는 커스텀 도메인 연결, 예: `cdn.yangchungmo.kr`).
2. `images/`, `press/` 파일을 같은 경로 구조로 업로드합니다 (예: 버킷 안에 `/images/yang-profile.jpg`).
3. 프로젝트 루트에 `.env` 를 만들고:
   ```
   VITE_R2_PUBLIC_BASE_URL=https://pub-xxxx.r2.dev
   ```
4. 다시 빌드하면 `siteContent.ts` 의 `asset()` 헬퍼가 모든 이미지/PDF 경로를 R2 URL 로 자동 전환합니다.
   - Cloudflare Pages 에서는 **Settings → Environment variables** 에 같은 값을 등록하세요.

## 사진 라이선스

현재 포함된 풍경 사진과 출처(푸터 '출처/참고자료'에도 표기됨):

- `images/jirisan-ridge.jpg` — 지리산 능선. [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Korea-Mountain-Jirisan-01.jpg), **CC BY 2.0, 작가 eimoberg** → 출처 표기를 삭제하면 안 됩니다.
- `images/gwanghallu.jpg` — 남원 광한루원. [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Gwanghalluwon_Garden3.jpg), **퍼블릭 도메인**.

**인물(양충모) 사진**: 프로필(`yang-profile.jpg`, `yang-conversation.jpg`)과 현장 사진(`gallery/`)은
[남원시청 열린시장실](https://www.namwon.go.kr/mayor/index.do)에 게시된 사진을 사용했습니다 (푸터 출처 표기).
공공저작물이지만 사이트에 공공누리 표시가 명시돼 있지 않으므로, **양충모 측 검수 시 사용 양해를 한 번 확인**해 두는 것을 권합니다.
언론사 촬영 사진은 별도 저작권이 있으니 사용하지 마세요.

## 법적 / 운영 주의사항

- **개인정보 수집 금지**: 문의 폼, 뉴스레터, 지지자 DB 를 만들지 않습니다. (개인정보보호법 이슈)
- **후원/자원봉사 기능 금지**: 정치자금법·기부행위 이슈가 있으므로 MVP 에 포함하지 않습니다.
- **기사 본문·언론사 사진 사용 금지**: 언론 카드에는 제목/언론사/날짜/짧은 요약/원문 링크만 둡니다. (저작권)
- **사실관계 검수**: 경력 연도·수치 등 모든 사실은 공개 자료 또는 양충모 측 검수 후 반영합니다. 검수 전에는 확정 표기하지 않습니다.
- **공식 민원 고지**: 푸터의 "본 사이트는 개인 브랜드/기록용 사이트이며, 공식 행정 민원 창구가 아닙니다" 문구를 삭제하지 마세요.
- **무료 제작/도메인 제공 주의**: 정치인에게 무상으로 사이트·도메인을 제공하는 것은 정치자금·기부행위 해석 이슈가 있을 수 있으니 비용 처리 방식을 사전에 확인하세요.
- 정치적 공격·비방 문구, 과격한 선거운동성 표현은 넣지 않습니다.
