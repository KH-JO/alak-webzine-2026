export interface JournalArticle {
  title: string;
  englishTitle?: string;
  authors: string;
  pages: string;
  doi?: string;
  url?: string;
}

export interface JournalIssue {
  id: string;
  label: string;
  issueNumber: number;
  publishedDate: string;
  status: 'published' | 'upcoming';
  articles: JournalArticle[];
}

export const JOURNAL_2026_META = {
  volume: '제42권 (2026)',
  titleKo: '응용언어학',
  titleEn: 'Korean Journal of Applied Linguistics',
  issnPrint: '1225-3871',
  issnOnline: '2765-3773',
  coverUrl: 'https://alak.or.kr/images/main/jounal_bookcover.jpg',
  guidelinesUrl: 'https://alak.or.kr/journal/journal_submission_guidelines',
  submitUrl: 'https://alak.joss.co.kr',
  journalHomepageUrl: 'http://journal.alak.or.kr',
  searchUrl:
    'https://journal.kstudy.com/service-journal/list.asp?code=Y2xpZW50S2V5JTNEMTE0MSUyNlBkZk9LJTNEVHJ1ZSUyNnNvcnRUeXBlJTNEMCUyNmxhbmdUeXBlJTNES09SJTI2ZGVmYXVsdFB1YmtleSUzRA==',
};

export const JOURNAL_ISSUES_2026: JournalIssue[] = [
  {
    id: '42-1',
    label: '42권 1호',
    issueNumber: 1,
    publishedDate: '2026년 3월',
    status: 'published',
    articles: [
      {
        title: 'The Role of Model Prompts and Feedback Seeking Behavior in ChatGPT-Assisted EFL Writing',
        authors: 'Hyo Young An, Patricia Angelina, Josephine Mijin Lee',
        pages: 'pp. 3–32',
        doi: '10.17154/kjal.2026.03.42.1.3',
        url: 'https://journal.kstudy.com/service-journal/view.asp?PdfOK=True&clientName=%ED%95%9C%EA%B5%AD%EC%9D%91%EC%9A%A9%EC%96%B8%EC%96%B4%ED%95%99%ED%9A%8C&sortType=0&langType=KOR&clientKey=1141&curPage=1&pageScale=10&searchType=1&totCate=&totText=&pubKey=31424&pubYear=2026&pubVN=42@1&detailKEYN=4262729',
      },
      {
        title: 'Exploring the Effects of Real-life Writing Tasks on L2 Learners’ Writing Fluency Development',
        authors: 'Eunyoung Choi',
        pages: 'pp. 33–52',
        doi: '10.17154/kjal.2026.03.42.1.33',
        url: 'https://journal.kstudy.com/service-journal/view.asp?PdfOK=True&clientName=%ED%95%9C%EA%B5%AD%EC%9D%91%EC%9A%A9%EC%96%B8%EC%96%B4%ED%95%99%ED%9A%8C&sortType=0&langType=KOR&clientKey=1141&curPage=1&pageScale=10&searchType=1&totCate=&totText=&pubKey=31424&pubYear=2026&pubVN=42@1&detailKEYN=4262730',
      },
      {
        title: 'Discourse Markers in Spoken Task Interaction: Effects of Target Language Immersion on Discourse Marker Functioning',
        authors: 'Andrew White',
        pages: 'pp. 53–82',
        doi: '10.17154/kjal.2026.03.42.1.53',
        url: 'https://journal.kstudy.com/service-journal/view.asp?PdfOK=True&clientName=%ED%95%9C%EA%B5%AD%EC%9D%91%EC%9A%A9%EC%96%B8%EC%96%B4%ED%95%99%ED%9A%8C&sortType=0&langType=KOR&clientKey=1141&curPage=1&pageScale=10&searchType=1&totCate=&totText=&pubKey=31424&pubYear=2026&pubVN=42@1&detailKEYN=4262731',
      },
      {
        title: '초등영어교사의 AI 디지털교과서 활용에 관한 사례 연구',
        englishTitle: 'A Case Study of Korean English Teachers’ Use of AI Digital Textbooks in Elementary Schools',
        authors: '김솔 (Sol Kim)',
        pages: 'pp. 83–113',
        doi: '10.17154/kjal.2026.03.42.1.83',
        url: 'https://journal.kstudy.com/service-journal/view.asp?PdfOK=True&clientName=%ED%95%9C%EA%B5%AD%EC%9D%91%EC%9A%A9%EC%96%B8%EC%96%B4%ED%95%99%ED%9A%8C&sortType=0&langType=KOR&clientKey=1141&curPage=1&pageScale=10&searchType=1&totCate=&totText=&pubKey=31424&pubYear=2026&pubVN=42@1&detailKEYN=4262732',
      },
      {
        title: '이주민 대상의 통치성 연구: 미디어에 재현된 한국어시험 담론을 중심으로',
        englishTitle: 'Governmentality Study of Migrants: Media Representations of Korean Proficiency Testing',
        authors: '신동일 (Dongil Shin)',
        pages: 'pp. 115–161',
        doi: '10.17154/kjal.2026.03.42.1.115',
        url: 'https://journal.kstudy.com/service-journal/view.asp?PdfOK=True&clientName=%ED%95%9C%EA%B5%AD%EC%9D%91%EC%9A%A9%EC%96%B8%EC%96%B4%ED%95%99%ED%9A%8C&sortType=0&langType=KOR&clientKey=1141&curPage=1&pageScale=10&searchType=1&totCate=&totText=&pubKey=31424&pubYear=2026&pubVN=42@1&detailKEYN=4262733',
      },
      {
        title: '학문 목적 한국어 발표에 나타난 복합양식적 의미 구성과 오류 양상 연구',
        englishTitle: 'A Study on Multimodal Composition and Error Patterns in Academic Presentations in Korean',
        authors: '이혜경 (Hyekyung Lee)',
        pages: 'pp. 163–191',
        doi: '10.17154/kjal.2026.03.42.1.163',
        url: 'https://journal.kstudy.com/service-journal/view.asp?PdfOK=True&clientName=%ED%95%9C%EA%B5%AD%EC%9D%91%EC%9A%A9%EC%96%B8%EC%96%B4%ED%95%99%ED%9A%8C&sortType=0&langType=KOR&clientKey=1141&curPage=1&pageScale=10&searchType=1&totCate=&totText=&pubKey=31424&pubYear=2026&pubVN=42@1&detailKEYN=4262734',
      },
    ],
  },
  {
    id: '42-2',
    label: '42권 2호',
    issueNumber: 2,
    publishedDate: '2026년 6월',
    status: 'published',
    articles: [
      {
        title: 'Discourse Socialization and Temporal Meaning in EFL Academic Writing: A Systemic Functional Study of Korean and Chinese Undergraduates',
        authors: 'Jung Sook Kim',
        pages: 'pp. 3–33',
        doi: '10.17154/kjal.2026.06.42.2.3',
        url: 'https://journal.kstudy.com/service-journal/view.asp?PdfOK=True&clientName=%ED%95%9C%EA%B5%AD%EC%9D%91%EC%9A%A9%EC%96%B8%EC%96%B4%ED%95%99%ED%9A%8C&sortType=0&langType=KOR&clientKey=1141&curPage=1&pageScale=10&searchType=1&totCate=&totText=&pubKey=31424&pubYear=2026&pubVN=42@2&detailKEYN=4262735',
      },
      {
        title: '다중변인 패턴분석(multi-variable pattern analysis) 기반 신경 해독으로 살펴본 한국어 편향 동음이의어의 의미 활성화 패턴',
        englishTitle: 'Neural Decoding of Semantic Activation Patterns in Korean Biased Homophones via Multivariate Pattern Analysis',
        authors: '권유안 (Youan Kwon)',
        pages: 'pp. 35–54',
        doi: '10.17154/kjal.2026.06.42.2.35',
        url: 'https://journal.kstudy.com/service-journal/view.asp?PdfOK=True&clientName=%ED%95%9C%EA%B5%AD%EC%9D%91%EC%9A%A9%EC%96%B8%EC%96%B4%ED%95%99%ED%9A%8C&sortType=0&langType=KOR&clientKey=1141&curPage=1&pageScale=10&searchType=1&totCate=&totText=&pubKey=31424&pubYear=2026&pubVN=42@2&detailKEYN=4262736',
      },
      {
        title: 'TOEIC 점수와 노동시장 성과 간 비선형적 관계 분석',
        englishTitle: 'Non-Linear Relationship between TOEIC Scores and Labor Market Outcomes',
        authors: '백정현 (Junghyun Baik)',
        pages: 'pp. 55–84',
        doi: '10.17154/kjal.2026.06.42.2.55',
        url: 'https://journal.kstudy.com/service-journal/view.asp?PdfOK=True&clientName=%ED%95%9C%EA%B5%AD%EC%9D%91%EC%9A%A9%EC%96%B8%EC%96%B4%ED%95%99%ED%9A%8C&sortType=0&langType=KOR&clientKey=1141&curPage=1&pageScale=10&searchType=1&totCate=&totText=&pubKey=31424&pubYear=2026&pubVN=42@2&detailKEYN=4262737',
      },
    ],
  },
  {
    id: '42-3',
    label: '42권 3호',
    issueNumber: 3,
    publishedDate: '2026년 9월',
    status: 'published',
    articles: [
      {
        title: 'Where Telecollaboration Stands: A Systematic Review',
        authors: 'Soyoung Han',
        pages: 'pp. 3–27',
        doi: '10.17154/kjal.2026.09.42.3.3',
        url: 'https://journal.kstudy.com/service-journal/view.asp?PdfOK=True&clientName=%ED%95%9C%EA%B5%AD%EC%9D%91%EC%9A%A9%EC%96%B8%EC%96%B4%ED%95%99%ED%9A%8C&sortType=0&langType=KOR&clientKey=1141&curPage=1&pageScale=10&searchType=1&totCate=&totText=&pubKey=31424&pubYear=2026&pubVN=42@3&detailKEYN=4280256',
      },
      {
        title: 'Interpreting Keyword Variation through Textual Range: Business and Engineering Student Writing',
        authors: 'Yoo Lae Kim, Keonwoo Koo',
        pages: 'pp. 29–51',
        doi: '10.17154/kjal.2026.09.42.3.29',
        url: 'https://journal.kstudy.com/service-journal/view.asp?PdfOK=True&clientName=%ED%95%9C%EA%B5%AD%EC%9D%91%EC%9A%A9%EC%96%B8%EC%96%B4%ED%95%99%ED%9A%8C&sortType=0&langType=KOR&clientKey=1141&curPage=1&pageScale=10&searchType=1&totCate=&totText=&pubKey=31424&pubYear=2026&pubVN=42@3&detailKEYN=4280257',
      },
      {
        title: 'Can LLMs Support Human Annotation in L2 Error-Type Classification? Evaluating GPT, Claude, and Gemini on NUCLE',
        authors: 'Wukyung Ko',
        pages: 'pp. 53–78',
        doi: '10.17154/kjal.2026.09.42.3.53',
        url: 'https://journal.kstudy.com/service-journal/view.asp?PdfOK=True&clientName=%ED%95%9C%EA%B5%AD%EC%9D%91%EC%9A%A9%EC%96%B8%EC%96%B4%ED%95%99%ED%9A%8C&sortType=0&langType=KOR&clientKey=1141&curPage=1&pageScale=10&searchType=1&totCate=&totText=&pubKey=31424&pubYear=2026&pubVN=42@3&detailKEYN=4280258',
      },
      {
        title: 'Examining AI and Human Scoring Behavior on Narrative Essays: Evidence from ChatGPT-5.3',
        authors: 'Senyung Lee',
        pages: 'pp. 79–108',
        doi: '10.17154/kjal.2026.09.42.3.79',
        url: 'https://journal.kstudy.com/service-journal/view.asp?PdfOK=True&clientName=%ED%95%9C%EA%B5%AD%EC%9D%91%EC%9A%A9%EC%96%B8%EC%96%B4%ED%95%99%ED%9A%8C&sortType=0&langType=KOR&clientKey=1141&curPage=1&pageScale=10&searchType=1&totCate=&totText=&pubKey=31424&pubYear=2026&pubVN=42@3&detailKEYN=4280259',
      },
      {
        title: 'EFL 학습자 성향 진단 프로파일링 척도 개발: BARS와 리커트 척도의 비교 타당화 연구',
        englishTitle: 'Developing a Diagnostic Profiling Scale for EFL Learner Dispositions: A BARS-Likert Comparative Validation',
        authors: '김은정 (Eunjung Kim)',
        pages: 'pp. 109–134',
        doi: '10.17154/kjal.2026.09.42.3.109',
        url: 'https://journal.kstudy.com/service-journal/view.asp?PdfOK=True&clientName=%ED%95%9C%EA%B5%AD%EC%9D%91%EC%9A%A9%EC%96%B8%EC%96%B4%ED%95%99%ED%9A%8C&sortType=0&langType=KOR&clientKey=1141&curPage=1&pageScale=10&searchType=1&totCate=&totText=&pubKey=31424&pubYear=2026&pubVN=42@3&detailKEYN=4280260',
      },
      {
        title: '수능영어 지문과 IB 영어교과서 지문의 난이도 분석',
        englishTitle: 'An Analysis of the Difficulty Levels of CSAT English Passages and IB English Textbook Passages',
        authors: '송기원 (Kiwon Song), 문성민 (Seongmin Mun)',
        pages: 'pp. 135–164',
        doi: '10.17154/kjal.2026.09.42.3.135',
        url: 'https://journal.kstudy.com/service-journal/view.asp?PdfOK=True&clientName=%ED%95%9C%EA%B5%AD%EC%9D%91%EC%9A%A9%EC%96%B8%EC%96%B4%ED%95%99%ED%9A%8C&sortType=0&langType=KOR&clientKey=1141&curPage=1&pageScale=10&searchType=1&totCate=&totText=&pubKey=31424&pubYear=2026&pubVN=42@3&detailKEYN=4280261',
      },
      {
        title: '제2언어 다중양식 글쓰기에서의 의미구성 방식 탐구: 코믹 스트립을 중심으로',
        englishTitle: 'Exploring Meaning-Making Practices in L2 Learners’ Multimodal Writing: A Focus on Comic Strips',
        authors: '윤주희 (Juhee Yun), 좌수민 (Soomin Jwa)',
        pages: 'pp. 165–189',
        doi: '10.17154/kjal.2026.09.42.3.165',
        url: 'https://journal.kstudy.com/service-journal/view.asp?PdfOK=True&clientName=%ED%95%9C%EA%B5%AD%EC%9D%91%EC%9A%A9%EC%96%B8%EC%96%B4%ED%95%99%ED%9A%8C&sortType=0&langType=KOR&clientKey=1141&curPage=1&pageScale=10&searchType=1&totCate=&totText=&pubKey=31424&pubYear=2026&pubVN=42@3&detailKEYN=4280262',
      },
      {
        title: '이중언어교육 연구 동향 LDA 토픽모델링: 다문화교육 정책 중심 시계열 분석',
        englishTitle: 'Research Trends in Bilingual Education Through LDA Topic Modeling: A Policy-based Time-series Analysis',
        authors: '조규희 (Kyuhee Jo)',
        pages: 'pp. 191–216',
        doi: '10.17154/kjal.2026.09.42.3.191',
        url: 'https://journal.kstudy.com/service-journal/view.asp?PdfOK=True&clientName=%ED%95%9C%EA%B5%AD%EC%9D%91%EC%9A%A9%EC%96%B8%EC%96%B4%ED%95%99%ED%9A%8C&sortType=0&langType=KOR&clientKey=1141&curPage=1&pageScale=10&searchType=1&totCate=&totText=&pubKey=31424&pubYear=2026&pubVN=42@3&detailKEYN=4280263',
      },
    ],
  },
  {
    id: '42-4',
    label: '42권 4호',
    issueNumber: 4,
    publishedDate: '2026년 12월',
    status: 'published',
    articles: [
      {
        title: 'Self-Regulated Language Learning Across Consecutive L2 Courses: Goal Articulation, Experience-to-Plan Links, and Reported Enactment Among Beginning Learners of Korean',
        authors: 'Yiseul Han',
        pages: 'p. 3',
      },
      {
        title: 'Improving the Prediction Accuracy of Consonant Inventory Size Using Machine Learning',
        authors: 'Jinho Lee',
        pages: 'p. 31',
      },
      {
        title: 'When “My Text” Does Not Mean “I Wrote It”: Korean EFL Learners’ Authorship Thresholds With AI',
        authors: 'Sunyoung Lee',
        pages: 'p. 51',
      },
      {
        title: 'L2 Reading Attitudes Across Achievement Groups: Patterns by Reading Purpose and Medium',
        authors: 'Hye Won Shin',
        pages: 'p. 77',
      },
      {
        title: 'Explicit Instruction and Recognition of English Response Tokens by Older Adult Korean Learners: A Classroom-Based Pilot Study',
        authors: 'NaEun Song',
        pages: 'p. 99',
      },
      {
        title: 'Discourse Analysis of Small-Group Interaction Patterns in Elementary EFL Collaborative Digital Multimodal Composing',
        authors: 'Eunjin Noh, Kyungja Ahn',
        pages: 'p. 117',
      },
      {
        title: 'The Heterotopian Appropriation of Isotopia: Governmentality in Designed Language Spaces',
        authors: 'Dongil Shin',
        pages: 'p. 157',
      },
      {
        title: 'Language Performance and Identity Construction Among Korean Learners in the Public Digital Discourse: Stabilization of Linguistic Features and a Reconsideration of Fossilization Judgments',
        authors: 'Inkyu Ahn, Hyewon Yoo, Seunggon Jeong',
        pages: 'p. 201',
      },
      {
        title: 'Research Trends and Gaps in Studies on Myanmar Learners of Korean: A Scoping Review',
        authors: 'Noorhee Wang',
        pages: 'p. 237',
      },
      {
        title: 'The Effects of Mobile-Assisted Language Learning on Underachieving EFL Learners’ Vocabulary Acquisition and Motivation',
        authors: 'Hyun Jung Lim, Hyojin Jeong',
        pages: 'p. 265',
      },
      {
        title: 'Exploring University Students’ English Learning Experiences Through English Pop Song Video-Based Instruction',
        authors: 'Seonghee Choi',
        pages: 'p. 295',
      },
    ],
  },
];
