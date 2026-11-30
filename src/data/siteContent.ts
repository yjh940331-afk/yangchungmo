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

export function formatDate(iso: string): string {
  return `${iso.split('-').join('. ')}.`
}

// ---------------------------------------------------------------------------
// 사이트 기본 정보
// ---------------------------------------------------------------------------

export const site = {
  name: '양충모',
  wordmark: { text: '양충모입니다', image: asset('/images/yangchungmo-wordmark.png') },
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
  { label: '시정 기록', href: '#journal' },
  { label: '공약', href: '#vision' },
  { label: '소개', href: '#about' },
  { label: '영상', href: '#media' },
  { label: '현장', href: '#recent-field' },
  { label: '자료실', href: '#press-kit' },
]

// ---------------------------------------------------------------------------
// Hero
// ---------------------------------------------------------------------------

const hyanggyoVisit = {
  image: asset('/images/gallery/hyanggyo.jpg'),
  alt: '남원향교에서 시민과 두 손을 맞잡고 인사하는 양충모 남원시장',
  caption: '남원향교 방문',
  date: '2026. 07.',
}

export const hero = {
  position: '민선 9기 남원시장',
  headline: '시민과 함께하는 경제도시 남원',
  subheadline: '기획재정부와 새만금개발청에서 쌓은 예산·재정 경험을 남원 시정에 이어갑니다.',
  photo: hyanggyoVisit,
  ctas: [
    { label: '시정 기록 보기', href: '#journal', variant: 'primary' as const },
    { label: '공약 실천계획', href: '#vision', variant: 'secondary' as const },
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
        { title: '듀크대학교 공공정책학 석사' },
        { title: '가천대학교 대학원 경영학 박사' },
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

const mayorOffice = 'https://www.namwon.go.kr/mayor'
const mayorPage = (menuUid: string) => `${mayorOffice}/index.do?menuUid=${menuUid}`
const pledgePlanUrl = mayorPage('9be51b0e9e1479a4019ed81981db70af')
const officialProfileUrl = mayorPage('9be51b0e9e1479a4019ed81640507052')
const speechPostUrl = `${mayorOffice}/board/post/view.do?boardUid=9be51b0e9e1479a4019ef2fd6a2d466a&menuUid=9be51b0e9e1479a4019ed8168e2e705a&postUid=`
const inaugurationUrl = `${speechPostUrl}9be51b0f9efe03dc019f205f416440b7`
const photoPostUrl = `${mayorOffice}/board/post/view.do?boardUid=9be51b0f9e147bbd019edd7207773c49&menuUid=9be51b0e9e1479a4019ed817820b7071&postUid=`
export const photoLicenseUrl = 'https://www.kogl.or.kr/info/licenseType4.do'
const photos = {
  lacquer: {
    id: 'photo-lacquer-exhibition',
    image: asset('/images/gallery/lacquer-exhibition.jpg'),
    alt: '남원시 옻칠·갈이 교육 수료생 전시에서 옻칠 작품을 살펴보는 양충모 시장',
    caption: '옻칠·갈이 교육 수료생 전시 관람',
    date: '2026. 11. 27.',
    sourceUrl: `${photoPostUrl}9be51b0fa17c779f01a21bc4c82e2d30`,
    licenseUrl: photoLicenseUrl,
  },
  clinic: {
    id: 'photo-rural-clinic-bus',
    image: asset('/images/gallery/rural-clinic-bus.jpg'),
    alt: '농촌 왕진버스 현장에서 사업 관계자들과 인사를 나누는 양충모 시장',
    caption: '찾아가는 농촌 왕진버스 현장',
    date: '2026. 11. 25.',
    sourceUrl: `${photoPostUrl}9be51b0fa17c779f01a2158da2504f90`,
    licenseUrl: photoLicenseUrl,
  },
}

export const vision = {
  title: '민선 9기 공약 실천계획',
  subtitle: '남원시가 공개한 5대 분야 50개 사업의 실천계획을 확인할 수 있습니다.',
  planUrl: pledgePlanUrl,
  cards: [
    {
      title: '경제도시',
      description: '바이오 기업 유치와 창업 지원, 공공형 계절근로자 확대, 농업예산 단계적 확대',
    },
    {
      title: '참여도시',
      description: '시민 참여형 정책 결정, 원스톱 민원서비스, 생활체육 시설 확충',
    },
    {
      title: '인구도시',
      description: '국립의학전문대학원 설립, 전북대 남원 글로컬캠퍼스, 청년 정착 지원',
    },
    {
      title: '문화도시',
      description: '춘향제 100주년, 남원읍성권 역사문화길, 국립판소리산업 복합단지 조성',
    },
    {
      title: '복지도시',
      description: '의료·돌봄 통합 지원, 남원의료원 필수의료 기능 강화, 에너지 복지 확대',
    },
  ],
}

// ---------------------------------------------------------------------------
// 시정 일지
// 날짜는 YYYY-MM-DD 또는 YYYY-MM 형식으로 최신 항목부터 입력합니다.
// ---------------------------------------------------------------------------

export interface JournalSource {
  label: string
  url: string
}

export interface JournalEntry {
  id: string
  date: string
  status: string
  title: string
  note?: string
  sources?: JournalSource[]
  photoId?: string
}

interface RecentField {
  record: JournalEntry & { note: string; photoId: string }
  image: string
  alt: string
  source: JournalSource
}

export const recentFields: RecentField[] = [
  {
    record: {
      id: 'visiting-welfare-counseling',
      date: '2026-11-30',
      status: '자료 공개',
      title: '시민 체감형 복지행정',
      note: '남원시는 찾아가는 복지상담실 사진과 함께 맞춤형 복지서비스와 복지 사각지대 해소 활동을 소개했습니다.',
      photoId: 'photo-visiting-welfare-counseling',
    },
    image: asset('/images/gallery/visiting-welfare-counseling.jpg'),
    alt: '찾아가는 복지상담실 운영 부스 앞에 상담 인력과 함께 선 양충모 시장',
    source: { label: '남원시 주민복지과', url: `${photoPostUrl}9be51b0ea17c787a01a22ad35eaf2f88` },
  },
  {
    record: {
      id: 'chunhyang-marathon',
      date: '2026-11-28',
      status: '행사 참석',
      title: '춘향 전국 마라톤 대회',
      note: '양충모 시장이 제16회 남원 춘향 전국 마라톤 대회에 참석해 참가자들에게 인사했습니다.',
      photoId: 'photo-chunhyang-marathon',
    },
    image: asset('/images/gallery/chunhyang-marathon.jpeg'),
    alt: '춘향 전국 마라톤 대회에서 마이크를 앞에 두고 인사하는 양충모 시장',
    source: { label: '남원시 홍보전산과', url: `${photoPostUrl}9be51b0fa17c779f01a22095d6bf5f5c` },
  },
  {
    record: {
      id: 'public-market-meeting',
      date: '2026-11-19',
      status: '현장 간담회',
      title: '공설시장 상인 간담회',
      note: '양충모 시장이 공설시장 상인들과 시장의 상생·발전 방안을 논의하고 현장 건의사항을 들었습니다.',
      photoId: 'photo-public-market-meeting',
    },
    image: asset('/images/gallery/public-market-meeting.png'),
    alt: '공설시장 상인들과 마주 앉아 이야기를 나누는 양충모 시장',
    source: { label: '남원시 홍보전산과', url: `${photoPostUrl}9be51b0ea17c787a01a1f36638e64e65` },
  },
]

const medicalAnnouncement = { label: '보건복지부 소재지 발표', url: 'https://www.korea.kr/briefing/pressReleaseView.do?newsId=156783928' }
const medicalDecreeDecision = { label: '보건복지부 시행령안 발표', url: 'https://www.korea.kr/briefing/pressReleaseView.do?newsId=156790534' }
const medicalLaw = { label: '법률 원문', url: 'https://www.law.go.kr/lsInfoP.do?efYd=20261127&lsiSeq=286295' }
const medicalDecree = { label: '시행령 원문', url: 'https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=292071' }
const budgetReport = { label: '연합뉴스 예산안 보도', url: 'https://www.yna.co.kr/view/AKR20261120072700055' }
const budgetItems = { label: '아주경제 예산안 보도', url: 'https://www.ajunews.com/view/20261121093729903' }
const councilSchedule = { label: '시의회 정례회 일정', url: 'https://live.council.namwon.go.kr/board/view_board.jsp?board_id=notice&contents_no=85' }
const pledgePlan = { label: '남원시 공약 실천계획', url: pledgePlanUrl }
const chunhyangReport = { label: '뉴스1 보고회 보도', url: 'https://www.news1.kr/local/jeonbuk/6344177' }

export interface CityIssue {
  id: string
  label: string
  title: string
  status: string
  summary: string
  milestones: { date: string; title: string; sources: JournalSource[] }[]
  next: { title: string; sources: JournalSource[] }
  highlights?: {
    title: string
    items: { title: string; description: string; source?: JournalSource }[]
  }
  sources: JournalSource[]
}

export const cityIssues: CityIssue[] = [
  {
    id: 'issue-medical-school',
    label: '공공의료',
    title: '국립의전원 남원 설립',
    status: '법률·시행령 시행',
    summary: '보건복지부가 국립의학전문대학원 소재지를 남원으로 결정했습니다. 지역의 필수·공공의료를 담당할 인력을 양성하는 사업입니다.',
    milestones: [
      { date: '2026-10-01', title: '국립의학전문대학원 남원 소재지 결정', sources: [medicalAnnouncement] },
      { date: '2026-11-24', title: '설립·운영 시행령 제정안 국무회의 의결', sources: [medicalDecreeDecision] },
      { date: '2026-11-27', title: '설립·운영 법률과 시행령 시행', sources: [medicalLaw, medicalDecree] },
    ],
    next: {
      title: '복지부는 캠퍼스 건축 설계 공모와 교육과정 개발을 추진하며 2029년 개교를 목표로 하고 있습니다.',
      sources: [{ label: '보건복지부 설립준비위원회 브리핑', url: 'https://www.korea.kr/briefing/policyBriefingView.do?newsId=156783968' }],
    },
    sources: [medicalAnnouncement, medicalLaw, medicalDecree],
  },
  {
    id: 'issue-budget-2027',
    label: '2027년 남원시 본예산안',
    title: '1조 1,069억 원',
    status: '시의회 제출',
    summary: '남원시가 시의회에 제출한 2027년 본예산안은 1조 1,069억 원입니다. 2026년 본예산 대비 485억 원(4.6%) 늘어난 규모입니다.',
    milestones: [
      { date: '2026-11-20', title: '남원시, 2027년 본예산안 시의회 제출 발표', sources: [budgetReport] },
    ],
    highlights: {
      title: '예산안 주요 항목',
      items: [
        { title: '시내버스 1,000원 단일요금제', description: '손실보상금 26억 원' },
        { title: '어르신 무상교통', description: '11억 원' },
        { title: '스마트농업 육성', description: '144억 원' },
      ],
    },
    next: { title: '제285회 남원시의회 정례회에서 예산안을 심사하며, 12월 18일 제3차 본회의 의결이 예정돼 있습니다.', sources: [councilSchedule, budgetItems] },
    sources: [budgetReport, budgetItems, councilSchedule],
  },
  {
    id: 'issue-pledges',
    label: '민선 9기 공약',
    title: '5대 분야 50개 사업',
    status: '실천계획 공개',
    summary: '남원시가 경제·참여·인구·문화·복지 5개 분야에 걸쳐 50개 사업의 실천계획을 공개했습니다.',
    milestones: [
      { date: '2026-10-08', title: '민선 9기 5대 분야 50개 공약 확정 발표', sources: [pledgePlan] },
      { date: '2026-11-05', title: '춘향제 중장기 발전방안 연구용역 최종보고회', sources: [chunhyangReport] },
    ],
    highlights: {
      title: '대표 공약 진행 기록',
      items: [
        { title: '국립의전원 남원 설립 및 기능 확대', description: '11월 27일 법률·시행령 시행', source: { label: '사업 계획 PDF', url: 'https://www.namwon.go.kr/resource/mayor/images/download/3-1.pdf' } },
        { title: '남원형 청년정착 원스톱 지원체계', description: '사업 실천계획 공개', source: { label: '사업 계획 PDF', url: 'https://www.namwon.go.kr/resource/mayor/images/download/3-4.pdf' } },
        { title: '춘향제 100주년 프로젝트', description: '11월 5일 중장기 발전방안 연구용역 최종보고회', source: { label: '사업 계획 PDF', url: 'https://www.namwon.go.kr/resource/mayor/images/download/4-2.pdf' } },
      ],
    },
    next: { title: '남원시는 연구용역 결과를 제97회 춘향제 기본계획과 2030년 100주년 준비에 반영할 계획입니다.', sources: [{ label: '아주경제 보고회 보도', url: 'https://www5.ajunews.com/view/20261105112708515' }] },
    sources: [pledgePlan],
  },
]

export const journal: { updated: string; entries: JournalEntry[] } = {
  updated: '2026-11-30',
  entries: [
    ...recentFields.map(({ record, source }) => ({
      ...record,
      sources: [{ label: '열린시장실 원문', url: source.url }],
    })),
    {
      id: 'medical-school-law',
      date: '2026-11-27',
      status: '법률·시행령 시행',
      title: '국립의전원 설립·운영 법률과 시행령 시행',
      note: '남원 설립이 결정된 국립의학전문대학원의 설립·운영에 관한 법률과 시행령이 시행됐습니다.',
      sources: [medicalLaw, medicalDecree],
    },
    {
      id: 'lacquer-exhibition',
      date: '2026-11-27',
      status: '현장 방문',
      title: '남원시 옻칠·갈이 교육 수료생 전시 관람',
      note: '남원시청 강당에서 열린 옻칠·갈이 교육 수료생의 작품 전시를 찾았습니다.',
      sources: [{ label: '열린시장실 현장 기록', url: photos.lacquer.sourceUrl }],
      photoId: photos.lacquer.id,
    },
    {
      id: 'national-budget-request',
      date: '2026-11-26',
      status: '국비 반영 건의',
      title: '국회 방문, 2027년 주요 사업 국비 반영 요청',
      note: '양충모 시장은 국립의전원 설립과 피지컬 AI 물류 실증센터, 대강~대산 국도 건설 등의 국비 지원을 요청했습니다.',
      sources: [{ label: '뉴스핌 보도', url: 'https://www.newspim.com/news/view/20261126001171' }],
    },
    {
      id: 'rural-clinic-bus',
      date: '2026-11-25',
      status: '현장 방문',
      title: '찾아가는 농촌 왕진버스 현장 방문',
      note: '남원농협의 왕진버스 현장을 찾았습니다. 왕진버스는 농촌 주민에게 진료·상담과 구강검진 등을 제공했습니다.',
      photoId: photos.clinic.id,
      sources: [
        {
          label: '열린시장실 일정',
          url: `${mayorOffice}/board/post/view.do?boardUid=9be51b0f9e147bbd019edd701b723c11&menuUid=9be51b0e9e1479a4019ed8174a5f706d&postUid=9be51b0fa17c779f01a214e0a3ff0aad`,
        },
        { label: '전북연합신문 보도', url: 'https://www.jbyonhap.com/news/articleView.html?idxno=478573' },
      ],
    },
    {
      id: 'medical-school-decree',
      date: '2026-11-24',
      status: '시행령안 의결',
      title: '국립의전원 남원 설립, 운영 기준 마련',
      note: '보건복지부는 10월 1일 국립의전원 소재지를 남원으로 결정했습니다. 2029년 개교를 목표로 학생 선발과 학비 지원 등 운영 기준을 마련했습니다.',
      sources: [medicalAnnouncement, medicalDecreeDecision],
    },
    {
      id: 'budget-2027-submission',
      date: '2026-11-20',
      status: '시의회 제출',
      title: '2027년 남원시 본예산안 1조 1,069억 원',
      note: '남원시는 2026년 본예산보다 4.6% 늘어난 예산안을 시의회에 제출했다고 밝혔습니다. 스마트농업 육성에 144억 원을 편성했습니다.',
      sources: [budgetReport, councilSchedule],
    },
    {
      id: 'horse-industry-agreement',
      date: '2026-11-13',
      status: '업무협약 체결',
      title: '남원·임실·순창, 전북권 말산업 공동 추진 협약',
      note: '세 시·군은 말산업 공동 사업을 발굴하고 한국마사회 남원 유치 등에 협력하기로 했습니다.',
      sources: [{ label: '연합뉴스 보도', url: 'https://www.yna.co.kr/view/AKR20261113122300055' }],
    },
    {
      id: 'chunhyang-centennial-report',
      date: '2026-11-05',
      status: '연구용역 최종보고회',
      title: '춘향제 100주년을 앞두고 중장기 발전방안 논의',
      note: '2030년 100주년을 준비하며 남원시는 축제의 역사와 지역 문화자원을 연중 관광 콘텐츠로 연결하는 방안을 논의했습니다.',
      sources: [chunhyangReport],
    },
    {
      id: 'education-cooperation',
      date: '2026-11-04',
      status: '정책 간담회',
      title: '전북교육청과 남원 교육 현안 논의',
      note: '국립의전원과 연계한 지역 인재 양성, 전북유학 정주 여건, IB 교육 기반을 논의했습니다.',
      sources: [{ label: '전북교육청 보도자료', url: 'https://www.jbe.go.kr/board/view.jbe?boardId=BBS_0000222&dataSid=1208343&menuCd=DOM_000000107005000000&paging=ok&searchOperation=AND&startPage=6' }],
    },
    {
      id: 'pledge-plan',
      date: '2026-10-08',
      status: '실천계획 공개',
      title: '민선 9기 5대 분야 50개 공약 확정',
      note: '취임 100일을 맞아 경제·참여·인구·문화·복지 분야의 공약을 공개했습니다. 사업별 계획은 남원시 열린시장실에서 확인할 수 있습니다.',
      sources: [pledgePlan],
    },
    {
      id: 'medical-school-location',
      date: '2026-10-01',
      status: '소재지 확정',
      title: '국립의학전문대학원 남원 설립지 확정',
      note: '보건복지부 설립준비위원회가 국립의전원 소재지를 남원으로 결정했습니다.',
      sources: [medicalAnnouncement],
    },
    {
      id: 'agriculture-briefing',
      date: '2026-07-07',
      status: '업무 보고회',
      title: '미래산업농정국 2026년 주요업무계획 보고회 주재',
    },
    {
      id: 'supplementary-budget',
      date: '2026-07-02',
      status: '취임 첫 결재',
      title: '2026년 제3회 추가경정예산 편성 계획 결재',
      note: '민생 안정과 농업 기반, 청년 정주환경 개선을 중심으로 재정 편성 방향을 제시했습니다.',
      sources: [{ label: '뉴스핌 보도', url: 'https://www.newspim.com/news/view/20260702000914' }],
    },
    {
      id: 'inauguration',
      date: '2026-07-01',
      status: '취임',
      title: '민선 9기 전북특별자치도 남원시장 취임',
      note: '취임사에서 ‘시민과 함께하는 경제도시 남원’을 시정 비전으로 제시했습니다. 취임 후 만인의총을 찾아 참배했습니다.',
      sources: [{ label: '취임사 원문', url: inaugurationUrl }],
    },
    {
      id: 'townhall-tour',
      date: '2026-07',
      status: '현장 간담회',
      title: '읍면동 순회 현장소통 간담회',
      note: '민선 9기 출범을 맞아 읍면동을 찾아 시민 의견을 들었습니다.',
    },
    {
      id: 'community-visits',
      date: '2026-07',
      status: '현장 방문',
      title: '노인복지관 · 남원향교 등 시민 현장 방문',
    },
    {
      id: 'local-election',
      date: '2026-06-03',
      status: '당선',
      title: '제9회 전국동시지방선거 남원시장 당선',
      sources: [{ label: '연합뉴스 보도', url: 'https://www.yna.co.kr/view/AKR20260603080500055' }],
    },
  ].sort((a, b) => b.date.localeCompare(a.date)),
}

// ---------------------------------------------------------------------------
// 현장 갤러리 — "시민 곁에서"
// 사진은 권리(초상권·저작권) 확인 후 public/images/gallery/ 에 넣고
// available 을 true 로 바꾸세요. 확인 전에는 자리표시 타일이 표시됩니다.
// ---------------------------------------------------------------------------

export interface GalleryItem {
  id?: string
  image: string
  alt: string
  caption: string
  date?: string
  available: boolean
  sourceUrl?: string
  licenseUrl?: string
}

export const gallery: { title: string; subtitle: string; notice: string; items: GalleryItem[] } = {
  title: '시민 곁에서',
  subtitle: '현장에서 시민을 만나는 순간들을 기록합니다.',
  notice: '현장 사진은 초상권·저작권 확인 후 게시합니다.',
  items: [
    { ...photos.lacquer, available: true },
    { ...photos.clinic, available: true },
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
      ...hyanggyoVisit,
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
  thumbnailUrl?: string
}

export const media: { title: string; subtitle: string; items: MediaItem[] } = {
  title: '영상으로 보는 양충모',
  subtitle: '인터뷰와 보도 영상을 한눈에 확인하세요.',
  items: [
    {
      outlet: '전주MBC News',
      date: '2026-10-01',
      title: '남원에 국립의전원 설립…남원의료원도 국립 전환',
      summary: '국립의전원 남원 설립지 결정과 남원의료원 전환 계획을 다룬 보도입니다.',
      sourceUrl: 'https://www.youtube.com/watch?v=Ff-aRFoX1a4',
      thumbnailUrl: 'https://i.ytimg.com/vi/Ff-aRFoX1a4/hqdefault.jpg',
    },
    {
      outlet: '헬로tv뉴스',
      date: '2026-07-02',
      title: "'시민 주권 시대' 외친 양충모 남원시장, 알맹이는?",
      summary: '민선9기 시정 방향과 시민주권 메시지를 점검한 지역 뉴스 영상입니다.',
      sourceUrl: 'https://www.youtube.com/watch?v=vfVQTavd7UQ',
    },
    {
      outlet: 'KBS전주',
      date: '2026-06-17',
      title: '[당선인에게 듣는 지역의 미래] 남원시장 양충모 당선인',
      summary: '당선인 인터뷰 형식으로 남원의 향후 방향을 다룬 영상입니다.',
      sourceUrl: 'https://www.youtube.com/watch?v=l35VLnB8n8I',
    },
    {
      outlet: 'JTV뉴스',
      date: '2026-06-05',
      title: "63년생 동갑내기⋯남원 '양충모', 임실 '한득수' 당선",
      summary: '지역 단체장 당선 소식을 묶어 전한 방송 뉴스입니다.',
      sourceUrl: 'https://www.youtube.com/watch?v=mBg7tGeJcB0',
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
      outlet: '헬로tv뉴스',
      date: '2026-01-20',
      title: '양충모 전 청장, 남원시장 출마…"3중 위기" 구원투수 자임',
      summary: '출마 선언과 남원 시정 구상에 대한 지역 뉴스 보도입니다.',
      sourceUrl: 'https://www.youtube.com/watch?v=x4EC5iaddtY',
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
// 자료실
// ---------------------------------------------------------------------------

export const pressKit = {
  title: '자료실',
  items: [
    {
      title: '민선 9기 공약 실천계획서',
      description: '남원시가 공개한 5대 분야 50개 공약사업의 총괄 계획',
      url: 'https://www.namwon.go.kr/resource/mayor/images/download/min9_plan.pdf',
      linkLabel: 'PDF 보기',
    },
    {
      title: '양충모 남원시장 공식 약력',
      description: '열린시장실에서 제공하는 주요 학력과 경력',
      url: officialProfileUrl,
      linkLabel: '공식 약력 보기',
    },
  ],
  speeches: [
    {
      title: '역대 춘향, 남원의 자산에서 K-문화자산으로 새 역사를',
      description: '2026. 09. 28. · 전북일보 기고',
      url: `${speechPostUrl}9be51b0e9f7d088301a0efdd2f5b6d4b`,
      linkLabel: '기고 원문',
    },
    {
      title: '국립의전원, 무엇을 지킬 것인가의 문제',
      description: '2026. 07. 28. · 전북일보 기고',
      url: `${speechPostUrl}9be51b0e9f7d088301a0efdbec216d0b`,
      linkLabel: '기고 원문',
    },
    {
      title: '민선 9기 남원시장 취임사',
      description: '2026. 07. 01. · 취임식 연설',
      url: inaugurationUrl,
      linkLabel: '취임사 원문',
    },
  ],
}

export const mayorOfficeLinks = {
  home: `${mayorOffice}/index.do`,
  groups: [
    {
      title: '시장 소개',
      links: [
        { label: '인사말', url: mayorPage('9be51b0e9e1479a4019ed814a413702b') },
        { label: '걸어온 길', url: officialProfileUrl },
        { label: '말과 글', url: mayorPage('9be51b0e9e1479a4019ed8168e2e705a') },
        { label: '역대 남원시장', url: mayorPage('9be51b0e9e1479a4019ed81dd3cd7138') },
      ],
    },
    {
      title: '일정과 현장',
      links: [
        { label: '주요 일정', url: mayorPage('9be51b0e9e1479a4019ed8174a5f706d') },
        { label: '포토갤러리', url: `${mayorOffice}/board/post/list.do?boardUid=9be51b0f9e147bbd019edd7207773c49&menuUid=9be51b0e9e1479a4019ed817820b7071` },
      ],
    },
    {
      title: '시정과 공약',
      links: [
        { label: '비전과 전략', url: mayorPage('9be51b0e9e1479a4019ed818e9557090') },
        { label: '50개 공약 실천계획', url: pledgePlanUrl },
        { label: '공약관리 운영 규정', url: mayorPage('9be51b0e9e1479a4019ed81b112d70ea') },
        { label: '업무추진비 공개', url: mayorPage('9be51b0e9e1479a4019ed816e9c17061') },
      ],
    },
    {
      title: '시민 소통',
      links: [
        { label: '시장에게 바란다', url: mayorPage('9be51b0f9e147bbd019edd9d35c54034') },
        { label: '정책제안', url: mayorPage('9be51b0f9e147bbd019edda1f8c7410b') },
      ],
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
  sourcesTitle: string
  sources: SourceItem[]
} = {
  copyright: '© 2026 Yang Chungmo. Personal archive site.',
  disclaimer:
    '본 사이트는 양충모 개인 페이지이며, 공식 행정 민원 창구가 아닙니다. 공식 민원은 남원시청 공식 창구를 이용해 주세요.',
  sourcesTitle: '출처 / 참고자료',
  sources: [
    { label: '연합뉴스 인터뷰 (2026-06-04)' },
    { label: '남원시 보도자료 (2026-07-01)' },
    { label: '전북도민일보 (2026-07-02)' },
    { label: '전주MBC (2026-05-20)' },
    {
      label: '인물·현장·시정 사진: 남원시청 열린시장실 제공',
      url: mayorOfficeLinks.home,
    },
    {
      label: '‘양충모입니다’ 글꼴: 경주시 신라문화체 Bold (공공누리 제1유형)',
      url: 'https://www.gyeongju.go.kr/open_content/ko/page.do?mnu_uid=3288',
    },
    {
      label: '경력 참고: 위키백과 — 양충모',
      url: 'https://ko.wikipedia.org/wiki/%EC%96%91%EC%B6%A9%EB%AA%A8',
    },
    { label: '남원시 열린시장실 공식 약력', url: officialProfileUrl },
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
