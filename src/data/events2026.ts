export interface ConferenceVideo {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  videoUrl: string;
  posterUrl: string;
  posterThumbUrl: string;
  galleryUrl: string;
  galleryLabel: string;
}

export interface ConferenceSpeaker {
  name: string;
  affiliation: string;
  topic: string;
}

export interface BridgeTalkSession {
  mentee: string;
  mentor: string;
  topic: string;
}

export interface WorkshopSession {
  round: number;
  date: string;
  title: string;
  speaker: string;
  affiliation: string;
  summary: string;
  posterUrl: string;
  detailUrl: string;
  keywords: string[];
}

export const CONFERENCE_2026 = {
  title: '2026 ALAK 국제학술대회 & Pre-Conference Workshop',
  titleEn: '2026 ALAK International Conference',
  themeKo: 'AI 시대의 응용언어학, 초학제적 협력과 혁신',
  themeEn: 'Building Transdisciplinary Bridges in Applied Linguistics: Collaboration and Innovation in the Age of AI',
  date: '2026년 9월 12일(토) 09:00–18:00',
  venue: '서울교육대학교 사향융합체육관 그랜드홀',
  preWorkshop: {
    date: '2026년 9월 11일(금) 13:00–17:00',
    venue: '서울교육대학교 에듀웰센터 101호',
    theme: '에이전틱 AI 활용 언어 교수·학습 및 평가',
    sessions: [
      {
        time: '13:00–15:00',
        speaker: '황요한 교수 (전북대)',
        topic: 'Agentic AI 활용 언어 교수·학습',
      },
      {
        time: '15:00–17:00',
        speaker: '신동광 교수 (광주교대)',
        topic: 'Agentic AI 활용 언어 평가',
      },
    ],
  },
  plenarySpeakers: [
    {
      name: 'Saskia Van Viegen',
      affiliation: 'The Education University of Hong Kong',
      topic: 'Translanguaging in the Age of AI: Reimagining Language, Learning, and Assessment in Human–Machine Ecologies',
    },
    {
      name: 'Vahid Aryadoust',
      affiliation: 'NIE, Nanyang Technological University',
      topic: 'Developing and Validating a Neuroadaptive Conversational AI for Interaction-Sensitive Speaking Assessment',
    },
    {
      name: 'Sanghoun Song',
      affiliation: 'Korea University',
      topic: 'When NLP Meets Language Education and Learning',
    },
  ] as ConferenceSpeaker[],
  featuredSpeakers: [
    {
      name: 'Yoshi Kamakura',
      affiliation: 'Aichi University, JACET',
      topic: 'Reframing English as a Lingua Franca in Asia: A Cognitive-Semantic Analysis of ON among Korean and Japanese Learners of English',
    },
    {
      name: 'Nur Hayati',
      affiliation: 'Universitas Negeri Malang, TEFLIN',
      topic: 'Constructing Reflective Practitioner Identity during Teaching Internships: A Sociocultural Study of Pre-Service English Teachers in the Age of AI',
    },
    {
      name: 'Wipada Sutthiroj',
      affiliation: 'Rajamangala University of Technology Krungthep, Thai TESOL',
      topic: 'From Assistive AI to Learner Agency: Lessons from a Decade of AI in English Language Education in Thailand',
    },
    {
      name: 'Yingli Yang',
      affiliation: 'University of International Business and Economics, CELEA',
      topic: 'Developing a questionnaire on AI literacy in L2 writing and measuring its association with L2 writing engagement',
    },
    {
      name: 'Jocelyn Wright',
      affiliation: 'Mokpo National University, KOTESOL',
      topic: 'Corpus Insights into the Worldview of a Nonkilling Linguist',
    },
  ] as ConferenceSpeaker[],
  videos: [
    {
      id: 'video-preworkshop',
      badge: 'VIDEO 01',
      title: '사전 워크숍 사진모음',
      subtitle: '2026.09.11 · 에이전틱 AI 활용 언어 교수·학습 및 평가',
      videoUrl: './videos/alak-2026-1-preworkshop.mp4',
      posterUrl:
        'https://kiweb-society.s3.ap-northeast-2.amazonaws.com/builder_8179/editor/9iVvGjFVvo3trpfUkEtAK2uXS3QY2FLsb4QKk7uE.jpg',
      posterThumbUrl: './images/thumbs/prews-thumb.jpg',
      galleryUrl: 'https://alak.or.kr/bbs/gallery/89a206bd-7578-46ce-a851-60f114b7bf6e',
      galleryLabel: 'Pre-Conference Workshop 갤러리',
    },
    {
      id: 'video-grandhall',
      badge: 'VIDEO 02',
      title: '국제학술대회 그랜드홀',
      subtitle: '2026.09.12 · 개회식 · 기조·특별강연',
      videoUrl: './videos/alak-2026-2-grandhall.mp4',
      posterUrl:
        'https://kiweb-society.s3.ap-northeast-2.amazonaws.com/builder_8179/editor/9h2l6JN6eRUegdNYrkF9guzLoRlLoKQK8xw97RrH.jpg',
      posterThumbUrl: './images/thumbs/fig1-thumb.jpg',
      galleryUrl: 'https://alak.or.kr/bbs/gallery/7c9fe22c-d76e-4849-88fb-d327d52747f8',
      galleryLabel: '공식 갤러리 보기',
    },
    {
      id: 'video-sessions',
      badge: 'VIDEO 03',
      title: '국제학술대회 분과발표',
      subtitle: '2026.09.12 · 분과 세션 · 학술 교류 현장',
      videoUrl: './videos/alak-2026-3-sessions.mp4',
      posterUrl:
        'https://kiweb-society.s3.ap-northeast-2.amazonaws.com/builder_8179/editor/5r2lOlm2Z5qDT83NKayymAC3O1R7efRplUkdXTSo.jpg',
      posterThumbUrl: './images/thumbs/fig4-thumb.jpg',
      galleryUrl: 'https://alak.or.kr/bbs/gallery/699dc0ea-f2c2-4c19-94c9-a7584343eb7b',
      galleryLabel: 'Concurrent Sessions 갤러리',
    },
  ] as ConferenceVideo[],
  posterUrl:
    'https://kiweb-society.s3.ap-northeast-2.amazonaws.com/builder_8179/editor/1dACX1t351hoiA3PzOB2Eh8KVuPzIg0jxD1zIv25.png',
  secondaryPosterUrl:
    'https://kiweb-society.s3.ap-northeast-2.amazonaws.com/builder_8179/editor/PvlvBOQHjtCXuiIp1En5q2TTOFBdGsGUDE3bDH8c.png',
  galleryImages: [
    {
      url: 'https://kiweb-society.s3.ap-northeast-2.amazonaws.com/builder_8179/editor/9h2l6JN6eRUegdNYrkF9guzLoRlLoKQK8xw97RrH.jpg',
      thumbUrl: './images/thumbs/fig1-thumb.jpg',
      caption: '개회식 축사(서울교대 총장)',
    },
    {
      url: 'https://kiweb-society.s3.ap-northeast-2.amazonaws.com/builder_8179/editor/TZHG8UEqF1t0l6Ple8BfW0Zfyxl2UDhxdQRgoMPg.jpg',
      thumbUrl: './images/thumbs/fig2-thumb.jpg',
      caption: '안경자 회장 환영사 (Welcoming Address)',
    },
    {
      url: 'https://kiweb-society.s3.ap-northeast-2.amazonaws.com/builder_8179/editor/XB8MzjCUPzC2skrn2Ooi08aUOss29jDYLYtIMVyv.jpg',
      thumbUrl: './images/thumbs/fig3-thumb.jpg',
      caption: '기조강연 세션 — Translanguaging in the Age of AI',
    },
    {
      url: 'https://kiweb-society.s3.ap-northeast-2.amazonaws.com/builder_8179/editor/5r2lOlm2Z5qDT83NKayymAC3O1R7efRplUkdXTSo.jpg',
      thumbUrl: './images/thumbs/fig4-thumb.jpg',
      caption: '사향융합체육관 그랜드홀 학술대회 참가자 현장',
    },
  ],
  links: {
    conferenceSite: 'https://sites.google.com/view/2026alak',
    invitedSpeakers: 'https://sites.google.com/view/2026alak/home/invited-speakers',
    programBook: 'https://sites.google.com/view/2026alak/home/program',
    programPost: 'https://alak.or.kr/bbs/conference/2df1b20a-902c-4747-9d8a-d5f3271341a3',
    galleryPost: 'https://alak.or.kr/bbs/gallery/7c9fe22c-d76e-4849-88fb-d327d52747f8',
    preWorkshopGalleryPost: 'https://alak.or.kr/bbs/gallery/89a206bd-7578-46ce-a851-60f114b7bf6e',
    concurrentGalleryPost: 'https://alak.or.kr/bbs/gallery/699dc0ea-f2c2-4c19-94c9-a7584343eb7b',
    acknowledgmentPost: 'https://alak.or.kr/bbs/conference/4fa1d27f-39fd-40f5-b3e5-05cbeb253d1a',
  },
};

export const BRIDGE_TALK_2026 = {
  title: '2026 ALAK Bridge Talk',
  subtitle: '응용언어학의 미래를 잇다: 신진연구자와 멘토와의 만남',
  date: '2026년 1월 23일(금) 13:00–16:00',
  format: 'ZOOM 온라인 (무료)',
  hosts: '주최: 한국응용언어학회 · 주관: 춘천교육대학교, 서울대학교 학습과학연구소',
  description:
    '최근 박사학위를 취득한 신진연구자들이 멘토 교수와 함께 최신 연구 경향과 방법론을 공유하며 학문 후속 세대와 소통한 새해 첫 특별 학술 행사입니다.',
  posterUrl:
    'https://kiweb-society.s3.ap-northeast-2.amazonaws.com/builder_8179/editor/N7HydUlaIjeltXG8wQS00z394cp1PJAEX6YjNVAH.png',
  posterThumbUrl: './images/thumbs/bt-poster-thumb.jpg',
  detailUrl: 'https://alak.or.kr/bbs/news/c04353c1-5325-4988-8d2a-09ae1fe2f4f4',
  photos: [
    {
      url: './images/bridgetalk/bt-1.png',
      thumbUrl: './images/thumbs/bt-1-thumb.jpg',
      caption: '2026 ALAK Bridge Talk 줌(Zoom) 온라인 참가자 전체 화면과 채팅 질의응답 장면',
    },
    {
      url: './images/bridgetalk/bt-2.png',
      thumbUrl: './images/thumbs/bt-2-thumb.jpg',
      caption: '2026 ALAK Bridge Talk 줌 발표 화면: 학습자 참여의 네 가지 차원(Four Dimensions of Engagement) 슬라이드',
    },
    {
      url: './images/bridgetalk/bt-3.png',
      thumbUrl: './images/thumbs/bt-3-thumb.jpg',
      caption: '2026 ALAK Bridge Talk 줌 발표 화면: 다차원 분석(Multidimensional Analysis) 언어 특성 표 슬라이드',
    },
    {
      url: './images/bridgetalk/bt-4.png',
      thumbUrl: './images/thumbs/bt-4-thumb.jpg',
      caption: '2026 ALAK Bridge Talk 줌 발표 화면: 교사 웰빙 및 경력 단계별 지원 연구 결과 요약 슬라이드',
    },
  ],
  sessions: [
    {
      mentee: '구윤정 박사',
      mentor: '이준규 교수 (한국외대)',
      topic: 'Elicited Imitation Task(EIT)를 활용한 언어 능력 평가: 설계, 실행, 그리고 종단 연구 적용',
    },
    {
      mentee: '김미성 박사',
      mentor: '김민경 교수 (한국교원대)',
      topic: '제2언어 학습에서의 학습자 참여(Learner Engagement): 정의, 측정, 그리고 실제',
    },
    {
      mentee: '김유래 박사',
      mentor: '안지은 교수 (사이버한국외대)',
      topic: 'What your writing says: Beyond the words',
    },
    {
      mentee: '신은선 박사',
      mentor: '안수진 교수 (전주교대)',
      topic: 'Language Teacher Well-being: Experience, Identity, and Research Directions',
    },
  ] as BridgeTalkSession[],
};

export const WORKSHOPS_2026_OVERVIEW = {
  title: '2026 ALAK 연구방법론 온라인 워크숍',
  subtitle: '총 6회 시리즈 · 2026년 4월 ~ 12월 · ZOOM 온라인',
  description:
    '회원 여러분의 언어(교육) 연구 역량을 실질적으로 강화하기 위해 담화 시각화, Rasch 언어측정, 학습 로그 생존분석, 체계적 언어평가 보고, 질적 연구, MFA 음성 데이터 분석까지 폭넓은 최신 연구방법론 강의를 총 6회에 걸쳐 진행하였습니다.',
  overviewPosterUrl: './images/workshops/ws-overview.jpg',
  overviewUrl: 'https://alak.or.kr/bbs/workshop/94e80d82-6bbd-4622-843e-7dfcbd7ce89b',
};

export const WORKSHOPS_2026: WorkshopSession[] = [
  {
    round: 1,
    date: '2026.04.04 (토) 10:00',
    title: '궤도분해(ODA)를 통한 언어 담화 분석 시각화',
    speaker: '권순형 박사',
    affiliation: '한국교육개발원 선임연구위원',
    summary:
      '복잡적응계(CAS) 관점의 궤도분해분석(ODA)으로 교실 담화의 역동적 패턴을 정량화·시각화하는 방법을 탐색했습니다.',
    posterUrl: './images/workshops/ws-1.png',
    detailUrl: 'https://alak.or.kr/bbs/workshop/10775640-8575-4571-9f43-90ef95f78dc2',
    keywords: ['ODA', '담화분석', '시각화'],
  },
  {
    round: 2,
    date: '2026.05.02 (토) 10:00',
    title: 'Rasch 모델을 활용한 언어측정 및 평가',
    speaker: '김지은 교수',
    affiliation: '숭실대학교 영어영문학과',
    summary:
      '언어평가 및 응용언어학 연구를 위한 Rasch 모델 문항 분석의 이론적 원리와 R/RStudio 기반 실습 워크플로를 다루었습니다.',
    posterUrl: './images/workshops/ws-2.png',
    detailUrl: 'https://alak.or.kr/bbs/workshop/2a75a362-cc24-4074-baa1-feb99d1b0078',
    keywords: ['Rasch 모델', '언어평가', 'R/RStudio'],
  },
  {
    round: 3,
    date: '2026.06.06 (토) 10:00',
    title: '누가 가장 꾸준한 학습자인가? 시스템 로그와 생존 분석으로 보는 학습 패턴 연구',
    speaker: '황현빈 교수',
    affiliation: '경상국립대학교 영어교육과',
    summary:
      'TAM·SDT 설문과 모바일 학습 앱 로그를 결합해 생존 분석으로 학습 지속성을 모델링하는 실증 연구법을 소개했습니다.',
    posterUrl: './images/workshops/ws-3.png',
    detailUrl: 'https://alak.or.kr/bbs/workshop/1105962b-74cc-4029-b1ad-7a6e7cd546fe',
    keywords: ['생존분석', '시스템 로그', '학습 지속성'],
  },
  {
    round: 4,
    date: '2026.09.05 (토) 10:00',
    title: '응용언어학 연구를 위한 체계적인 언어평가 및 보고 관행',
    speaker: '박해인 교수',
    affiliation: '경희대학교 응용영어통번역학과',
    summary:
      '지난 30년간 SLA 분야의 L2 숙달도 평가 관행을 조망하고, EIT와 C-test를 중심으로 타당한 언어평가 설계와 보고 기준을 안내했습니다.',
    posterUrl: './images/workshops/ws-4.png',
    detailUrl: 'https://alak.or.kr/bbs/workshop/0b2994e8-293a-4bf9-98ca-111c62a47e74',
    keywords: ['L2 숙달도', 'EIT · C-test', '보고 관행'],
  },
  {
    round: 5,
    date: '2026.11.07 (토) 10:00',
    title: '질적 연구의 이해: 언어교육에서 의미와 맥락, 실천 읽기',
    speaker: '한소영 교수',
    affiliation: '사이버한국외국어대학교 영어학부',
    summary:
      'Creswell & Poth의 5가지 질적 연구 접근법부터 자료 수집·코딩, 삼각검증까지 언어교육 질적 연구 핵심을 다루었습니다.',
    posterUrl: './images/workshops/ws-5.png',
    detailUrl: 'https://alak.or.kr/bbs/workshop/8df5f28c-2018-4993-ba87-3eee96c8b69f',
    keywords: ['질적 연구', '코딩·삼각검증', '맥락 분석'],
  },
  {
    round: 6,
    date: '2026.12.05 (토) 10:00',
    title: 'Montreal Forced Aligner를 활용한 음성 데이터 분석',
    speaker: '김동진 교수',
    affiliation: '가천대학교 영미어문학과',
    summary:
      'Windows 환경에서 MFA를 활용해 음성 데이터를 자동 분절·정렬하고 음향·발음 분석에 적용하는 실전 워크플로를 실습했습니다.',
    posterUrl: './images/workshops/ws-6.png',
    detailUrl: 'https://alak.or.kr/bbs/workshop/e6852078-4505-43f0-b792-86c1e26d7b60',
    keywords: ['MFA', '음성 분석', '자동 정렬'],
  },
];

export const SPECIAL_NOTICES_2026 = [
  {
    badge: '연구윤리 자료',
    date: '2026.08.14',
    title: '[한국연구재단] 대학연구자를 위한 생성형 AI 연구윤리 가이드',
    description:
      '생성형 AI 활용 연구 시 준수해야 할 10대 원칙과 단계별 윤리 기준을 담은 한국연구재단 공식 가이드를 학회 홈페이지에서 열람·다운로드할 수 있습니다.',
    url: 'https://alak.or.kr/bbs/research_ethics_edu/f187b69c-3bce-4d94-a78e-a74a527b17ce',
  },
];
