export interface OrganizationItem {
  code?: string;
  name: string;
  subName?: string;
  logoUrl: string;
  url: string;
}

export const NATIONAL_AFFILIATES: OrganizationItem[] = [
  {
    code: 'KATE',
    name: '한국영어교육학회',
    subName: 'The Korea Association of Teachers of English',
    logoUrl: 'https://alak.or.kr/images/sub/org-kor-logo1.jpg',
    url: 'http://www.kate.or.kr/',
  },
  {
    code: 'MEESO',
    name: '현대영어교육학회',
    subName: 'The Modern English Education Society',
    logoUrl: 'https://alak.or.kr/images/sub/org-kor-logo2.png',
    url: 'https://www.meeso.or.kr/',
  },
  {
    code: 'KAFLE',
    name: '한국외국어교육학회',
    subName: 'Korea Association of Foreign Languages Education',
    logoUrl: 'https://alak.or.kr/images/sub/org-kor-logo3.jpg',
    url: 'http://www.kafle.or.kr/',
  },
  {
    code: 'ETAK',
    name: '한국영어어문교육학회',
    subName: 'The English Teachers Association in Korea',
    logoUrl: 'https://alak.or.kr/images/sub/org-kor-logo4.png',
    url: 'http://etak.or.kr/',
  },
  {
    code: 'KoTESOL',
    name: '대한영어교육학회',
    subName: 'Korea TESOL',
    logoUrl: 'https://alak.or.kr/images/sub/org-kor-logo5.png?v=2',
    url: 'https://www.koreatesol.org',
  },
  {
    code: 'KAMALL',
    name: '한국멀티미디어언어교육학회',
    subName: 'Korea Association of Multimedia-Assisted Language Learning',
    logoUrl: 'https://alak.or.kr/images/sub/org-kor-logo6.png',
    url: 'https://kamall.or.kr/',
  },
  {
    code: 'KAPEE',
    name: '한국초등영어교육학회',
    subName: 'The Korea Association of Primary English Education',
    logoUrl: 'https://alak.or.kr/images/sub/org-kor-logo7.png',
    url: 'https://www.kapee.or.kr/html/',
  },
  {
    code: 'KASEE',
    name: '한국중등영어교육학회',
    subName: 'The Korea Association of Secondary English Education',
    logoUrl: 'https://alak.or.kr/images/sub/org-kor-logo8.jpg',
    url: 'http://www.kasee.org/',
  },
  {
    code: 'KEES',
    name: '한국영어교과교육학회',
    subName: 'The Korea English Education Society',
    logoUrl: 'https://alak.or.kr/images/sub/org-kor-logo9.png',
    url: 'http://www.kees.kr/index.ink',
  },
  {
    code: 'PKETA',
    name: '팬코리아영어교육학회',
    subName: 'Pan-Korea English Teachers Association',
    logoUrl: 'https://alak.or.kr/images/sub/org-kor-logo10.png',
    url: 'https://pketa.jams.or.kr/',
  },
  {
    code: 'GETA',
    name: '글로벌영어교육학회',
    subName: 'Global English Teachers Association',
    logoUrl: 'https://alak.or.kr/images/sub/org-kor-logo11.png',
    url: 'http://www.geta.kr/',
  },
  {
    code: 'KELTA',
    name: '한국영어평가학회',
    subName: 'Korea English Language Testing Association',
    logoUrl: 'https://alak.or.kr/images/sub/org-kor-logo12.gif',
    url: 'https://www.kelta.kr/',
  },
  {
    code: 'STEM',
    name: '영상영어교육학회',
    subName: 'The Society for Teaching English through Media',
    logoUrl: 'https://alak.or.kr/images/sub/org-kor-logo13.jpg',
    url: 'https://www.stemedia.co.kr/',
  },
];

export const INTERNATIONAL_AFFILIATES: OrganizationItem[] = [
  {
    code: 'AILA',
    name: 'AILA',
    subName: 'International Association of Applied Linguistics',
    logoUrl: 'https://alak.or.kr/images/sub/org-logo1.png',
    url: 'https://www.aila.info',
  },
  {
    code: 'AsiaTEFL',
    name: 'AsiaTEFL',
    subName: 'The Asian Association of Teachers of English as a Foreign Language',
    logoUrl: 'https://alak.or.kr/images/sub/org-logo2.gif',
    url: 'https://www.asiatefl.org',
  },
  {
    code: 'TEFLIN',
    name: 'TEFLIN',
    subName: 'The Association for the Teaching of English as a Foreign Language in Indonesia',
    logoUrl: 'https://alak.or.kr/images/sub/org-logo3.png',
    url: 'https://teflin.org',
  },
  {
    code: 'Thailand TESOL',
    name: 'Thailand TESOL',
    subName: 'Association of English Teachers in Thailand',
    logoUrl: 'https://alak.or.kr/images/sub/org-logo4.png',
    url: 'https://thailandtesol.org/',
  },
  {
    code: 'JACET',
    name: 'JACET',
    subName: 'The Japan Association of College English Teachers',
    logoUrl: 'https://alak.or.kr/images/sub/org-logo5.gif',
    url: 'https://www.jacet.org/',
  },
  {
    code: 'CELEA',
    name: 'CELEA',
    subName: 'China English Language Education Association',
    logoUrl: 'https://alak.or.kr/images/sub/org-logo6.jpg',
    url: 'https://www.celea.org.cn/',
  },
];

export const SPONSORS_2026: OrganizationItem[] = [
  {
    name: '와이비엠 (YBM)',
    logoUrl: 'https://alak.or.kr/images/main/rel-logo4.svg',
    url: 'https://www.ybmcloud.com/home.html',
  },
  {
    name: '아이스크림미디어',
    logoUrl: 'https://alak.or.kr/images/main/rel-logo5.svg',
    url: 'https://www.i-screammedia.com/index.do',
  },
  {
    name: '천재교육',
    logoUrl: 'https://alak.or.kr/images/main/rel-logo6.png',
    url: 'https://www.chunjae.co.kr/#/main',
  },
  {
    name: 'NE 능률',
    logoUrl: 'https://alak.or.kr/images/main/rel-logo7.png',
    url: 'https://www.neungyule.com/pages/ko/',
  },
  {
    name: '비상교육',
    logoUrl: 'https://alak.or.kr/images/main/rel-logo8.png',
    url: 'https://book.visang.com/',
  },
  {
    name: '리딩앤 (Reading&)',
    logoUrl: 'https://alak.or.kr/images/main/rel-logo9.png',
    url: 'https://www.readingn.com/',
  },
  {
    name: '미래엔',
    logoUrl: 'https://alak.or.kr/images/main/rel-logo18.png',
    url: 'https://q.mirae-n.com/D1nVr',
  },
  {
    name: '토비코리아',
    logoUrl: 'https://alak.or.kr/images/main/rel-logo19.png',
    url: 'https://www.tobii.com/ko',
  },
  {
    name: '성안당',
    logoUrl: 'https://alak.or.kr/images/main/rel-logo20.png',
    url: 'https://bmcambridge.co.kr/',
  },
  {
    name: 'Oxford University Press',
    logoUrl: 'https://alak.or.kr/images/main/rel-logo13.svg',
    url: 'https://elt.oup.com/?cc=kr&selLanguage=ko',
  },
  {
    name: 'British Council',
    logoUrl: 'https://alak.or.kr/images/main/rel-logo10.jpg',
    url: 'https://www.britishcouncil.kr/',
  },
  {
    name: 'Chat ENG',
    logoUrl: 'https://alak.or.kr/images/main/rel-logo14.svg',
    url: 'https://www.chateng.live',
  },
  {
    name: 'Any Speak',
    logoUrl: 'https://alak.or.kr/images/main/rel-logo15.jpg',
    url: 'https://play.google.com/store/apps/details?id=com.engtech.anyspeak&hl=ko',
  },
  {
    name: '서울대학교 영어교육과',
    logoUrl: 'https://alak.or.kr/images/main/rel-logo1.png',
    url: 'https://engedu.snu.ac.kr/',
  },
  {
    name: '서울대학교 언어교육원',
    logoUrl: 'https://alak.or.kr/images/main/rel-logo2.png',
    url: 'https://lei.snu.ac.kr/mobile/kr/lei/main/main.jsp',
  },
  {
    name: '서울대학교 학습과학연구소',
    logoUrl: 'https://alak.or.kr/images/main/rel-logo3.png',
    url: 'https://ls.snu.ac.kr/main/',
  },
  {
    name: '서울교육대학교 교육전문대학원',
    logoUrl: 'https://alak.or.kr/images/main/rel-logo11.png',
    url: 'https://grad.snue.ac.kr/grad/main.do',
  },
  {
    name: '한국외국어대학교 외국어교육연구소',
    logoUrl: 'https://alak.or.kr/images/main/rel-logo12.png',
    url: 'https://ifle.hufs.ac.kr/',
  },
  {
    name: '경희대학교 한국어학과',
    logoUrl: 'https://alak.or.kr/images/main/rel-logo16.png',
    url: 'https://korean.khu.ac.kr/korean/user/main/view.do',
  },
  {
    name: '사이버한국외국어대학교',
    logoUrl: 'https://alak.or.kr/images/main/rel-logo17.jpg',
    url: 'https://grad.cufs.ac.kr',
  },
];
