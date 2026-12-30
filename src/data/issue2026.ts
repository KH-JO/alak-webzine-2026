export interface NavItem {
  id: string;
  chapter: string;
  label: string;
  shortLabel: string;
  teaser: string;
  targetPage: number;
}

export interface StatItem {
  value: string;
  unit: string;
  label: string;
  detail: string;
  accent: 'purple' | 'blue' | 'emerald' | 'navy';
}

export interface GreetingQA {
  question: string;
  paragraphs: string[];
}

export interface MemberBook {
  author: string;
  affiliation: string;
  title: string;
  subtitle?: string;
  publisherOrPlatform: string;
  coverUrl: string;
  summaryParagraphs: string[];
  keywords: string[];
  primaryUrl: string;
  primaryLabel: string;
  secondaryUrl?: string;
  secondaryLabel?: string;
}

export interface MemberUpdateItem {
  id: string;
  category: string;
  name: string;
  affiliation?: string;
  date?: string;
  headline: string;
  description: string;
  imageUrl?: string;
  imagePosition?: 'center' | 'top';
  linkUrl?: string;
  linkLabel?: string;
  isPlaceholder?: boolean;
}

export interface OverseasExchange {
  id: string;
  delegate: string;
  eventTitle: string;
  date: string;
  venue: string;
  theme?: string;
  organization: string;
  url?: string;
  secondaryUrl?: string;
  isUpcoming?: boolean;
  photos?: string[];
  photoAlts?: string[];
}

export interface ExtraSection {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  bodyParagraphs: string[];
  linkLabel?: string;
  linkUrl?: string;
}

export const ISSUE_META = {
  issueCode: 'VOL. 2026 · DECEMBER',
  titleKo: '2026 한국응용언어학회 뉴스레터',
  titleEn: '2026 ALAK NEWS LETTER',
  subtitle: 'AI 시대의 응용언어학, 초학제적 협력과 혁신을 기록하다',
  issueDate: '2026년 12월 31일',
  publisher: '한국응용언어학회 (ALAK)',
  address: '[06639] 서울특별시 서초구 서초중앙로 96 서울교육대학교 영어교육과',
  officialSite: 'https://alak.or.kr',
  submissionSite: 'https://alak.joss.co.kr',
  journalSite: 'http://journal.alak.or.kr',
  newsletterBoardUrl: 'https://alak.or.kr/bbs/newsletter',
  kissJournalUrl:
    'https://journal.kstudy.com/service-journal/list.asp?code=Y2xpZW50S2V5JTNEMTE0MSUyNlBkZk9LJTNEVHJ1ZSUyNnNvcnRUeXBlJTNEMCUyNmxhbmdUeXBlJTNES09SJTI2ZGVmYXVsdFB1YmtleSUzRA==',
  logoUrl: 'https://alak.or.kr/images/common/logo.svg',
  journalCoverUrl: 'https://alak.or.kr/images/main/jounal_bookcover.jpg',
  heroImageUrl: './images/cover-group.jpg',
  groupBannerUrl:
    'https://kiweb-society.s3.ap-northeast-2.amazonaws.com/builder_8179/editor/c6OxaZQA6bTEI6BoWFf1Qh3vTLJBwCusy3y4UGAH.jpg',
  presidentPhotoUrl: './images/president-ahn.png',
  archive2025PdfUrl:
    'https://alak.or.kr/bbs/file/download/22b1c612-7033-4351-ac66-6f120a7f603e',
  archive2025PostUrl:
    'https://alak.or.kr/bbs/newsletter/b57dd987-2a1d-4065-bdcc-5e5514913f8d',
};

export const COVER_FOCUS_ITEMS = [
  {
    label: '회장단',
    text: '제20대 안경자 회장 인사말 · 제21대 신정아 회장 선출',
  },
  {
    label: '학술 행사',
    text: '국제학술대회 · 에이전틱 AI 사전 워크숍 · 연구방법론 워크숍 6회 · Bridge Talk',
  },
  {
    label: '학술지 · 인증',
    text: '『응용언어학』 제42권 발간 · CAS 제품인증 · 신규 홈페이지 운영',
  },
  {
    label: '회원 · 교류',
    text: '회원 신간 2권 · 해외 자매학회 교류 · 신입회원 132명',
  },
];

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'greeting',
    chapter: '01',
    label: '회장 인사말',
    shortLabel: '인사말',
    teaser: '제20대 안경자 회장 이임 인터뷰 · 제21대 신정아 회장 선출',
    targetPage: 3,
  },
  {
    id: 'conference',
    chapter: '02',
    label: '2026 ALAK 국제학술대회',
    shortLabel: '학술대회',
    teaser: '기조·특별강연 · 사전 워크숍 · 현장 화보 · 사진모음 동영상 3편',
    targetPage: 5,
  },
  {
    id: 'bridgetalk',
    chapter: '03',
    label: '2026 ALAK Bridge Talk',
    shortLabel: 'Bridge Talk',
    teaser: '신진연구자 멘토링 포럼 및 생성형 AI 연구윤리 가이드',
    targetPage: 8,
  },
  {
    id: 'workshops',
    chapter: '04',
    label: '2026 연구방법론 워크숍',
    shortLabel: '워크숍',
    teaser: '공식 전체 포스터 및 1–6차 온라인 워크숍 기록',
    targetPage: 9,
  },
  {
    id: 'journal',
    chapter: '05',
    label: '학술지 『응용언어학』 제42권',
    shortLabel: '학술지',
    teaser: '1–4호 총 28편 수록 · 투고 규정 및 논문 검색',
    targetPage: 11,
  },
  {
    id: 'cas',
    chapter: '06',
    label: 'ALAK CAS 인증 안내',
    shortLabel: 'CAS 인증',
    teaser: '교육콘텐츠·평가·소프트웨어 공식 제품인증 안내 및 기준',
    targetPage: 15,
  },
  {
    id: 'members',
    chapter: '07',
    label: '회원 소식',
    shortLabel: '회원소식',
    teaser: '회원 신간 2권 · 2026 신입회원 132명 · 회원가입 안내',
    targetPage: 16,
  },
  {
    id: 'board',
    chapter: '08',
    label: '제20대 임원진 명단',
    shortLabel: '임원진',
    teaser: '회장단 및 분과별 임원진',
    targetPage: 19,
  },
  {
    id: 'partners',
    chapter: '09',
    label: '해외 자매학회 교류 현황·국내외 자매학회·후원기관',
    shortLabel: '자매·후원',
    teaser: 'Thai TESOL·CELEA·JACET 초청 교류 및 39개 기관 로고',
    targetPage: 20,
  },
  {
    id: 'homepage',
    chapter: '10',
    label: 'ALAK 신규 홈페이지 운영 안내',
    shortLabel: '홈페이지',
    teaser: '공식 홈페이지 · 온라인 논문투고시스템(JOSS) · 학술지 홈페이지',
    targetPage: 23,
  },
];

export const YEAR_HIGHLIGHTS: StatItem[] = [
  {
    value: '1',
    unit: '회',
    label: '국제학술대회 & 사전 워크숍',
    detail: '9월 11–12일 서울교대 · AI 시대 초학제적 협력과 혁신',
    accent: 'purple',
  },
  {
    value: '6',
    unit: '회',
    label: '연구방법론 온라인 워크숍',
    detail: 'ODA · Rasch · 생존분석 · 언어평가 · 질적연구 · MFA',
    accent: 'blue',
  },
  {
    value: '42',
    unit: '권',
    label: '학술지 『응용언어학』 발간',
    detail: '1호(6) · 2호(3) · 3호(8) · 4호(11) 총 28편 수록',
    accent: 'emerald',
  },
  {
    value: '132',
    unit: '명',
    label: '2026 신입회원 맞이',
    detail: '국내외 대학·교육기관 연구자 및 현장 전문가 합류',
    accent: 'navy',
  },
];

/**
 * 제20대 회장 최종 이임 인터뷰 (2026.12.27 확정본)
 */
export const PRESIDENT_GREETING = {
  isDraft: false,
  draftNote: '',
  salutation: '존경하는 한국응용언어학회 회원님께,',
  authorName: '안경자',
  authorTitle: '제20대 한국응용언어학회 회장 (서울교육대학교)',
  introParagraphs: [] as string[],
  pullQuote:
    '“지난 2년간의 성과는 임원진의 헌신, 회원 여러분의 적극적인 참여, 국내외 자매학회와의 협력, 그리고 후원기관의 든든한 지원이 함께 이루어\u00A0낸 결실이라 생각하며, 깊은 감사를 드립니다.”',
  qaList: [
    {
      question: '제20대 회장단의 2년 임기를 마무리하시는 소회를 들려주신다면?',
      paragraphs: [
        '지난 2년은 한국응용언어학회의 발전을 위해 많은 분들과 함께 고민하고 노력할 수 있었던 뜻깊고 보람찬 시간이었습니다. 급변하는 학문적·교육적 환경 속에서 우리 학회가 나아갈 방향을 모색하고, 회원들의 학문적 성장과 교류를 지원하고자 노력했습니다.',
        '무엇보다 각자의 자리에서 열정과 헌신으로 함께해 주신 제20대 회장단과 임원진, 그리고 학회 활동에 적극적으로 참여해 주신 회원 여러분께 깊이 감사드립니다. 여러분과 함께할 수 있어 행복했고, 회장으로서 봉사할 수 있었던 것을 큰 영광으로 생각합니다.',
      ],
    },
    {
      question: '2026년 한 해와 지난 임기 동안 가장 뜻깊었던 학회의 성과는 무엇인가요?',
      paragraphs: [
        '지난 2년간 국제학술대회, 연구방법론 워크숍, Bridge Talk 등 다양한 학술 프로그램을 통해 회원들의 연구 역량을 강화하고 학문적 소통과 교류의 기회를 확대할 수 있었던 것이 뜻깊었습니다.',
        '특히 2026년에는 ‘AI 시대의 응용언어학, 초학제적 협력과 혁신’을 주제로 국제학술대회를 개최하여 인공지능 시대에 응용언어학의 새로운 가능성과 발전 방향을 함께 모색하였습니다.',
        '또한 해외 자매학회와의 교류를 활성화하여 학회의 국제적 네트워크를 강화하고, 후원기관과의 협력을 통해 학회의 안정적인 운영과 지속적인 발전 기반을 다지고자 노력하였습니다.',
        '이러한 성과는 회장단과 임원진, 회원 여러분의 적극적인 참여와 후원기관의 성원이 함께 어우러져 이루어 낸 결실이라는 점에서 더욱 의미가 깊습니다.',
      ],
    },
    {
      question: '새롭게 출범하는 제21대 회장단과 회원 여러분께 전하고 싶은 말씀이 있으시다면?',
      paragraphs: [
        '2027년부터 신정아 회장님과 함께 새롭게 출범하는 제21대 회장단에 진심 어린 축하와 응원을 보냅니다. 그동안 우리 학회가 쌓아 온 전통과 성과를 바탕으로 새로운 도전과 혁신을 이어가며 한층 더 발전할 것으로 기대합니다.',
        '학회의 가장 큰 원동력은 회원 여러분의 관심과 참여입니다. 앞으로도 ALAK이 세대와 전공, 국경을 넘어 서로 배우고 함께 성장하는 학문 공동체로 발전해 나가기를 바랍니다.',
        '저 역시 이제 한 사람의 회원으로서 학회의 발전을 지속적으로 응원하고 함께하겠습니다. 지난 2년간 함께해 주신 모든 분께 다시 한번 깊이 감사드립니다.',
      ],
    },
  ] as GreetingQA[],
};

export const FEATURED_MEMBER_BOOKS: MemberBook[] = [
  {
    author: '신정아 교수',
    affiliation: '동국대학교 영어영문학부 · 제21대 차기 회장',
    title: 'AI 시대의 응용언어학: 심리언어학적 접근',
    publisherOrPlatform: '동국대학교출판부 (저서출판 지원사업 선정도서 043)',
    coverUrl: './images/books/shin-book.jpg',
    summaryParagraphs: [
      '신정아 교수(동국대학교)가 인공지능(AI)이 언어를 자동으로 생성하고 대화 상대 역할을 수행하는 시대에, 인간이 언어를 이해하고 습득하는 인지적 과정을 심리언어학적 관점에서 탐구한 저서 『AI 시대의 응용언어학: 심리언어학적 접근』을 동국대학교출판부에서 출간하였습니다.',
      '이 책은 안구추적, 뇌파 측정, 반응 시간 측정 등 심리언어학 실험방법론을 통해 심상 어휘집(Mental Lexicon), 어휘 처리, 문장 이해·산출, 통사적 점화 등 인간의 언어 처리 원리를 과학적으로 조명하며, AI 시대에 인간의 인지적 부담과 학습 원리를 반영한 언어 교육 및 융합 연구의 방향을 제시합니다.',
    ],
    keywords: ['AI 시대 응용언어학', '심리언어학', '심상 어휘집', '통사적 점화', '언어교육'],
    primaryUrl: 'https://www.news1.kr/life-culture/book/6383343',
    primaryLabel: '뉴스1 보도기사 보기',
  },
  {
    author: '이창봉 교수',
    affiliation: '가톨릭대학교 영어영문학부',
    title: 'Decoding Korea: From Potential to Blossoming',
    publisherOrPlatform: 'Amazon 영문 저서 출간',
    coverUrl: './images/books/lee-book.jpg',
    summaryParagraphs: [
      '이창봉 교수(가톨릭대학교)가 한국문화를 언어학적·비교문화적 관점에서 분석한 영문 저서 『Decoding Korea: From Potential to Blossoming』을 아마존에서 출간하였습니다.',
      '이 책은 눈치, 정, 체면 등 한국인의 사고와 의사소통 방식을 언어와 문화의 관계를 통해 해석하고, 이를 바탕으로 한국의 경제 발전과 민주화, 한류의 세계적 인기 등을 가능하게 한 언어문화적 저력과 한국 사회의 갈등을 함께 조명합니다. 특히 각 장에 Linguistic Reflection과 토론·학습 활동을 수록하여 한국어·한국문화 관련 영어 수업에도 활용할 수 있도록 구성하였습니다.',
    ],
    keywords: ['언어문화', '비교문화', '눈치·정·체면', 'Linguistic Reflection', '한국문화 영어수업'],
    primaryUrl: 'https://www.amazon.com/dp/B0HKGR6TKL',
    primaryLabel: 'Amazon 도서 페이지',
  },
];

export const MEMBER_UPDATES: MemberUpdateItem[] = [
  {
    id: 'snue-conf-gallery',
    category: '학술대회 현장',
    name: '2026 ALAK 국제학술대회 & 사전 워크숍',
    affiliation: '서울교육대학교 (2026.09.11–12)',
    date: '2026.09.12',
    headline: '국내외 응용언어학 연구자들과 함께한 2026 국제학술대회 현장 갤러리 공개',
    description:
      '사전 워크숍(에이전틱 AI 활용 언어 교수·학습 및 평가)과 본 학술대회 기조강연·분과발표 현장 사진이 학회 홈페이지 갤러리에 공개되었습니다.',
    imageUrl:
      'https://kiweb-society.s3.ap-northeast-2.amazonaws.com/builder_8179/editor/9h2l6JN6eRUegdNYrkF9guzLoRlLoKQK8xw97RrH.jpg',
    linkUrl: 'https://alak.or.kr/bbs/gallery/7c9fe22c-d76e-4849-88fb-d327d52747f8',
  },
  {
    id: 'pre-workshop-gallery',
    category: '사전 워크숍',
    name: 'Pre-Conference Workshop 현장',
    affiliation: '서울교대 에듀웰센터 101호',
    date: '2026.09.11',
    headline: '에이전틱 AI를 활용한 언어 교수·학습 및 평가 실습 현장',
    description:
      '황요한 교수(전북대)와 신동광 교수(광주교대)의 진행으로 에이전틱 AI의 교육 현장 적용 가능성을 직접 탐색한 사전 워크숍 현장 기록입니다.',
    imageUrl:
      'https://kiweb-society.s3.ap-northeast-2.amazonaws.com/builder_8179/editor/9iVvGjFVvo3trpfUkEtAK2uXS3QY2FLsb4QKk7uE.jpg',
    linkUrl: 'https://alak.or.kr/bbs/gallery/89a206bd-7578-46ce-a851-60f114b7bf6e',
  },
  {
    id: 'conference-program-book',
    category: '공식 프로그램북',
    name: '2026 ALAK 국제학술대회 공식 프로그램북',
    affiliation: '서울교육대학교 (2026.09.11–12)',
    date: '2026.09.12',
    headline: '2026 국제학술대회 공식 프로그램북 및 기조·초청 강연 아카이브',
    description:
      '기조강연(3인)·해외 자매학회 초청강연(5인)·사전 워크숍 및 전 분과 발표 일정과 초록이 수록된 공식 프로그램북을 온라인으로 열람하실 수 있습니다.',
    imageUrl: './images/program-book-poster.png',
    imagePosition: 'top',
    linkUrl: 'https://sites.google.com/view/2026alak/home/program',
    linkLabel: '프로그램북 보기',
  },
];

export const CAS_CERTIFICATION = {
  subtitle: '교육콘텐츠(C) · 평가(A) · 소프트웨어(S) 공식 제품인증 제도',
  description:
    '한국어, 영어 등 다양한 언어 교육 현장에서 활용될 콘텐츠, 평가 도구, 소프트웨어 제품을 객관적으로 심사·인증하여 제품의 품질을 높이고 사용자에게 신뢰할 수 있는 정보를 제공합니다.',
  eligibility: [
    '상법 제172조에 따라 법인 등기를 완료한 기업',
    '소득세법에 따라 사업자등록이 되어 있는 사업체',
    '한국어, 영어 등 언어교육을 위한 콘텐츠, 평가 도구, 소프트웨어 등을 기획·개발하는 민간기업',
    '언어 교육 콘텐츠·평가·소프트웨어를 개발하거나 연구하는 공공기관 및 연구소',
  ],
  steps: [
    {
      step: '01',
      title: '온라인 신청서 제출',
      desc: '학회 홈페이지 온라인 신청서 작성 및 필요 서류(사업자등록증, 제품 설명서, 제품 체험 파일/링크) 첨부 후 총무이사 이메일 확인',
    },
    {
      step: '02',
      title: '전문가 심사위원회 평가',
      desc: '분야별 전문가 3인으로 심사위원회 구성 · 영역별 100점 척도 평가(70점 이상 인증, 90점 이상 우수인증) · 신청 후 15일 이내 결정',
    },
    {
      step: '03',
      title: '인증서 발급 및 공식 게시',
      desc: '공식 CAS 인증서 발급(인증기간 3년), 학회 홈페이지 6개월 게시 및 국제학술대회 프로시딩 무료 광고 특전 제공',
    },
  ],
  benefits: [
    '제품 홍보 시 한국응용언어학회(ALAK) 공식 로고 및 인증서 활용 (인증기간 3년, 연장 가능)',
    '인증 확정 제품 학회 홈페이지 공식 게시 (6개월)',
    'ALAK 국제학술대회 프로시딩 무료 광고 및 제품 소개 기회 제공',
  ],
  certifiedList: [
    {
      company: '(주) 하이퍼러닝',
      product: '한국어논술평가 KET',
      date: '2025.09.21 인증',
      category: '평가(A)',
    },
    {
      company: 'KPI 어학원',
      product: 'Grammar & Writing 교재',
      date: '2025.09.21 인증',
      category: '교육콘텐츠(C)',
    },
  ],
  aboutUrl: 'https://alak.or.kr/cas/about_certification',
  criteriaUrl: 'https://alak.or.kr/cas/certification_criteria',
  certifiedInstitutesUrl: 'https://alak.or.kr/cas/certified_institutes',
  sampleUrl: 'https://alak.or.kr/sv/876dd80c-8132-4009-943b-adfd247e4006',
  applyUrl: 'https://alak.or.kr/sv/44e9e993-188d-4dc5-9b03-7e568fb7dadf',
  contactEmail: 'alaksecretary@gmail.com',
};

export const MEMBERSHIP_INFO = {
  description:
    '한국응용언어학회(ALAK)는 언어의 이론과 실제를 연구·발전시키고, 회원 간 학술 교류와 친목을 도모하기 위해 설립된 대한민국 대표 응용언어학 학술단체입니다. 국제응용언어학회(AILA)의 한국 회원학회(National Affiliate)로서 국제 학술 교류를 선도하고 있습니다.',
  bankName: '우리은행',
  accountNumber: '1005-403-807846',
  accountHolder: '한국응용언어학회',
  annualFees: [
    { label: '일반 회원 (교수·연구자·교사)', fee: '연 30,000원', shortLabel: '일반', shortFee: '3만원' },
    { label: '학생회원(학부생·대학원생)', fee: '연 20,000원', shortLabel: '학생회원(학부생·대학원생)', shortFee: '2만원' },
  ],
  email: 'alakcfa@gmail.com',
  joinUrl: 'https://alak.or.kr/join',
};

export const PRESIDENT_ELECT_NOTICE = {
  eyebrow: '21ST PRESIDENT ELECTION · 차기 회장 선출 공지',
  title: '제21대 한국응용언어학회 회장 선출 안내',
  presidentElect: '신정아 교수 (동국대학교)',
  term: '제21대 회장 (2027–2028)',
  photoUrl: './images/president-elect-shin.jpg',
  paragraphs: [
    '지난 12월 14일부터 15일까지 진행된 차기 회장 추천 선거에 많은 관심과 성원을 보내 주신 회원 여러분께 감사드립니다.',
    '선거 결과, 학회 정관에 따라 최다 득표를 하신 신정아 교수님(동국대학교)께서 제21대 한국응용언어학회 회장(2027–2028)으로 선출되셨습니다.',
    '신정아 교수님의 회장 선출을 진심으로 축하드리며, 2027년 새롭게 출범하는 제21대 회장단과 함께 한국응용언어학회가 더욱 활발히 성장해 나갈 수 있도록 회원 여러분의 지속적인 관심과 참여를 부탁드립니다.',
  ],
};

export const OVERSEAS_EXCHANGES_2026: OverseasExchange[] = [
  {
    id: 'thai-tesol-2026',
    delegate: '임희정 부회장 (서울교육대학교)',
    eventTitle: '2026 Thai TESOL 국제학술대회 초청 참가',
    date: '2026년 1월 30일 – 31일',
    venue: 'Swissotel, Bangkok, Thailand',
    theme: 'Exploring the New Frontiers of ELT for a Better Tomorrow',
    organization: 'Thailand TESOL Association',
    url: 'https://www.thailandtesol.org',
    photos: [
      './images/overseas/thai-tesol-1.jpg',
      './images/overseas/thai-tesol-2.jpg',
    ],
    photoAlts: [
      '2026 Thai TESOL 국제학술대회 연회장 참가자 단체 기념사진',
      '제45회 Thailand TESOL 국제학술대회 포토월 앞에서 찍은 두 참가자의 기념사진',
    ],
  },
  {
    id: 'celea-2026',
    delegate: '권서경 총무이사 (서울교육대학교)',
    eventTitle: '2026 CELEA · AsiaTEFL International Conference 초청 참가',
    date: '2026년 5월 28일 – 31일',
    venue: "Xi'an Jiaotong University (Xingqing Campus), Xi'an, China",
    theme: 'ELT in a Changing World: Global Challenges and New Opportunities',
    organization: 'CELEA / AsiaTEFL',
    photos: [
      './images/overseas/celea-1.jpg',
      './images/overseas/celea-2.jpg',
    ],
    photoAlts: [
      '제24회 AsiaTEFL 및 제11회 중국 ELT 국제학술대회 대형 스크린 앞에서 찍은 세 참가자의 기념사진',
      '제24회 AsiaTEFL 및 제11회 중국 ELT 국제학술대회 야외 대형 포토월 전경',
    ],
  },
  {
    id: 'jacet-2026',
    delegate: '안경자 회장 (서울교육대학교)',
    eventTitle: '2026 JACET 제65회 국제학술대회 (Osaka) 초청 참가',
    date: '2026년 8월 26일(수) – 28일(금)',
    venue: 'Ritsumeikan University Osaka Ibaraki Campus (OIC), Japan',
    theme:
      'Connecting Worlds Through Applied Linguistics: Shaping the Future of Theory, Assessment, and Practice',
    organization: 'JACET (The Japan Association of College English Teachers)',
    url: 'https://www.jacet.org',
    photos: [
      './images/overseas/jacet-1.jpg',
      './images/overseas/jacet-2.jpg',
    ],
    photoAlts: [
      '제65회 JACET 국제학술대회 리셉션장에서 해외 학회 참가자 8인이 함께 찍은 기념사진',
      '제65회 JACET 국제학술대회(오사카 리쓰메이칸대학) 공식 안내 입간판',
    ],
  },
  {
    id: 'thai-tesol-2027',
    delegate: '구일민 국제협력이사 (평택대학교)',
    eventTitle: '(예정) 2027 Thai TESOL 국제학술대회 초청 참가',
    date: '2027년 1월 22일 – 23일',
    venue: 'Hat Yai, Thailand',
    organization: 'Thailand TESOL Association',
    url: 'https://www.thailandtesol.org',
    secondaryUrl: 'https://tesol.conferences.in.th/',
    isUpcoming: true,
  },
];

export const NEW_HOMEPAGE_NOTICE = {
  eyebrow: 'NEW DIGITAL PLATFORM · 2026.01 OPEN',
  title: 'ALAK 신규 홈페이지 및 온라인 논문투고시스템 운영',
  description:
    '한국응용언어학회 공식 홈페이지가 2026년 1월부터 새롭게 구축되어 운영되고 있습니다. 학술대회·워크숍 공지, 학술지 홈페이지 및 논문 검색(KISS 연동), 온라인 논문투고시스템(JOSS), CAS 인증 신청까지 한곳에서 편리하게 이용하실 수 있습니다.',
  links: [
    { label: 'ALAK 공식 홈페이지', url: 'https://alak.or.kr' },
    { label: '온라인 논문투고시스템 (JOSS)', url: 'https://alak.joss.co.kr' },
    { label: 'ALAK 학술지 홈페이지', url: 'http://journal.alak.or.kr' },
    {
      label: '학술지 논문 검색 (KISS)',
      url: 'https://journal.kstudy.com/service-journal/list.asp?code=Y2xpZW50S2V5JTNEMTE0MSUyNlBkZk9LJTNEVHJ1ZSUyNnNvcnRUeXBlJTNEMCUyNmxhbmdUeXBlJTNES09SJTI2ZGVmYXVsdFB1YmtleSUzRA==',
    },
  ],
};

export const SPONSORSHIP_NOTE =
  'ALAK 후원은 연간 후원, 학술대회 후원, 워크숍 후원 등 다양한 형태로 이루어지며, 구체적인 후원 방법 및 조건은 회장단과 협의해 주시기 바랍니다';

export const CONTACT_LIST = [
  { role: '학회 대표 · CAS · 워크숍 문의', email: 'alaksecretary@gmail.com' },
  { role: '회원가입 · 연회비 문의 (재무이사)', email: 'alakcfa@gmail.com' },
  { role: '논문 투고 · 학술지 문의 (편집위원회)', email: 'alakjournal@daum.net' },
  { role: '국제학술대회 문의', email: 'alakconference@gmail.com' },
];

/**
 * 향후 추가 원고가 도착해 별도 기획 코너를 신설하고 싶을 때
 * 아래 배열에 객체를 추가하면 자동으로 웹진 본문에 섹션이 생성됩니다.
 */
export const EXTRA_SECTIONS: ExtraSection[] = [];
