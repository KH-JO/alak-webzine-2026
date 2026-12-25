# ALAK 2026 웹진 (한국응용언어학회 2026년 12월호)

개편된 한국응용언어학회(`https://alak.or.kr`)의 브랜드 아이덴티티를 계승하여 제작한 **2026 공식 온라인 웹진**입니다.

## 주요 특징

- **ALAK 공식 디자인 통일감**: 딥 네이비(`#1a2351`), 시그니처 퍼플(`#7657b6`), 로열 블루(`#0d63ba`), 에메랄드(`#1aaf72`), 스카이 블루 라운드 패널(`#e5f6fd`)
- **인터랙티브 웹진 경험**: 상단 읽기 진행률 바, 스크롤 스파이 목차, 포스터·사진 고화질 확대 모달(Lightbox), 학술지 호별 탭·실시간 검색, 신입회원(133명) & 임원진 실시간 검색, 연회비 계좌번호 원클릭 복사, PDF 인쇄/저장 지원
- **데이터 분리 구조**: 모든 원고와 명단이 `src/data/` 폴더에 분리되어 있어 추후 원고 반영 및 차기년도(2027) 인수인계가 간편합니다.

## 로컬 실행

```bash
npm install
npm run dev
```

## 콘텐츠 업데이트 위치 (`src/data/`)

- `src/data/issue2026.ts`: 발행 정보, **회장 인사말** (`PRESIDENT_GREETING`), **회원 신간/동정**, CAS 인증, **추가 기획 코너** (`EXTRA_SECTIONS`)
- `src/data/events2026.ts`: 2026 국제학술대회, Bridge Talk, 연구방법론 워크숍 1~6차
- `src/data/journal2026.ts`: 『응용언어학』 제42권 1~4호 논문 목록 (4호 발간 시 `42-4` 배열에 추가)
- `src/data/newMembers2026.ts`: 2026 신입회원 명단 (133명)
- `src/data/board2026.ts`: 제20대 임원진 명단
- `src/data/organizations.ts`: 국내·해외 자매학회 및 후원기관

## 무료 배포 방법

### 방법 1: Vercel 배포 (가장 빠름 · PR 미리보기 지원)
1. 이 폴더를 GitHub 저장소에 Push 합니다.
2. [Vercel](https://vercel.com)에서 해당 저장소를 Import 합니다 (Vite 자동 감지).
3. Deploy를 누르면 즉시 무료 HTTPS 주소로 배포됩니다.

### 방법 2: GitHub Pages 배포 (학회·비영리 단체 영구 무료)
1. `.github/workflows/deploy.yml`이 이미 포함되어 있습니다.
2. GitHub 저장소 `Settings → Pages → Source`를 **GitHub Actions**로 설정합니다.
3. `main` 브랜치에 Push 하면 자동으로 빌드 및 배포됩니다.
