export interface BoardMember {
  name: string;
  affiliation: string;
  subRole?: string;
}

export interface BoardGroup {
  id: string;
  role: string;
  category: 'leadership' | 'committee';
  members: BoardMember[];
}

export const BOARD_20TH: BoardGroup[] = [
  {
    id: 'honorary',
    role: '명예회장',
    category: 'leadership',
    members: [{ name: '이선영', affiliation: '사이버한국외대' }],
  },
  {
    id: 'president',
    role: '회장',
    category: 'leadership',
    members: [{ name: '안경자', affiliation: '서울교대' }],
  },
  {
    id: 'vp',
    role: '부회장',
    category: 'leadership',
    members: [
      { subRole: '편집출판', name: '소영순', affiliation: '서울대' },
      { subRole: '학술연구', name: '김기택', affiliation: '서울대' },
      { subRole: '기획조정', name: '임희정', affiliation: '서울교대' },
      { subRole: '국제협력', name: '김은주', affiliation: '한양여대' },
      { subRole: '섭외홍보', name: '신정아', affiliation: '동국대' },
      { subRole: '정보기술', name: '신동광', affiliation: '광주교대' },
      { subRole: '교육연수', name: '윤택남', affiliation: '춘천교대' },
    ],
  },
  {
    id: 'secretary',
    role: '총무이사',
    category: 'leadership',
    members: [
      { subRole: '학회운영', name: '장인철', affiliation: '서울대' },
      { subRole: '연구재단', name: '주금정', affiliation: '인덕대' },
      { subRole: 'IT', name: '권서경', affiliation: '서울교대' },
    ],
  },
  {
    id: 'treasurer',
    role: '재무이사',
    category: 'leadership',
    members: [
      { subRole: '학회운영', name: '이종봉', affiliation: '사이버한국외대' },
      { subRole: '회원관리', name: '남보라', affiliation: '경인교대' },
    ],
  },
  {
    id: 'editorial',
    role: '편집출판이사',
    category: 'committee',
    members: [
      { name: '안수진', affiliation: '전주교대' },
      { name: '김민경', affiliation: '한국교원대' },
      { name: '김채은', affiliation: '부산대' },
      { name: '김현우', affiliation: '평가원' },
      { name: '김현정', affiliation: '한국외대' },
      { name: '남윤주', affiliation: '한양대' },
      { name: '배은영', affiliation: '서울대' },
      { name: '손희연', affiliation: '서울교대' },
      { name: '이문우', affiliation: '연세대' },
      { name: '이미영', affiliation: '서울대' },
      { name: '이미진', affiliation: '이화여대' },
      { name: '정승곤', affiliation: '서울대' },
      { name: '조수경', affiliation: '한국외대' },
      { name: '진해연', affiliation: '방통대' },
      { name: '황필아', affiliation: '경인교대' },
      { name: '쥬디인', affiliation: '한국교원대' },
      { name: '김아름', affiliation: '서호주대' },
      { name: '백준오', affiliation: '브리검영대' },
      { name: '이주성', affiliation: '홍콩교육대' },
      { name: '황혜림', affiliation: '홍콩중문대' },
    ],
  },
  {
    id: 'research',
    role: '학술연구이사',
    category: 'committee',
    members: [
      { name: '김영주', affiliation: '경희대' },
      { name: '박유정', affiliation: '성균관대' },
      { name: '박지현', affiliation: '경인교대' },
      { name: '백순도', affiliation: '국민대' },
      { name: '서보람', affiliation: '광주교대' },
      { name: '성민창', affiliation: '경인교대' },
      { name: '손명은', affiliation: '서울과기대' },
      { name: '이선진', affiliation: '한국학중앙연구원' },
      { name: '이영아', affiliation: '청주교대' },
      { name: '최원경', affiliation: '평가원' },
    ],
  },
  {
    id: 'planning',
    role: '기획조정이사',
    category: 'committee',
    members: [
      { name: '김성혜', affiliation: '평가원' },
      { name: '김태영', affiliation: '중앙대' },
      { name: '박해인', affiliation: '경희대' },
      { name: '송민영', affiliation: '고려사이버대' },
      { name: '조혜경', affiliation: '한국폴리텍대' },
      { name: '최윤정', affiliation: '강원대' },
    ],
  },
  {
    id: 'international',
    role: '국제협력이사',
    category: 'committee',
    members: [
      { name: '구일민', affiliation: '평택대' },
      { name: '박은성', affiliation: '서강대' },
      { name: '안지은', affiliation: '사이버한국외대' },
      { name: '이연준', affiliation: '대구교대' },
      { name: '이혜원', affiliation: '성균관대' },
      { name: '임수연', affiliation: '진주교대' },
      { name: '임형민', affiliation: '영국문화원' },
      { name: '조소은', affiliation: '한국외대' },
      { name: '최현경', affiliation: '옥스포드대출판부' },
    ],
  },
  {
    id: 'pr',
    role: '섭외홍보이사',
    category: 'committee',
    members: [
      { name: '박광현', affiliation: '명지대' },
      { name: '성은경', affiliation: '사이버한국외대' },
      { name: '윤홍옥', affiliation: '제주대' },
      { name: '이보영', affiliation: '주 미소아' },
      { name: '조보경', affiliation: '평가원' },
      { name: '조정화', affiliation: '홍익대' },
    ],
  },
  {
    id: 'it',
    role: '정보기술이사',
    category: 'committee',
    members: [
      { name: '김남희', affiliation: '한양사이버대' },
      { name: '송상헌', affiliation: '고려대' },
      { name: '이혜진', affiliation: '원광대' },
      { name: '임재현', affiliation: '대구교대' },
      { name: '조규희', affiliation: '경인교대' },
      { name: '황요한', affiliation: '전북대' },
    ],
  },
  {
    id: 'education',
    role: '교육연수이사',
    category: 'committee',
    members: [
      { name: '배지영', affiliation: '국립공주대' },
      { name: '이진화', affiliation: '중앙대' },
      { name: '주형미', affiliation: '평가원' },
      { name: '최종갑', affiliation: '춘천교대' },
      { name: '김낙훈', affiliation: '잠신고' },
      { name: '김은송', affiliation: '동양초' },
    ],
  },
  {
    id: 'operations',
    role: '운영이사',
    category: 'committee',
    members: [
      { name: '김혜리', affiliation: '서울교대' },
      { name: '마지현', affiliation: '전남대' },
      { name: '신상근', affiliation: '이화여대' },
      { name: '윤현숙', affiliation: '한국외대' },
      { name: '정채관', affiliation: '국립인천대' },
    ],
  },
  {
    id: 'auditor',
    role: '감사',
    category: 'leadership',
    members: [
      { name: '심은숙', affiliation: '상지대' },
      { name: '이선희', affiliation: '사이버한국외대' },
    ],
  },
];
