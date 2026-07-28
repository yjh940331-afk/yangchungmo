/**
 * 사이트의 모든 텍스트/데이터를 이 파일에서 관리합니다.
 * 컴포넌트 코드를 수정하지 않고 이 파일만 고쳐서 콘텐츠를 교체할 수 있습니다.
 *
 * 이미지·PDF 경로는 asset() 헬퍼를 통과합니다.
 * .env 에 VITE_R2_PUBLIC_BASE_URL 을 설정하면 Cloudflare R2 공개 URL로 자동 전환됩니다.
 * (예: VITE_R2_PUBLIC_BASE_URL=https://pub-xxxx.r2.dev)
 */

const R2_BASE = (import.meta.env.VITE_R2_PUBLIC_BASE_URL as string | undefined)?.replace(/\/$/, '') ?? ''

export function asset(path: string): string {
  if (/^https?:\/\//.test(path)) return path
  return R2_BASE ? `${R2_BASE}${path}` : path
}

// ---------------------------------------------------------------------------
// 사이트 기본 정보
// ---------------------------------------------------------------------------

export const site = {
  name: '양충모',
  title: '양충모 | 시민과 함께하는 경제도시 남원',
  description: '양충모 남원시장의 걸어온 길, 시정 비전, 언론 보도와 기록을 소개합니다.',
  url: 'https://yangchungmo.kr',
}

// ---------------------------------------------------------------------------
// Header / 내비게이션
// ---------------------------------------------------------------------------

export interface NavItem {
  label: string
  href: string
}

export const nav: NavItem[] = [
  { label: '영상', href: '#media' },
  { label: '현장', href: '#gallery' },
  { label: '소개', href: '#about' },
  { label: '비전', href: '#vision' },
  { label: '시정 기록', href: '#records' },
  { label: '일지', href: '#journal' },
  { label: '걸어온 길', href: '#career' },
]

// ---------------------------------------------------------------------------
// Hero
// ---------------------------------------------------------------------------

export const hero = {
  position: '더불어민주당 · 전북특별자치도 남원시장',
  headline: '예산을 아는 시장,\n시민과 함께 남원의 경제를 다시 세웁니다.',
  subheadline:
    '기획재정부와 새만금개발청에서 쌓은 예산·재정·정책 경험을 남원의 변화와 시민의 삶으로 연결하겠습니다.',
  badges: ['경제도시', '시민주권', '국가예산', '청렴행정', '현장소통'],
  profileImage: asset('/images/yang-conversation.jpg'),
  profileImageAlt: '대화를 나누는 양충모 남원시장',
  ctas: [
    { label: '영상 보기', href: '#media', variant: 'primary' as const },
    { label: '현장 보기', href: '#gallery', variant: 'secondary' as const },
  ],
}

// ---------------------------------------------------------------------------
// About
// ---------------------------------------------------------------------------

export const about = {
  title: '남원을 위한 경제행정가',
  body: '양충모는 예산과 정책의 현장에서 쌓은 경험을 바탕으로 남원의 새로운 도약을 준비하는 경제행정가입니다. 중앙정부와 공공기관에서 쌓은 협력 경험을 남원의 미래 성장, 지역경제 회복, 시민이 체감하는 변화로 연결하는 것을 목표로 합니다.',
  photo: {
    image: asset('/images/official/staff-meeting.jpg'),
    alt: '민선9기 첫 간부회의를 주재하는 양충모 남원시장',
  },
  // 인적사항 — 검증된 공개 정보만 (민주당 인물 프로필 형식 참고)
  facts: [
    { label: '출생', value: '1963년' },
    { label: '소속', value: '더불어민주당' },
    { label: '현직', value: '전북특별자치도 남원시장 (민선9기)' },
  ],
  cards: [
    {
      title: '예산을 아는 행정',
      description: '국가 재정과 예산 편성의 실무를 경험한 전문성으로 남원의 재정 운용을 설계합니다.',
    },
    {
      title: '시민과 함께하는 시정',
      description: '현장의 목소리에서 출발하는 정책, 시민이 주체가 되는 시정을 지향합니다.',
    },
    {
      title: '청렴과 성과',
      description: '깨끗한 공직문화 위에서 시민이 체감하는 성과를 만들어 갑니다.',
    },
  ],
}

// ---------------------------------------------------------------------------
// 숫자 밴드 — 검증된 경력 숫자만 사용합니다 (임의 수치 금지)
// ---------------------------------------------------------------------------

export const stats: { items: { text: string }[] } = {
  items: [
    { text: '제34회 행정고시 합격' },
    { text: '제4대 새만금개발청장' },
    { text: '민선9기 남원시장' },
  ],
}

// ---------------------------------------------------------------------------
// 인용구 밴드 (About 뒤에 표시)
// ---------------------------------------------------------------------------

export const quote = {
  text: '시민과 함께하는 경제도시 남원',
  source: '민선9기 시정 비전',
  // 배경: 지리산 능선 (Wikimedia Commons, CC BY 2.0, eimoberg — 푸터 출처 표기)
  background: asset('/images/jirisan-ridge.jpg'),
}

// ---------------------------------------------------------------------------
// 남원 풍경 밴드 (Vision 뒤에 표시)
// ---------------------------------------------------------------------------

export const place = {
  image: asset('/images/gwanghallu.jpg'),
  alt: '남원 광한루원의 정자와 연못 풍경',
  caption: '남원 광한루원',
  description: '문화유산과 미래산업이 함께 자라는 도시, 남원',
}

// ---------------------------------------------------------------------------
// Career Timeline
// 구체 연도는 검수 전까지 표기하지 않습니다. year 필드는 검수 후 채워 넣으세요.
// ---------------------------------------------------------------------------

export interface CareerItem {
  title: string
  year?: string // 검수 후 입력 (예: '2021')
  note?: string
  status?: '현' | '전' // 정치인 약력 표기 관행: 현) / 전)
}

export interface CareerGroup {
  label: string
  labelEn: string
  items: CareerItem[]
}

export const career: { title: string; caption: string; groups: CareerGroup[] } = {
  title: '걸어온 길',
  caption: '세부 연도와 재임 기간은 공식 약력 검수 후 업데이트됩니다.',
  groups: [
    {
      label: '학력',
      labelEn: 'Academic',
      items: [
        { title: '남원중학교 졸업' },
        { title: '전라고등학교 졸업' },
        { title: '연세대학교 경제학과 졸업' },
        { title: '서울대학교 행정대학원 행정학 석사' },
        { title: '듀크대학교 대학원 정책학 석사' },
      ],
    },
    {
      label: '중앙정부',
      labelEn: 'Government',
      items: [
        { title: '제34회 행정고시 합격' },
        { title: '기획재정부 성장전략정책관', status: '전' },
        { title: '기획재정부 공공정책국장', status: '전' },
        { title: '기획재정부 경제예산심의관', status: '전' },
        { title: '기획재정부 재정관리관', status: '전' },
        { title: '제4대 새만금개발청장', status: '전' },
      ],
    },
    {
      label: '공공기관 · 지역',
      labelEn: 'Public Service',
      items: [
        { title: '경기도경제과학진흥원 이사장', status: '전' },
        { title: '전북대학교 특임교수', status: '전' },
        { title: '전북특별자치도 감사위원회 위원장', status: '전' },
      ],
    },
    {
      label: '남원시',
      labelEn: 'Namwon',
      items: [{ title: '전북특별자치도 남원시장', note: '민선9기', status: '현' }],
    },
  ],
}

// ---------------------------------------------------------------------------
// Vision
// ---------------------------------------------------------------------------

export interface VisionCard {
  title: string
  description: string
}

export const vision: { title: string; subtitle: string; cards: VisionCard[] } = {
  title: '시정 비전',
  subtitle: '시민과 함께하는 경제도시 남원을 향한 다섯 가지 약속',
  cards: [
    {
      title: '경제도시 남원',
      description: '국가예산 확보와 미래 성장동력 발굴로 지역경제의 체질을 바꿉니다.',
    },
    {
      title: '시민주권 행정',
      description: '시민이 정책의 대상이 아니라 시정의 주체가 되는 행정을 지향합니다.',
    },
    {
      title: '청렴한 공직문화',
      description: '청렴하게 일하는 공직자가 존중받고 시민에게 신뢰받는 시정을 만듭니다.',
    },
    {
      title: '청년과 농업의 미래',
      description: '농업 기반을 지키고 청년이 머물 수 있는 일자리와 정주환경을 넓힙니다.',
    },
    {
      title: '문화와 미래산업',
      description: '남원의 문화유산과 미래산업을 연결해 지속 가능한 도시 경쟁력을 만듭니다.',
    },
  ],
}

// ---------------------------------------------------------------------------
// 취임 초기 시정 기록 (First Moves)
// "성과"로 과장하지 않고 "기록/초기 행보/시정 방향"으로만 표현합니다.
// ---------------------------------------------------------------------------

export interface RecordItem {
  label: string
  title: string
  description: string
}

export const firstMoves: { title: string; subtitle: string; items: RecordItem[] } = {
  title: '취임 초기 시정 기록',
  subtitle: '민선9기 남원시정의 초기 행보와 방향을 기록합니다.',
  items: [
    {
      label: '시정 비전',
      title: '민선9기 시정 비전 발표',
      description: '"시민과 함께하는 경제도시 남원"을 민선9기 시정 비전으로 제시했습니다.',
    },
    {
      label: '1호 결재',
      title: '2026년 제3회 추가경정예산 편성 계획',
      description: '취임 후 첫 결재로 추가경정예산 편성 계획에 서명하며 시정을 시작했습니다.',
    },
    {
      label: '재정 방향',
      title: '민생·농업·청년 중심의 재정 투입',
      description: '민생 안정, 농업 기반, 청년 정주환경 개선을 중심으로 재정 투입 방향을 잡았습니다.',
    },
    {
      label: '시정 운영',
      title: '국가예산 확보와 지역경제 회복',
      description: '국가예산 확보와 지역경제 회복을 중심에 둔 시정 운영 방향을 밝혔습니다.',
    },
  ],
}

// ---------------------------------------------------------------------------
// 시정 일지 (Journal)
// 최신 항목이 위로 오도록 정렬합니다. 날짜가 확인되지 않은 항목은 월까지만 표기합니다.
// ---------------------------------------------------------------------------

export interface JournalEntry {
  date: string // 표기용 (예: '2026. 07. 07.' 또는 '2026. 07.')
  tag: string // 분류 (선거 / 취임 / 재정 / 현장 / 보고회 등)
  title: string
  note?: string
}

export const journal: {
  title: string
  subtitle: string
  caption: string
  entries: JournalEntry[]
} = {
  title: '시정 일지',
  subtitle: '민선9기 남원시정의 주요 행보를 날짜순으로 기록합니다.',
  caption: '일지는 시정 진행에 따라 계속 업데이트됩니다.',
  entries: [
    {
      date: '2026. 07. 07.',
      tag: '보고회',
      title: '미래산업농정국 2026년 주요업무계획 보고회 주재',
    },
    {
      date: '2026. 07.',
      tag: '현장',
      title: '읍면동 순회 현장소통 간담회',
      note: '민선9기 출범과 함께 읍면동을 직접 찾아 시민 의견을 듣고 있습니다.',
    },
    {
      date: '2026. 07.',
      tag: '현장',
      title: '노인복지관 · 남원향교 등 시민 현장 방문',
    },
    {
      date: '2026. 07.',
      tag: '재정',
      title: '1호 결재 — 2026년 제3회 추가경정예산 편성 계획',
      note: '취임 후 첫 결재로 민생·농업·청년 중심의 재정 방향을 제시했습니다.',
    },
    {
      date: '2026. 07. 01.',
      tag: '취임',
      title: '민선9기 전북특별자치도 남원시장 취임',
      note: '취임 후 만인의총을 찾아 참배했습니다.',
    },
    {
      date: '2026. 06. 03.',
      tag: '선거',
      title: '제9회 전국동시지방선거 남원시장 당선',
    },
  ],
}

// ---------------------------------------------------------------------------
// 현장 갤러리 — "시민 곁에서"
// 사진은 권리(초상권·저작권) 확인 후 public/images/gallery/ 에 넣고
// available 을 true 로 바꾸세요. 확인 전에는 자리표시 타일이 표시됩니다.
// ---------------------------------------------------------------------------

export interface GalleryItem {
  image: string
  alt: string
  caption: string
  date?: string
  available: boolean
}

export const gallery: { title: string; subtitle: string; notice: string; items: GalleryItem[] } = {
  title: '시민 곁에서',
  subtitle: '현장에서 시민을 만나는 순간들을 기록합니다.',
  notice: '현장 사진은 초상권·저작권 확인 후 게시합니다.',
  items: [
    {
      image: asset('/images/gallery/inauguration.jpg'),
      alt: '민선9기 남원시장 취임식 행사장에서 참석자들과 함께한 모습',
      caption: '민선9기 취임식',
      date: '2026. 07.',
      available: true,
    },
    {
      image: asset('/images/gallery/maninuichong.jpg'),
      alt: '취임 후 만인의총을 찾아 참배하는 모습',
      caption: '만인의총 참배',
      date: '2026. 07.',
      available: true,
    },
    {
      image: asset('/images/gallery/tour.jpg'),
      alt: '읍면동 순회 현장소통 간담회에서 발언하는 모습',
      caption: '읍면동 순회 현장소통',
      date: '2026. 07.',
      available: true,
    },
    {
      image: asset('/images/gallery/welfare.jpg'),
      alt: '노인복지관을 방문해 어르신들과 인사를 나누는 모습',
      caption: '노인복지관 방문',
      date: '2026. 07.',
      available: true,
    },
    {
      image: asset('/images/gallery/hyanggyo.jpg'),
      alt: '남원향교를 방문해 시민과 인사를 나누는 모습',
      caption: '남원향교 방문',
      date: '2026. 07.',
      available: true,
    },
    {
      image: asset('/images/gallery/briefing.jpg'),
      alt: '2026년 주요업무계획 보고회를 주재하는 모습',
      caption: '주요업무계획 보고회',
      date: '2026. 07.',
      available: true,
    },
  ],
}

// ---------------------------------------------------------------------------
// Media (언론 보도)
// 기사 본문·언론사 이미지는 사용하지 않습니다. 제목/언론사/날짜/짧은 요약/원문 링크만 둡니다.
// sourceUrl 은 확인된 실제 URL 로 교체하세요. '#' 이면 버튼이 비활성 안내로 표시됩니다.
// ---------------------------------------------------------------------------

export interface MediaItem {
  outlet: string
  date: string // YYYY-MM-DD
  title: string
  summary: string
  sourceUrl: string
}

export const media: { title: string; subtitle: string; items: MediaItem[] } = {
  title: '영상으로 보는 양충모',
  subtitle: '인터뷰와 보도 영상을 한눈에 확인하세요.',
  items: [
    {
      outlet: '헬로tv뉴스',
      date: '2026-01-20',
      title: '양충모 전 청장, 남원시장 출마…"3중 위기" 구원투수 자임',
      summary: '출마 선언과 남원 시정 구상에 대한 지역 뉴스 보도입니다.',
      sourceUrl: 'https://www.youtube.com/watch?v=x4EC5iaddtY',
    },
    {
      outlet: '전주MBC News',
      date: '2026-06-03',
      title: '[당선소감] 양충모 남원시장 당선자',
      summary: '남원시장 당선 직후 소감을 전한 방송 영상입니다.',
      sourceUrl: 'https://www.youtube.com/watch?v=DNh6ccNejgA',
    },
    {
      outlet: '헬로tv뉴스',
      date: '2026-06-03',
      title: "남원시장에 양충모 '당선'…기재부 출신 '경제시장' 시동",
      summary: '당선 결과와 경제 중심 시정 방향을 다룬 지역 뉴스 영상입니다.',
      sourceUrl: 'https://www.youtube.com/watch?v=BtEGtjaeva0',
    },
    {
      outlet: 'JTV뉴스',
      date: '2026-06-05',
      title: "63년생 동갑내기⋯남원 '양충모', 임실 '한득수' 당선",
      summary: '지역 단체장 당선 소식을 묶어 전한 방송 뉴스입니다.',
      sourceUrl: 'https://www.youtube.com/watch?v=mBg7tGeJcB0',
    },
    {
      outlet: 'KBS전주',
      date: '2026-06-17',
      title: '[당선인에게 듣는 지역의 미래] 남원시장 양충모 당선인',
      summary: '당선인 인터뷰 형식으로 남원의 향후 방향을 다룬 영상입니다.',
      sourceUrl: 'https://www.youtube.com/watch?v=l35VLnB8n8I',
    },
    {
      outlet: '헬로tv뉴스',
      date: '2026-07-02',
      title: "'시민 주권 시대' 외친 양충모 남원시장, 알맹이는?",
      summary: '민선9기 시정 방향과 시민주권 메시지를 점검한 지역 뉴스 영상입니다.',
      sourceUrl: 'https://www.youtube.com/watch?v=vfVQTavd7UQ',
    },
  ],
}

export interface InstagramItem {
  image: string
  alt: string
  caption: string
}

export const instagram: {
  username: string
  href: string
  label: string
  title: string
  subtitle: string
  items: InstagramItem[]
} = {
  username: 'yangcm01',
  href: 'https://www.instagram.com/yangcm01/',
  label: 'Instagram',
  title: '@yangcm01',
  subtitle: '남원과 시정 키워드',
  items: [
    {
      image: asset('/images/official/population-city.jpg'),
      alt: '해질녘 남원 시가지와 강변 전경',
      caption: '남원 전경',
    },
    {
      image: asset('/images/official/participation-city.jpg'),
      alt: '시민 참여와 소통을 상징하는 이미지',
      caption: '참여도시',
    },
    {
      image: asset('/images/official/economy-city.jpg'),
      alt: '성장과 경제를 상징하는 상승 화살표 이미지',
      caption: '경제도시',
    },
    {
      image: asset('/images/official/culture-city.jpg'),
      alt: '꽃이 핀 남원 광한루원 풍경',
      caption: '문화도시',
    },
    {
      image: asset('/images/official/welfare-city.jpg'),
      alt: '초록 잔디 위를 뛰는 가족 이미지',
      caption: '복지도시',
    },
  ],
}

// ---------------------------------------------------------------------------
// Press Kit (자료실)
// 파일은 public/press/ 에 두거나, R2 업로드 후 asset() 경로를 유지하면 됩니다.
// ---------------------------------------------------------------------------

export interface PressKitItem {
  title: string
  description: string
  fileUrl: string
  fileLabel: string
  available: boolean // 실제 파일 업로드 후 true 로 변경
}

export const pressKit: { title: string; subtitle: string; notice: string; items: PressKitItem[] } = {
  title: '자료실',
  subtitle: '언론·기관용 공식 자료를 제공합니다.',
  notice: '사진과 자료는 권리 확인 후 사용해 주세요.',
  items: [
    {
      title: '공식 약력',
      description: '양충모 시장의 공식 약력과 짧은 소개문',
      fileUrl: asset('/press/yang-bio.pdf'),
      fileLabel: 'PDF 다운로드',
      available: false,
    },
    {
      title: '프로필 사진',
      description: '공식 프로필 사진 모음 (고해상도)',
      fileUrl: asset('/press/yang-profile.zip'),
      fileLabel: 'ZIP 다운로드',
      available: false,
    },
    {
      title: '보도자료',
      description: '최근 보도자료 모음',
      fileUrl: asset('/press/yang-press-release.pdf'),
      fileLabel: 'PDF 다운로드',
      available: false,
    },
  ],
  }

// ---------------------------------------------------------------------------
// Contact
// 개인정보 수집 폼·문의 폼은 두지 않습니다. 링크와 안내만 제공합니다.
// ---------------------------------------------------------------------------

export interface ContactLink {
  label: string
  href: string
  description?: string
}

export const contact: {
  title: string
  subtitle: string
  officialNotice: string
  links: ContactLink[]
  email: { label: string; address: string }
} = {
  title: '연결하기',
  subtitle: '개인 기록은 인스타그램에서, 민원과 행정 정보는 남원시청 공식 창구에서 확인해 주세요.',
  officialNotice: '공식 민원은 남원시청 공식 창구를 이용해 주세요.',
  links: [
    {
      label: 'Instagram @yangcm01',
      href: 'https://www.instagram.com/yangcm01/',
      description: '현장 사진과 짧은 기록',
    },
    {
      label: '남원시청 공식 홈페이지',
      href: 'https://www.namwon.go.kr/',
      description: '행정 민원·시정 소식',
    },
  ],
  email: { label: '언론 문의 이메일', address: 'contact@yangchungmo.kr' },
}

// ---------------------------------------------------------------------------
// Footer
// ---------------------------------------------------------------------------

export interface SourceItem {
  label: string
  url?: string // 확인된 실제 URL 로 교체
}

export const footer: {
  copyright: string
  disclaimer: string
  updated: string
  sourcesTitle: string
  sources: SourceItem[]
} = {
  copyright: '© 2026 Yang Chungmo. Personal archive site.',
  disclaimer:
    '본 사이트는 양충모 개인 페이지이며, 공식 행정 민원 창구가 아닙니다. 공식 민원은 남원시청 공식 창구를 이용해 주세요.',
  updated: '본 페이지의 기록은 2026년 7월 기준입니다.',
  sourcesTitle: '출처 / 참고자료',
  sources: [
    { label: '연합뉴스 인터뷰 (2026-06-04)' },
    { label: '남원시 보도자료 (2026-07-01)' },
    { label: '전북도민일보 (2026-07-02)' },
    { label: '전주MBC (2026-05-20)' },
    {
      label: '인물·현장·시정 사진: 남원시청 열린시장실 제공',
      url: 'https://www.namwon.go.kr/mayor/index.do',
    },
    {
      label: '경력 참고: 위키백과 — 양충모',
      url: 'https://ko.wikipedia.org/wiki/%EC%96%91%EC%B6%A9%EB%AA%A8',
    },
    { label: '학력 확인: 사용자 제공 정보 (남원중학교, 전라고등학교)' },
    {
      label: 'Instagram 계정: 양충모 (@yangcm01)',
      url: 'https://www.instagram.com/yangcm01/',
    },
    {
      label: '지리산 사진: eimoberg, CC BY 2.0, Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Korea-Mountain-Jirisan-01.jpg',
    },
    {
      label: '광한루원 사진: Public Domain, Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Gwanghalluwon_Garden3.jpg',
    },
  ],
}
