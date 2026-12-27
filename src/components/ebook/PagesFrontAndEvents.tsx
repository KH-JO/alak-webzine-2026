import { ArrowRight, ArrowUpRight, ExternalLink, FileEdit, Play, Users, ZoomIn } from 'lucide-react';
import {
  BRIDGE_TALK_2026,
  CONFERENCE_2026,
  SPECIAL_NOTICES_2026,
  WORKSHOPS_2026,
  WORKSHOPS_2026_OVERVIEW,
} from '../../data/events2026';
import {
  ISSUE_META,
  PRESIDENT_ELECT_NOTICE,
  PRESIDENT_GREETING,
  YEAR_HIGHLIGHTS,
} from '../../data/issue2026';
import type { LightboxImage } from '../LightboxModal';

export interface BookTocEntry {
  chapter: string;
  title: string;
  teaser: string;
  targetPage: number; // 1-based page number (1..20)
}

export const BOOK_TOC_ENTRIES: BookTocEntry[] = [
  {
    chapter: '01',
    title: '회장 인사말',
    teaser: '제20대 안경자 회장 이임 인터뷰 · 제21대 신정아 회장 선출',
    targetPage: 3,
  },
  {
    chapter: '02',
    title: '2026 ALAK 국제학술대회',
    teaser: '기조·특별강연 · 사전 워크숍 · 현장 화보 · 사진모음 동영상 3편',
    targetPage: 5,
  },
  {
    chapter: '03',
    title: '2026 ALAK Bridge Talk',
    teaser: '신진연구자 멘토링 포럼 및 생성형 AI 연구윤리 가이드',
    targetPage: 8,
  },
  {
    chapter: '04',
    title: '2026 연구방법론 워크숍',
    teaser: '공식 전체 포스터 및 1–6차 온라인 워크숍 기록',
    targetPage: 9,
  },
  {
    chapter: '05',
    title: '학술지 『응용언어학』 제42권',
    teaser: '1–3호 17편 수록 · 4호 11편 발간 예정 · 투고 규정 안내',
    targetPage: 11,
  },
  {
    chapter: '06',
    title: 'ALAK CAS 인증 안내',
    teaser: '교육콘텐츠·평가·소프트웨어 공식 제품인증 안내 및 기준',
    targetPage: 13,
  },
  {
    chapter: '07',
    title: '회원 소식',
    teaser: '회원 신간 2권 · 2026 신입회원 133명 · 회원가입 안내',
    targetPage: 14,
  },
  {
    chapter: '08',
    title: '제20대 임원진 명단',
    teaser: '회장단 및 9개 분과별 임원진',
    targetPage: 17,
  },
  {
    chapter: '09',
    title: '해외 자매학회 교류 현황·국내외 자매학회·후원기관',
    teaser: 'Thai TESOL·CELEA·JACET 초청 교류 및 39개 기관 로고',
    targetPage: 18,
  },
  {
    chapter: '10',
    title: 'ALAK 신규 홈페이지 운영 안내',
    teaser: '공식 홈페이지 · 온라인 논문투고시스템(JOSS) · 학술지 홈페이지',
    targetPage: 21,
  },
];

/* ================= P.01 FRONT COVER (ENLARGED MASTHEAD + TRIMMED FULL-BLEED PHOTO) ================= */
export function Page01FrontCover({
  onOpenBook,
  onOpenLightbox,
}: {
  onOpenBook: () => void;
  onOpenLightbox: (img: LightboxImage) => void;
}) {
  return (
    <div className="h-full w-full flex flex-col justify-between bg-[#fdfcf9] border-l-[10px] border-l-alak-navy px-6 sm:px-8 py-4 sm:py-5 overflow-hidden relative">
      {/* Top Utility Bar */}
      <div className="shrink-0 flex items-center justify-between border-b border-stone-300 pb-2">
        <img
          src={ISSUE_META.logoUrl}
          alt="한국응용언어학회 ALAK"
          className="h-6 sm:h-7 w-auto object-contain"
        />
        <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-stone-500">
          {ISSUE_META.issueCode}
        </span>
      </div>

      {/* Centered Editorial Core — Balanced Masthead + Full-Bleed Photo + Cover Story */}
      <div className="flex-1 min-h-0 flex flex-col justify-center gap-3.5 sm:gap-4 py-1">
        {/* Enlarged ALAK NEWS LETTER Title */}
        <div className="text-center pb-2.5 border-b-2 border-alak-navy">
          <p className="text-[10.5px] font-semibold tracking-[0.22em] uppercase text-alak-purple">
            THE APPLIED LINGUISTICS ASSOCIATION OF KOREA
          </p>
          <h1 className="mt-1 font-display text-[32px] sm:text-[42px] font-semibold tracking-[0.03em] text-alak-navy leading-none whitespace-nowrap">
            ALAK NEWS LETTER
          </h1>
          <p className="mt-2 font-serif text-sm sm:text-[15px] font-medium text-stone-600">
            2026 한국응용언어학회 소식지 · 2026년 12월호
          </p>
        </div>

        {/* Full-Bleed Trimmed Group Photo — Minimal Thin Navy Caption Bar */}
        <button
          type="button"
          onClick={() =>
            onOpenLightbox({
              url: ISSUE_META.heroImageUrl,
              title: '2026 ALAK International Conference 전체 기념사진',
              caption:
                '2026년 9월 12일 서울교육대학교 사향융합체육관 그랜드홀 · AI 시대의 응용언어학, 초학제적 협력과 혁신',
              linkUrl:
                'https://alak.or.kr/bbs/gallery/7c9fe22c-d76e-4849-88fb-d327d52747f8',
              linkLabel: '공식 갤러리 보기',
            })
          }
          className="group relative -mx-6 sm:-mx-8 bg-[#121a38] border-y border-stone-300 overflow-hidden focus:outline-none block shadow-sm"
        >
          <img
            src={ISSUE_META.heroImageUrl}
            alt="2026 ALAK 국제학술대회 전체 기념사진"
            className="w-full h-auto block transition-transform duration-700 group-hover:scale-[1.02]"
          />
          <div className="px-6 sm:px-8 py-1.5 bg-[#121a38] flex items-center justify-between text-[10.5px] text-white/85">
            <span>2026 ALAK 국제학술대회 전체 기념사진 (2026.09.12 · 서울교육대학교)</span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-white/95 text-alak-navy text-[10px] font-bold shrink-0">
              <ZoomIn className="w-2.5 h-2.5 text-alak-purple" />
              확대
            </span>
          </div>
        </button>

        {/* Compact Cover Story (Single-Line Headline + Slim Focus Block) */}
        <div className="space-y-2">
          <div className="space-y-0.5">
            <p className="text-[10px] font-bold tracking-[0.16em] uppercase text-alak-purple">
              COVER STORY · 2026 ANNUAL EDITION
            </p>
            <h2 className="font-serif text-[14.5px] sm:text-[16.5px] font-bold text-alak-navy leading-snug whitespace-nowrap tracking-tight">
              {ISSUE_META.subtitle}
            </h2>
          </div>

          <div className="bg-[#f5f4ef] border-l-4 border-l-alak-navy border border-stone-200/90 px-3.5 py-2 space-y-1">
            <dl className="space-y-1 text-[10.8px] sm:text-[11.2px] leading-snug">
              <div className="flex items-baseline gap-2.5">
                <dt className="font-bold text-alak-navy whitespace-nowrap w-20 shrink-0">
                  회장단
                </dt>
                <dd className="text-stone-700 truncate">
                  제20대 안경자 회장 인사말 · 제21대 신정아 회장 선출
                </dd>
              </div>
              <div className="flex items-baseline gap-2.5">
                <dt className="font-bold text-alak-navy whitespace-nowrap w-20 shrink-0">
                  학술 행사
                </dt>
                <dd className="text-stone-700 truncate">
                  국제학술대회 · 에이전틱 AI 사전 워크숍 · 연구방법론 워크숍 6회 · Bridge Talk
                </dd>
              </div>
              <div className="flex items-baseline gap-2.5">
                <dt className="font-bold text-alak-navy whitespace-nowrap w-20 shrink-0">
                  학술지 · 인증
                </dt>
                <dd className="text-stone-700 truncate">
                  『응용언어학』 제42권 발간 · CAS 제품인증 · 신규 홈페이지 운영
                </dd>
              </div>
              <div className="flex items-baseline gap-2.5">
                <dt className="font-bold text-alak-navy whitespace-nowrap w-20 shrink-0">
                  회원 · 교류
                </dt>
                <dd className="text-stone-700 truncate">
                  회원 신간 2권 · 해외 자매학회 교류 · 신입회원 133명
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* Bottom Colophon & Open Button */}
      <div className="shrink-0 pt-2 border-t border-stone-300 flex items-center justify-between gap-3">
        <div className="text-[11px] text-stone-500 leading-snug">
          <span className="font-semibold text-alak-navy">발행일 {ISSUE_META.issueDate}</span>
          <span className="mx-1.5 text-stone-300">|</span>
          <span>{ISSUE_META.publisher}</span>
        </div>
        <button
          type="button"
          onClick={onOpenBook}
          className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-alak-navy hover:bg-alak-purple text-white text-xs sm:text-sm font-bold transition-colors shadow-sm shrink-0"
        >
          <span>책 펼치기</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

/* ================= P.02 TABLE OF CONTENTS ================= */
export function Page02Contents({
  onJumpToPage,
}: {
  onJumpToPage: (page: number) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="pb-2.5 border-b-2 border-alak-navy flex items-baseline justify-between">
        <div>
          <p className="text-[0.7em] font-bold tracking-[0.2em] uppercase text-alak-purple">
            IN THIS ISSUE
          </p>
          <h2 className="font-serif text-[1.4em] font-bold text-alak-navy mt-0.5">
            이번 호 목차
          </h2>
        </div>
        <span className="text-[0.74em] text-stone-500">클릭하여 바로 이동</span>
      </div>

      <ol className="divide-y divide-stone-200">
        {BOOK_TOC_ENTRIES.map((entry) => (
          <li key={entry.chapter}>
            <button
              type="button"
              onClick={() => onJumpToPage(entry.targetPage)}
              className="group w-full text-left py-2 flex items-start gap-2.5 transition-colors"
            >
              <span className="font-display font-semibold text-[0.9em] text-alak-purple w-5 shrink-0 pt-0.5">
                {entry.chapter}
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-serif font-bold text-[0.92em] text-alak-navy group-hover:text-alak-purple transition-colors">
                    {entry.title}
                  </span>
                  <span className="inline-flex items-center gap-0.5 font-display text-[0.76em] text-stone-400 group-hover:text-alak-purple shrink-0">
                    p.{String(entry.targetPage).padStart(2, '0')}
                    <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
                <p className="text-[0.76em] text-stone-500 truncate">
                  {entry.teaser}
                </p>
              </div>
            </button>
          </li>
        ))}
      </ol>

      {/* Compact Year in Numbers */}
      <div className="pt-3 border-t border-stone-300">
        <p className="text-[0.7em] font-bold tracking-[0.18em] uppercase text-stone-500 mb-2">
          2026 AT A GLANCE · 숫자로 보는 ALAK
        </p>
        <div className="grid grid-cols-2 gap-2.5">
          {YEAR_HIGHLIGHTS.map((stat) => (
            <div key={stat.label} className="border-l-2 border-alak-purple/50 pl-2.5">
              <div className="flex items-baseline gap-0.5">
                <span className="font-display text-[1.3em] font-semibold text-alak-navy leading-none">
                  {stat.value}
                </span>
                <span className="font-serif text-[0.78em] font-bold text-alak-purple">
                  {stat.unit}
                </span>
                <span className="text-[0.78em] font-bold text-alak-navy ml-1.5 truncate">
                  {stat.label}
                </span>
              </div>
              <p className="text-[0.7em] text-stone-500 leading-snug mt-0.5 truncate">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ================= P.03 PRESIDENT'S GREETING (PART 1 — Q1 & Q2) ================= */
export function Page03GreetingPart1() {
  const firstTwoQAs = PRESIDENT_GREETING.qaList.slice(0, 2);

  return (
    <div className="space-y-3">
      <div className="pb-2 border-b border-stone-300">
        <p className="text-[0.7em] font-bold tracking-[0.18em] uppercase text-alak-purple">
          01 · PRESIDENT&apos;S INTERVIEW (1 / 2)
        </p>
        <h2 className="font-serif text-[1.4em] font-bold text-alak-navy mt-0.5">
          회장 인사말
        </h2>
        <p className="text-[0.76em] text-stone-500 mt-0.5">
          {PRESIDENT_GREETING.authorName} · {PRESIDENT_GREETING.authorTitle}
        </p>
      </div>

      {PRESIDENT_GREETING.isDraft && (
        <div className="flex items-center gap-2 px-3 py-1.5 bg-amber-50 border border-amber-300/80 text-amber-900 text-[0.75em]">
          <FileEdit className="w-3.5 h-3.5 shrink-0" />
          <span>{PRESIDENT_GREETING.draftNote}</span>
        </div>
      )}

      <div className="grid grid-cols-12 gap-3.5 items-center bg-[#f4f8fb] border border-stone-200/90 p-3">
        <div className="col-span-4 flex flex-col items-center">
          <div className="w-full max-w-[118px] aspect-[4/5] bg-gradient-to-b from-[#edf6fb] via-[#e2f0f8] to-[#d6e8f5] border border-white shadow-sm overflow-hidden flex items-end justify-center pt-1.5 px-1">
            <img
              src={ISSUE_META.presidentPhotoUrl}
              alt="안경자 제20대 한국응용언어학회 회장"
              className="w-full h-full object-contain object-bottom"
            />
          </div>
          <p className="text-[0.66em] font-semibold text-alak-navy mt-1 text-center">
            안경자 회장 (서울교대)
          </p>
        </div>
        <blockquote className="col-span-8 border-l-2 border-alak-purple pl-3 py-0.5">
          <p className="font-serif text-[0.86em] text-alak-navy leading-[1.68]">
            {PRESIDENT_GREETING.pullQuote}
          </p>
          <p className="text-[0.72em] text-stone-500 mt-1.5">
            — 제20대 한국응용언어학회 회장
          </p>
        </blockquote>
      </div>

      <div className="divide-y divide-stone-200">
        {firstTwoQAs.map((qa, idx) => (
          <div key={idx} className="py-2.5 first:pt-0 space-y-1.5">
            <h3 className="font-serif font-bold text-[0.9em] text-alak-navy leading-snug">
              <span className="font-display text-alak-purple mr-1.5">
                Q{idx + 1}.
              </span>
              {qa.question}
            </h3>
            {qa.paragraphs.map((p, pIdx) => (
              <p
                key={pIdx}
                className="text-[0.81em] text-stone-700 leading-[1.68]"
              >
                {p}
              </p>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ================= P.04 PRESIDENT'S GREETING (PART 2 — Q3) + 21ST PRESIDENT ELECT ================= */
export function Page04GreetingPart2() {
  const lastQA = PRESIDENT_GREETING.qaList[2];

  return (
    <div className="space-y-4">
      <div className="pb-2 border-b border-stone-300">
        <p className="text-[0.68em] font-bold tracking-[0.18em] uppercase text-alak-purple">
          01 · PRESIDENT&apos;S INTERVIEW (2 / 2) &amp; 21ST PRESIDENT ELECT
        </p>
        <h2 className="font-serif text-[1.4em] font-bold text-alak-navy mt-0.5">
          새해 인사 · 제21대 회장 선출 공지
        </h2>
      </div>

      {lastQA && (
        <div className="space-y-2.5 pb-4 border-b border-stone-300">
          <h3 className="font-serif font-bold text-[0.94em] text-alak-navy leading-snug">
            <span className="font-display text-alak-purple mr-1.5">Q3.</span>
            {lastQA.question}
          </h3>
          {lastQA.paragraphs.map((p, pIdx) => (
            <p
              key={pIdx}
              className="text-[0.85em] text-stone-700 leading-[1.78]"
            >
              {p}
            </p>
          ))}
          <p className="pt-1 text-right font-serif text-[0.82em] font-bold text-alak-navy">
            제20대 한국응용언어학회 회장 안경자 드림
          </p>
        </div>
      )}

      {/* 21st President Election Official Announcement */}
      <div className="bg-[#f4f1fa] border-l-4 border-l-alak-purple border border-alak-purple/20 p-4 space-y-2">
        <div className="flex flex-wrap items-baseline justify-between gap-1">
          <span className="text-[0.68em] font-bold tracking-[0.16em] uppercase text-alak-purple">
            {PRESIDENT_ELECT_NOTICE.eyebrow}
          </span>
          <span className="text-[0.74em] font-bold text-alak-navy">
            {PRESIDENT_ELECT_NOTICE.term}
          </span>
        </div>
        <h3 className="font-serif text-[1.02em] font-bold text-alak-navy">
          {PRESIDENT_ELECT_NOTICE.title} —{' '}
          <span className="text-alak-purple">
            {PRESIDENT_ELECT_NOTICE.presidentElect}
          </span>
        </h3>
        <div className="space-y-1.5 text-[0.83em] text-stone-700 leading-[1.74]">
          {PRESIDENT_ELECT_NOTICE.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ================= P.05 CONFERENCE OVERVIEW & PLENARY SPEAKERS ================= */
export function Page05Conference({
  onOpenLightbox,
}: {
  onOpenLightbox: (img: LightboxImage) => void;
}) {
  return (
    <div className="space-y-3.5">
      <div className="pb-2 border-b border-stone-300">
        <p className="text-[0.7em] font-bold tracking-[0.18em] uppercase text-alak-purple">
          02 · ANNUAL CONFERENCE · 2026.09.12 (1 / 3)
        </p>
        <h2 className="font-serif text-[1.4em] font-bold text-alak-navy mt-0.5 leading-snug">
          2026 ALAK 국제학술대회
        </h2>
        <p className="font-serif text-[0.9em] text-alak-blue font-medium mt-0.5">
          “{CONFERENCE_2026.themeKo}”
        </p>
        <p className="text-[0.72em] text-stone-500 mt-0.5">
          {CONFERENCE_2026.themeEn}
        </p>
      </div>

      <div className="grid grid-cols-12 gap-3.5 items-start">
        <div className="col-span-5">
          <button
            type="button"
            onClick={() =>
              onOpenLightbox({
                url: CONFERENCE_2026.posterUrl,
                title: CONFERENCE_2026.title,
                caption: `${CONFERENCE_2026.date} · ${CONFERENCE_2026.venue}`,
                linkUrl: CONFERENCE_2026.links.programBook,
                linkLabel: '공식 프로그램북 보기',
              })
            }
            className="group relative block w-full bg-white p-1.5 border border-stone-300"
          >
            <img
              src={CONFERENCE_2026.posterUrl}
              alt="2026 ALAK 국제학술대회 포스터"
              className="w-full max-h-44 object-contain"
            />
            <span className="absolute bottom-1.5 right-1.5 px-2 py-0.5 bg-alak-navy/90 text-white text-[10px] font-bold inline-flex items-center gap-1">
              <ZoomIn className="w-2.5 h-2.5" />
              확대
            </span>
          </button>
        </div>

        <dl className="col-span-7 space-y-2 text-[0.82em]">
          <div className="pb-1.5 border-b border-stone-200">
            <dt className="text-[0.74em] font-bold uppercase text-stone-400">일시</dt>
            <dd className="font-bold text-alak-navy mt-0.5">{CONFERENCE_2026.date}</dd>
          </div>
          <div className="pb-1.5 border-b border-stone-200">
            <dt className="text-[0.74em] font-bold uppercase text-stone-400">장소</dt>
            <dd className="font-bold text-alak-navy mt-0.5">{CONFERENCE_2026.venue}</dd>
          </div>
          <div className="pt-0.5 flex flex-wrap gap-2 text-[0.78em] font-bold">
            <a
              href={CONFERENCE_2026.links.invitedSpeakers}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1 bg-alak-purple hover:bg-alak-purple-dark text-white transition-colors"
            >
              <Users className="w-3 h-3" />
              <span>Invited Speakers 소개</span>
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
            <a
              href={CONFERENCE_2026.links.programBook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1 border border-alak-navy/30 bg-white text-alak-navy hover:border-alak-purple hover:text-alak-purple transition-colors"
            >
              <span>프로그램북</span>
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
          </div>
          <div className="flex flex-wrap gap-3 text-[0.76em] font-bold">
            <a
              href={CONFERENCE_2026.links.conferenceSite}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-alak-blue underline underline-offset-4"
            >
              학술대회 사이트 <ExternalLink className="w-2.5 h-2.5" />
            </a>
            <a
              href={CONFERENCE_2026.links.acknowledgmentPost}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-stone-600 underline underline-offset-4"
            >
              감사인사 <ExternalLink className="w-2.5 h-2.5" />
            </a>
          </div>
        </dl>
      </div>

      {/* Invited Speakers — Plenary Speakers */}
      <div className="space-y-1.5">
        <div className="flex items-baseline justify-between gap-2">
          <p className="text-[0.72em] font-bold tracking-[0.16em] uppercase text-alak-purple">
            INVITED SPEAKERS · PLENARY SPEAKERS · 기조강연
          </p>
          <span className="text-[0.7em] text-stone-400">특별강연(5인) 다음 쪽 계속 →</span>
        </div>
        <div className="divide-y divide-stone-200 border-y border-stone-300">
          {CONFERENCE_2026.plenarySpeakers.map((speaker) => (
            <div key={speaker.name} className="py-2">
              <p className="text-[0.86em] font-bold text-alak-navy">
                {speaker.name}{' '}
                <span className="font-normal text-[0.84em] text-stone-500">
                  — {speaker.affiliation}
                </span>
              </p>
              <p className="font-serif text-[0.8em] text-stone-700 leading-snug mt-0.5">
                “{speaker.topic}”
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ================= P.06 FEATURED SPEAKERS (5) & PRE-CONFERENCE WORKSHOP ================= */
export function Page06ConferenceFeaturedAndPre() {
  return (
    <div className="space-y-3">
      <div className="pb-2 border-b border-stone-300 flex items-end justify-between gap-2">
        <div>
          <p className="text-[0.7em] font-bold tracking-[0.18em] uppercase text-alak-blue">
            02 · INVITED SPEAKERS &amp; PRE-CONFERENCE (2 / 3)
          </p>
          <h2 className="font-serif text-[1.4em] font-bold text-alak-navy mt-0.5">
            해외 자매학회 특별강연 · 사전 워크숍
          </h2>
        </div>
        <a
          href={CONFERENCE_2026.links.invitedSpeakers}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-2.5 py-1 bg-alak-purple/10 hover:bg-alak-purple text-alak-purple hover:text-white text-[0.72em] font-bold transition-colors shrink-0"
        >
          <Users className="w-3 h-3" />
          <span>Invited Speakers 소개</span>
          <ExternalLink className="w-2.5 h-2.5" />
        </a>
      </div>

      {/* Featured Speakers (Affiliated International Organizations — 5 Speakers) */}
      <div className="space-y-1.5">
        <p className="text-[0.7em] font-bold tracking-[0.15em] uppercase text-alak-purple">
          FEATURED SPEAKERS · 특별강연 (Affiliated International Organizations)
        </p>
        <div className="divide-y divide-stone-200 border-y border-stone-300">
          {CONFERENCE_2026.featuredSpeakers.map((speaker) => (
            <div key={speaker.name} className="py-1.5">
              <p className="text-[0.81em] font-bold text-alak-navy leading-snug">
                {speaker.name}{' '}
                <span className="font-normal text-[0.88em] text-stone-500">
                  ({speaker.affiliation})
                </span>
              </p>
              <p className="font-serif text-[0.75em] text-stone-700 leading-snug mt-0.5">
                {speaker.topic}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Pre-Conference Workshop Callout */}
      <div className="bg-alak-sky/55 border-l-4 border-l-alak-blue border border-stone-200 px-3 py-2.5 space-y-1.5">
        <div className="flex flex-wrap items-baseline justify-between gap-1">
          <span className="text-[0.7em] font-bold uppercase tracking-[0.14em] text-alak-blue">
            PRE-CONFERENCE WORKSHOP · {CONFERENCE_2026.preWorkshop.venue}
          </span>
          <span className="text-[0.74em] text-stone-600">
            {CONFERENCE_2026.preWorkshop.date}
          </span>
        </div>
        <h3 className="font-serif text-[0.95em] font-bold text-alak-navy">
          {CONFERENCE_2026.preWorkshop.theme}
        </h3>
        <div className="grid grid-cols-2 gap-2.5 pt-1.5 border-t border-alak-blue/15 text-[0.79em]">
          {CONFERENCE_2026.preWorkshop.sessions.map((s) => (
            <div key={s.speaker}>
              <p className="text-[0.78em] font-bold text-alak-blue">{s.time}</p>
              <p className="font-bold text-alak-navy leading-snug">{s.topic}</p>
              <p className="text-stone-600 text-[0.86em]">{s.speaker}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ================= P.07 CONFERENCE PHOTO ESSAY, VIDEOS & PROGRAM BOOK ================= */
export function Page07ConferenceMedia({
  onOpenLightbox,
}: {
  onOpenLightbox: (img: LightboxImage) => void;
}) {
  return (
    <div className="space-y-2.5">
      <div className="pb-2 border-b border-stone-300 flex items-end justify-between gap-2">
        <div>
          <p className="text-[0.7em] font-bold tracking-[0.18em] uppercase text-alak-blue">
            02 · PHOTO ESSAY &amp; VIDEO ARCHIVE (3 / 3)
          </p>
          <h2 className="font-serif text-[1.4em] font-bold text-alak-navy mt-0.5">
            학술대회 현장 화보 · 사진모음 동영상
          </h2>
        </div>
        <a
          href={CONFERENCE_2026.links.galleryPost}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[0.74em] font-bold text-alak-purple hover:underline inline-flex items-center gap-1 shrink-0"
        >
          전체 22장 보기 <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      {/* 4-Frame Photo Essay */}
      <div className="grid grid-cols-2 gap-2">
        {CONFERENCE_2026.galleryImages.map((photo, idx) => (
          <figure key={idx} className="space-y-0.5">
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  url: photo.url,
                  title: '2026 ALAK 국제학술대회 현장',
                  caption: photo.caption,
                  linkUrl: CONFERENCE_2026.links.galleryPost,
                  linkLabel: '홈페이지 갤러리 보기',
                })
              }
              className="group block w-full h-[84px] overflow-hidden border border-stone-300 bg-stone-200"
            >
              <img
                src={photo.url}
                alt={photo.caption}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
            <figcaption className="text-[0.68em] text-stone-600 leading-snug truncate">
              <strong className="font-display text-alak-navy mr-1">
                Fig.{idx + 1}
              </strong>
              {photo.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      {/* 3 Conference Photo-Compilation Videos (Click to Play Modal, Zero Page-Load Traffic) */}
      <div className="space-y-1.5 pt-1 border-t border-stone-200">
        <div className="flex items-baseline justify-between">
          <p className="text-[0.69em] font-bold tracking-[0.15em] uppercase text-alak-purple">
            VIDEO ARCHIVE · 현장 사진모음 동영상 (3편 · 클릭 재생)
          </p>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {CONFERENCE_2026.videos.map((vid) => (
            <button
              key={vid.id}
              type="button"
              onClick={() =>
                onOpenLightbox({
                  url: vid.videoUrl,
                  mediaType: 'video',
                  posterUrl: vid.posterUrl,
                  title: `2026 ALAK ${vid.title}`,
                  caption: vid.subtitle,
                  linkUrl: CONFERENCE_2026.links.galleryPost,
                  linkLabel: '공식 갤러리 보기',
                })
              }
              className="group text-left bg-white border border-stone-300 hover:border-alak-purple overflow-hidden transition-colors shadow-sm"
            >
              <div className="relative h-[66px] w-full bg-alak-navy overflow-hidden">
                <img
                  src={vid.posterUrl}
                  alt={vid.title}
                  loading="lazy"
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="w-7 h-7 rounded-full bg-alak-navy/85 group-hover:bg-alak-purple text-white flex items-center justify-center shadow-md transition-colors">
                    <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                  </span>
                </span>
                <span className="absolute top-1 left-1 px-1.5 py-0.5 bg-alak-navy/85 text-white text-[8.5px] font-bold tracking-wider">
                  {vid.badge}
                </span>
              </div>
              <div className="p-1.5">
                <p className="font-serif font-bold text-[0.74em] text-alak-navy group-hover:text-alak-purple truncate">
                  {vid.title}
                </p>
                <p className="text-[0.64em] text-stone-500 truncate mt-0.5">
                  {vid.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Compact Official Program Book Banner */}
      <div className="bg-[#f5f4ef] border-l-4 border-l-alak-navy border border-stone-200 px-2.5 py-2 flex items-center gap-3">
        <button
          type="button"
          onClick={() =>
            onOpenLightbox({
              url: './images/program-book-poster.png',
              title: '2026 ALAK 국제학술대회 공식 프로그램북 포스터',
              caption: '기조·특별강연 및 전 분과 발표 일정·초록 수록',
              linkUrl: CONFERENCE_2026.links.programBook,
              linkLabel: '프로그램북 열람',
            })
          }
          className="w-16 h-12 shrink-0 overflow-hidden border border-stone-300 bg-white group"
        >
          <img
            src="./images/program-book-poster.png"
            alt="2026 ALAK 공식 프로그램북 포스터"
            loading="lazy"
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform"
          />
        </button>
        <div className="flex-1 min-w-0">
          <p className="text-[0.68em] font-bold text-alak-purple">
            OFFICIAL PROGRAM BOOK · 공식 프로그램북
          </p>
          <p className="font-serif font-bold text-[0.8em] text-alak-navy truncate">
            2026 국제학술대회 전 분과 발표 일정 및 초록 아카이브
          </p>
        </div>
        <a
          href={CONFERENCE_2026.links.programBook}
          target="_blank"
          rel="noopener noreferrer"
          className="px-2.5 py-1.5 bg-alak-navy hover:bg-alak-purple text-white text-[0.72em] font-bold inline-flex items-center gap-1 shrink-0 transition-colors"
        >
          <span>열람</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}

/* ================= P.07 ALAK BRIDGE TALK & RESEARCH ETHICS ================= */
export function Page07BridgeTalk({
  onOpenLightbox,
}: {
  onOpenLightbox: (img: LightboxImage) => void;
}) {
  return (
    <div className="space-y-2.5">
      <div className="pb-2 border-b border-stone-300">
        <p className="text-[0.7em] font-bold tracking-[0.18em] uppercase text-alak-emerald-dark">
          03 · NEW SCHOLARS FORUM · 2026.01.23
        </p>
        <h2 className="font-serif text-[1.4em] font-bold text-alak-navy mt-0.5">
          {BRIDGE_TALK_2026.title}
        </h2>
        <p className="font-serif text-[0.84em] text-alak-purple font-bold mt-0.5">
          {BRIDGE_TALK_2026.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-12 gap-3 items-start">
        <div className="col-span-5">
          <button
            type="button"
            onClick={() =>
              onOpenLightbox({
                url: BRIDGE_TALK_2026.posterUrl,
                title: BRIDGE_TALK_2026.title,
                caption: `${BRIDGE_TALK_2026.subtitle} · ${BRIDGE_TALK_2026.date}`,
                linkUrl: BRIDGE_TALK_2026.detailUrl,
                linkLabel: '행사 안내 원문 보기',
              })
            }
            className="group relative block w-full bg-white p-1 border border-stone-300"
          >
            <img
              src={BRIDGE_TALK_2026.posterUrl}
              alt="2026 ALAK Bridge Talk 포스터"
              loading="lazy"
              className="w-full max-h-36 object-contain"
            />
            <span className="absolute bottom-1 right-1 px-1.5 py-0.5 bg-alak-navy/90 text-white text-[9.5px] font-bold inline-flex items-center gap-1">
              <ZoomIn className="w-2.5 h-2.5" />
              확대
            </span>
          </button>
        </div>

        <div className="col-span-7 space-y-1 text-[0.79em] text-stone-700 leading-[1.58]">
          <p className="font-semibold text-alak-navy">
            {BRIDGE_TALK_2026.date} · {BRIDGE_TALK_2026.format}
          </p>
          <p>{BRIDGE_TALK_2026.description}</p>
          <p className="text-[0.82em] text-stone-500">{BRIDGE_TALK_2026.hosts}</p>
          <a
            href={BRIDGE_TALK_2026.detailUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-bold text-alak-purple underline underline-offset-4"
          >
            안내 원문 보기 <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* 4 Sessions — Compact 2x2 Editorial Grid */}
      <div className="grid grid-cols-2 gap-x-3.5 gap-y-2 py-2 border-y border-stone-300 text-[0.75em]">
        {BRIDGE_TALK_2026.sessions.map((s, idx) => (
          <div key={idx} className="space-y-0.5">
            <p className="leading-snug">
              <strong className="text-alak-navy">{s.mentee}</strong>
              <span className="text-stone-400 mx-1">with</span>
              <span className="font-semibold text-alak-blue">{s.mentor}</span>
            </p>
            <p className="text-stone-600 leading-snug text-[0.94em]">{s.topic}</p>
          </div>
        ))}
      </div>

      {/* Bridge Talk 4 Session Screenshots */}
      <div className="space-y-1">
        <p className="text-[0.68em] font-bold tracking-[0.16em] uppercase text-stone-500">
          ONLINE SESSION SNAPSHOTS · 발표 현장
        </p>
        <div className="grid grid-cols-4 gap-2">
          {BRIDGE_TALK_2026.photos.map((photo, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() =>
                onOpenLightbox({
                  url: photo.url,
                  title: `2026 ALAK Bridge Talk 발표 현장 (${idx + 1}/4)`,
                  caption: `${BRIDGE_TALK_2026.date} · ${BRIDGE_TALK_2026.subtitle}`,
                  linkUrl: BRIDGE_TALK_2026.detailUrl,
                  linkLabel: '행사 안내 원문',
                })
              }
              className="group aspect-[16/10] overflow-hidden border border-stone-300 bg-stone-200"
            >
              <img
                src={photo.url}
                alt={photo.caption}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </button>
          ))}
        </div>
      </div>

      {/* NRF Research Ethics Notice */}
      {SPECIAL_NOTICES_2026.map((notice) => (
        <div
          key={notice.title}
          className="bg-emerald-50/70 border-l-4 border-l-alak-emerald px-3 py-2 flex items-center justify-between gap-3 text-[0.76em]"
        >
          <div className="min-w-0">
            <p className="font-bold text-alak-emerald-dark text-[0.88em]">
              {notice.badge} · {notice.date}
            </p>
            <p className="font-serif font-bold text-alak-navy truncate">
              {notice.title}
            </p>
          </div>
          <a
            href={notice.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-bold text-alak-emerald-dark underline underline-offset-4 shrink-0"
          >
            열람 <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      ))}
    </div>
  );
}

/* ================= P.09–10 RESEARCH METHOD WORKSHOPS (SPLIT 1–3 & 4–6) ================= */
export function PageWorkshopsSplit({
  part,
  onOpenLightbox,
}: {
  part: 1 | 2;
  onOpenLightbox: (img: LightboxImage) => void;
}) {
  const items = part === 1 ? WORKSHOPS_2026.slice(0, 3) : WORKSHOPS_2026.slice(3, 6);

  return (
    <div className="space-y-2">
      <div className="pb-2 border-b border-stone-300 flex items-baseline justify-between gap-2">
        <div>
          <p className="text-[0.7em] font-bold tracking-[0.18em] uppercase text-alak-blue">
            04 · WORKSHOP SERIES ({part === 1 ? '1–3차' : '4–6차'})
          </p>
          <h2 className="font-serif text-[1.35em] font-bold text-alak-navy mt-0.5">
            2026 연구방법론 온라인 워크숍 {part === 1 ? '(상)' : '(하)'}
          </h2>
        </div>
        <button
          type="button"
          onClick={() =>
            onOpenLightbox({
              url: WORKSHOPS_2026_OVERVIEW.overviewPosterUrl,
              title: '2026 ALAK 연구방법론 온라인 워크숍 공식 포스터',
              caption: WORKSHOPS_2026_OVERVIEW.subtitle,
              linkUrl: WORKSHOPS_2026_OVERVIEW.overviewUrl,
              linkLabel: '전체 공지 보기',
            })
          }
          className="text-[0.74em] font-bold text-alak-purple underline underline-offset-4 shrink-0"
        >
          공식 포스터 크게 보기
        </button>
      </div>

      {part === 1 ? (
        <div className="bg-[#f5f4ef] border border-stone-200 px-2.5 py-2 flex items-center gap-3">
          <button
            type="button"
            onClick={() =>
              onOpenLightbox({
                url: WORKSHOPS_2026_OVERVIEW.overviewPosterUrl,
                title: '2026 ALAK 연구방법론 온라인 워크숍 공식 포스터',
                caption: WORKSHOPS_2026_OVERVIEW.subtitle,
                linkUrl: WORKSHOPS_2026_OVERVIEW.overviewUrl,
                linkLabel: '전체 공지 보기',
              })
            }
            className="group relative w-14 h-[62px] shrink-0 overflow-hidden border border-stone-300 bg-black shadow-sm"
          >
            <img
              src={WORKSHOPS_2026_OVERVIEW.overviewPosterUrl}
              alt="2026 연구방법론 워크숍 공식 포스터"
              loading="lazy"
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform"
            />
            <span className="absolute bottom-0.5 right-0.5 p-0.5 bg-white/95 text-alak-purple">
              <ZoomIn className="w-2.5 h-2.5" />
            </span>
          </button>
          <div className="min-w-0 space-y-0.5">
            <p className="text-[0.68em] font-bold uppercase tracking-[0.14em] text-alak-purple">
              OFFICIAL SERIES POSTER · 2026.04 – 2026.12 (총 6회)
            </p>
            <p className="text-[0.75em] text-stone-700 leading-snug">
              상반기(1–3차)에는 담화 분석 시각화(ODA), Rasch 언어측정, 시스템 로그 기반 생존분석 등 계량·실증 연구방법론을 집중 탐색했습니다.
            </p>
          </div>
        </div>
      ) : (
        <p className="text-[0.78em] text-stone-600 leading-snug">
          하반기(4–6차)에는 SLA 언어평가 및 보고 관행, 언어교육 질적 연구, MFA 기반 음성 데이터 자동 분석까지 폭넓은 실습 강의를 진행했습니다.
        </p>
      )}

      <div className="grid grid-rows-3 divide-y divide-stone-200">
        {items.map((ws) => (
          <article
            key={ws.round}
            className="py-1.5 grid grid-cols-12 gap-3 items-center"
          >
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  url: ws.posterUrl,
                  title: `[${ws.round}차 워크숍] ${ws.title}`,
                  caption: `${ws.date} · ${ws.speaker} (${ws.affiliation})`,
                  linkUrl: ws.detailUrl,
                  linkLabel: '워크숍 상세 보기',
                })
              }
              className="col-span-4 relative bg-white border border-stone-300 overflow-hidden aspect-[4/2.82] w-full group shadow-sm"
            >
              <img
                src={ws.posterUrl}
                alt={`${ws.round}차 워크숍 포스터`}
                loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
              />
              <span className="absolute bottom-1 right-1 p-1 bg-white/90 border border-stone-200 text-alak-purple opacity-85 group-hover:opacity-100">
                <ZoomIn className="w-2.5 h-2.5" />
              </span>
            </button>

            <div className="col-span-8 space-y-0.5">
              <div className="flex items-baseline justify-between gap-2 text-[0.74em]">
                <span className="font-display font-semibold text-alak-purple">
                  Session 0{ws.round}
                </span>
                <span className="text-stone-500">{ws.date}</span>
              </div>
              <h3 className="font-serif font-bold text-[0.88em] text-alak-navy leading-snug">
                {ws.title}
              </h3>
              <p className="text-[0.78em] font-bold text-stone-800">
                {ws.speaker}{' '}
                <span className="font-normal text-stone-500">
                  ({ws.affiliation})
                </span>
              </p>
              <p className="text-[0.76em] text-stone-600 leading-snug">
                {ws.summary}
              </p>
              <div className="flex items-center justify-between pt-0.5 text-[0.71em]">
                <span className="text-stone-400">
                  {ws.keywords.map((k) => `#${k}`).join(' ')}
                </span>
                <a
                  href={ws.detailUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-alak-navy hover:text-alak-purple inline-flex items-center gap-0.5"
                >
                  상세 <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
