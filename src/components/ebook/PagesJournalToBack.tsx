import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  PlusCircle,
  Search,
  X,
  ZoomIn,
} from 'lucide-react';
import { BOARD_20TH } from '../../data/board2026';
import {
  CAS_CERTIFICATION,
  CONTACT_LIST,
  FEATURED_MEMBER_BOOKS,
  ISSUE_META,
  MEMBERSHIP_INFO,
  MEMBER_UPDATES,
  NEW_HOMEPAGE_NOTICE,
  OVERSEAS_EXCHANGES_2026,
  SPONSORSHIP_NOTE,
} from '../../data/issue2026';
import {
  JOURNAL_2026_META,
  JOURNAL_ISSUES_2026,
  type JournalIssue,
} from '../../data/journal2026';
import { NEW_MEMBERS_2026 } from '../../data/newMembers2026';
import {
  INTERNATIONAL_AFFILIATES,
  NATIONAL_AFFILIATES,
  SPONSORS_2026,
} from '../../data/organizations';
import type { LightboxImage } from '../LightboxModal';

function JournalIssueBlock({ issue }: { issue: JournalIssue }) {
  return (
    <div className="space-y-0.5">
      <div className="flex items-baseline justify-between border-b border-alak-navy pb-0.5">
        <h3 className="font-serif font-bold text-[0.92em] text-alak-navy">
          {issue.label}{' '}
          <span className="font-sans font-normal text-[0.82em] text-stone-500">
            ({issue.publishedDate})
          </span>
        </h3>
        <span className="text-[0.72em] text-stone-500">
          {issue.articles.length}편
        </span>
      </div>
      <ol className="divide-y divide-stone-200">
        {issue.articles.map((a, idx) => {
          const inner = (
            <>
              <span className="font-display text-[0.78em] font-semibold text-stone-400 w-5 shrink-0">
                {idx + 1}.
              </span>
              <div className="min-w-0 flex-1">
                <p
                  className={`text-[0.78em] font-bold text-alak-navy leading-[1.3] ${
                    a.url ? 'group-hover:text-alak-purple' : ''
                  }`}
                >
                  {a.title}
                </p>
                <p className="text-[0.7em] text-stone-500 leading-[1.25] mt-0.5">
                  {a.authors} · {a.pages}
                </p>
              </div>
            </>
          );

          return (
            <li key={a.doi ?? `${issue.id}-${idx}`} className="py-1">
              {a.url ? (
                <a
                  href={a.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-baseline gap-1.5"
                >
                  {inner}
                </a>
              ) : (
                <div className="flex items-baseline gap-1.5">{inner}</div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* ================= P.11 JOURNAL INTRO, LINKS, SUMMARY & SEARCH ================= */
export function Page11JournalIntro({
  onJumpToPage,
}: {
  onJumpToPage: (page: number) => void;
}) {
  const [query, setQuery] = useState('');

  const allArticles = useMemo(
    () =>
      JOURNAL_ISSUES_2026.flatMap((issue) =>
        issue.articles.map((a) => ({ ...a, issueLabel: issue.label }))
      ),
    []
  );

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return allArticles.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        (a.englishTitle?.toLowerCase().includes(q) ?? false) ||
        a.authors.toLowerCase().includes(q)
    );
  }, [query, allArticles]);

  const issuePageMap: Record<number, number> = {
    1: 12,
    2: 12,
    3: 13,
    4: 14,
  };

  return (
    <div className="space-y-3.5">
      <div className="pb-2 border-b border-stone-300">
        <p className="text-[0.7em] font-bold tracking-[0.18em] uppercase text-alak-purple">
          05 · ALAK JOURNAL · VOL. 42 (안내 · 검색)
        </p>
        <h2 className="font-serif text-[1.4em] font-bold text-alak-navy mt-0.5">
          학술지 『{JOURNAL_2026_META.titleKo}』 제42권
        </h2>
        <p className="text-[0.74em] text-stone-500 mt-0.5">
          {JOURNAL_2026_META.titleEn} · ISSN {JOURNAL_2026_META.issnPrint} (P) /{' '}
          {JOURNAL_2026_META.issnOnline} (E)
        </p>
      </div>

      {/* Prominent Journal Cover & 4 Official Action Links */}
      <div className="grid grid-cols-12 gap-4 items-center pb-3.5 border-b border-stone-200">
        <div className="col-span-4 flex justify-center">
          <img
            src={JOURNAL_2026_META.coverUrl}
            alt="응용언어학 학술지 표지"
            className="w-full max-w-[144px] border border-stone-300 shadow-md"
          />
        </div>
        <div className="col-span-8 space-y-1.5 text-[0.84em]">
          <a
            href={JOURNAL_2026_META.guidelinesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between border-l-4 border-l-alak-purple bg-[#f6f3fb] hover:bg-alak-purple-soft px-3.5 py-2 transition-colors"
          >
            <div>
              <p className="font-bold text-alak-navy">투고 규정 안내</p>
              <p className="text-[0.76em] text-stone-500">Submission Guidelines</p>
            </div>
            <ExternalLink className="w-3.5 h-3.5 text-alak-purple shrink-0" />
          </a>
          <a
            href={JOURNAL_2026_META.submitUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between border-l-4 border-l-alak-blue bg-[#f0f7fd] hover:bg-alak-sky px-3.5 py-2 transition-colors"
          >
            <div>
              <p className="font-bold text-alak-navy">온라인 논문 투고 (JOSS)</p>
              <p className="text-[0.76em] text-stone-500">Submit an Article</p>
            </div>
            <ExternalLink className="w-3.5 h-3.5 text-alak-blue shrink-0" />
          </a>
          <a
            href={JOURNAL_2026_META.journalHomepageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between border-l-4 border-l-alak-navy bg-[#f4f5f8] hover:bg-stone-200/70 px-3.5 py-2 transition-colors"
          >
            <div>
              <p className="font-bold text-alak-navy">ALAK 학술지 홈페이지</p>
              <p className="text-[0.76em] text-stone-500">journal.alak.or.kr</p>
            </div>
            <ExternalLink className="w-3.5 h-3.5 text-alak-navy shrink-0" />
          </a>
          <a
            href={JOURNAL_2026_META.searchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between border-l-4 border-l-alak-emerald bg-[#effaf5] hover:bg-emerald-100/70 px-3.5 py-2 transition-colors"
          >
            <div>
              <p className="font-bold text-alak-navy">학술지 전체 검색 (KISS)</p>
              <p className="text-[0.76em] text-stone-500">Article Search</p>
            </div>
            <ExternalLink className="w-3.5 h-3.5 text-alak-emerald-dark shrink-0" />
          </a>
        </div>
      </div>

      {/* Vol. 42 Issue Overview Cards (Clickable Page Jump) */}
      <div className="space-y-2">
        <div className="flex items-baseline justify-between">
          <h3 className="font-serif font-bold text-[0.92em] text-alak-navy">
            제42권 (2026) 발행 현황
          </h3>
          <span className="text-[0.72em] text-stone-500">
            연 4회 발간 · 각 호를 클릭하면 수록 목록으로 이동
          </span>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {JOURNAL_ISSUES_2026.map((issue) => {
            const targetP = issuePageMap[issue.issueNumber] ?? 12;
            const countText =
              issue.articles.length > 0 ? `${issue.articles.length}편` : '11편 예정';
            const shortMonth = `${issue.issueNumber * 3}월`;
            return (
              <button
                key={issue.id}
                type="button"
                onClick={() => onJumpToPage(targetP)}
                className="group text-left bg-[#f8f7f3] hover:bg-alak-purple-soft/60 border border-stone-200 hover:border-alak-purple px-2.5 py-2 transition-colors"
              >
                <div className="flex items-baseline justify-between gap-1">
                  <span className="font-serif font-bold text-[0.82em] text-alak-navy group-hover:text-alak-purple">
                    {issue.issueNumber}호
                  </span>
                  <span className="font-display text-[0.7em] text-stone-400">
                    p.{targetP}
                  </span>
                </div>
                <p className="text-[0.72em] font-bold text-alak-purple mt-0.5">
                  {countText}
                </p>
                <p className="text-[0.68em] text-stone-500">2026년 {shortMonth}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Vol. 42 Search */}
      <div className="pt-2 border-t border-stone-200 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-serif font-bold text-[0.9em] text-alak-navy">
            제42권 전체 논문 빠른 검색
          </h3>
          <div className="relative w-52">
            <Search className="w-3.5 h-3.5 text-stone-400 absolute left-0 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="논문 제목·저자·키워드 검색"
              className="w-full pl-5 pr-5 py-1 bg-transparent border-b border-stone-400 text-[0.76em] focus:outline-none focus:border-alak-purple"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-0 top-1/2 -translate-y-1/2 text-stone-400"
                aria-label="검색 지우기"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {query.trim() ? (
          <div className="space-y-1.5">
            <p className="text-[0.76em] font-bold text-alak-purple">
              검색 결과: {searchResults.length}편
            </p>
            {searchResults.length > 0 ? (
              <ol className="divide-y divide-stone-200 border-t border-stone-200">
                {searchResults.slice(0, 6).map((a, idx) => {
                  const body = (
                    <>
                      <p
                        className={`text-[0.76em] font-bold text-alak-navy leading-snug ${
                          a.url ? 'group-hover:text-alak-purple' : ''
                        }`}
                      >
                        <span className="text-[0.88em] text-alak-purple mr-1.5">
                          [{a.issueLabel}]
                        </span>
                        {a.title}
                      </p>
                      <p className="text-[0.69em] text-stone-500">
                        {a.authors} · {a.pages}
                      </p>
                    </>
                  );
                  return (
                    <li key={a.doi ?? `${a.issueLabel}-${idx}`} className="py-1.5">
                      {a.url ? (
                        <a
                          href={a.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group block space-y-0.5"
                        >
                          {body}
                        </a>
                      ) : (
                        <div className="block space-y-0.5">{body}</div>
                      )}
                    </li>
                  );
                })}
              </ol>
            ) : (
              <p className="text-[0.76em] text-stone-500 py-2">
                &ldquo;{query}&rdquo;에 해당하는 제42권 논문이 없습니다.
              </p>
            )}
          </div>
        ) : (
          <p className="text-[0.78em] text-stone-600 leading-[1.65] bg-[#f8f7f3] border border-stone-200 px-3.5 py-2.5">
            매년 3월·6월·9월·12월 연 4회 발간되는 한국응용언어학회 공식 등재학술지입니다.
            다음 쪽(p.12–14)에서 <strong>제42권 1–4호</strong> 수록 논문 전체 목차를 확인하실 수 있으며,
            논문 제목을 클릭하면 KISS 원문 페이지에서 초록 및 전문을 열람하실 수 있습니다.
          </p>
        )}
      </div>
    </div>
  );
}

/* ================= P.12 JOURNAL VOL 42 NO 1 & NO 2 (9 ARTICLES) ================= */
export function Page12JournalNo1And2() {
  const issue1 = JOURNAL_ISSUES_2026[0];
  const issue2 = JOURNAL_ISSUES_2026[1];

  return (
    <div className="space-y-3.5">
      <div className="pb-2 border-b border-stone-300">
        <p className="text-[0.7em] font-bold tracking-[0.18em] uppercase text-alak-purple">
          05 · ALAK JOURNAL · VOL. 42 (1호 · 2호)
        </p>
        <h2 className="font-serif text-[1.4em] font-bold text-alak-navy mt-0.5">
          42권 1호 · 2호 수록 논문
        </h2>
      </div>

      <div className="space-y-3.5">
        <JournalIssueBlock issue={issue1} />
        <JournalIssueBlock issue={issue2} />
      </div>
    </div>
  );
}

/* ================= P.13 JOURNAL VOL 42 NO 3 (8 ARTICLES) ================= */
export function Page13JournalNo3() {
  const issue3 = JOURNAL_ISSUES_2026[2];

  return (
    <div className="space-y-3.5">
      <div className="pb-2 border-b border-stone-300">
        <p className="text-[0.7em] font-bold tracking-[0.18em] uppercase text-alak-purple">
          05 · ALAK JOURNAL · VOL. 42 (3호)
        </p>
        <h2 className="font-serif text-[1.4em] font-bold text-alak-navy mt-0.5">
          42권 3호 수록 논문
        </h2>
      </div>

      <JournalIssueBlock issue={issue3} />
    </div>
  );
}

/* ================= P.14 JOURNAL VOL 42 NO 4 (DEDICATED 11-ARTICLE PAGE) ================= */
export function Page14JournalNo4() {
  const issue4 = JOURNAL_ISSUES_2026[3];

  return (
    <div className="space-y-3.5">
      <div className="pb-2 border-b border-stone-300">
        <p className="text-[0.7em] font-bold tracking-[0.18em] uppercase text-alak-purple">
          05 · ALAK JOURNAL · VOL. 42 (4호)
        </p>
        <h2 className="font-serif text-[1.4em] font-bold text-alak-navy mt-0.5">
          42권 4호 수록 논문
        </h2>
      </div>

      {issue4.articles.length > 0 ? (
        <div className="space-y-2">
          <JournalIssueBlock issue={issue4} />
          {issue4.articles.some((a) => !a.url) && (
            <p className="text-[0.68em] text-stone-400">
              ※ 제42권 4호 KISS 원문 링크는 등재 완료 후 연결될 예정입니다.
            </p>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-baseline justify-between border-b border-alak-navy pb-0.5">
            <h3 className="font-serif font-bold text-[0.92em] text-alak-navy">
              {issue4.label}{' '}
              <span className="font-sans font-normal text-[0.82em] text-stone-500">
                (2026년 12월)
              </span>
            </h3>
            <span className="text-[0.72em] font-semibold text-alak-purple">
              11편 발간 예정
            </span>
          </div>

          <div className="bg-[#f8f7f3] border border-dashed border-stone-300 p-5 space-y-3">
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-alak-purple shrink-0 mt-0.5" />
              <div className="space-y-1.5">
                <p className="font-serif font-bold text-[1em] text-alak-navy">
                  제42권 4호 (총 11편) 수록 논문 업데이트 예정
                </p>
                <p className="text-[0.82em] text-stone-600 leading-[1.72]">
                  2026년 12월 말 발간되는 『응용언어학』 제42권 4호의 최종 논문 제목·저자·원문 링크가
                  확정되는 즉시 이 페이지에 전체 11편의 목차가 수록됩니다.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-stone-200 text-[0.78em]">
              <a
                href={JOURNAL_2026_META.journalHomepageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between bg-white border border-stone-300 hover:border-alak-purple px-3 py-2 font-bold text-alak-navy hover:text-alak-purple transition-colors"
              >
                <span>ALAK 학술지 홈페이지</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
              <a
                href={JOURNAL_2026_META.searchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between bg-white border border-stone-300 hover:border-alak-emerald px-3 py-2 font-bold text-alak-navy hover:text-alak-emerald-dark transition-colors"
              >
                <span>KISS 최신호 확인</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ================= P.13 CAS CERTIFICATION ================= */
export function Page12Cas() {
  return (
    <div className="space-y-3.5">
      <div className="pb-2 border-b border-stone-300 flex items-end justify-between gap-2">
        <div>
          <p className="text-[0.7em] font-bold tracking-[0.18em] uppercase text-alak-blue">
            06 · CAS CERTIFICATION
          </p>
          <h2 className="font-serif text-[1.4em] font-bold text-alak-navy mt-0.5">
            ALAK CAS 인증 안내
          </h2>
        </div>
        <a
          href={CAS_CERTIFICATION.applyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-3 py-1.5 bg-alak-blue hover:bg-alak-blue-dark text-white text-[0.76em] font-bold inline-flex items-center gap-1 shrink-0"
        >
          신청하기 <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      <p className="text-[0.84em] text-stone-700 leading-[1.72]">
        {CAS_CERTIFICATION.description}
      </p>

      <div className="divide-y divide-stone-200 border-y border-stone-300 bg-white/80 px-4">
        {CAS_CERTIFICATION.steps.map((s) => (
          <div key={s.step} className="py-2 flex items-start gap-3">
            <span className="font-display font-semibold text-[0.98em] text-alak-blue shrink-0">
              {s.step}
            </span>
            <div>
              <h3 className="font-serif font-bold text-[0.88em] text-alak-navy">
                {s.title}
              </h3>
              <p className="text-[0.76em] text-stone-600 leading-snug mt-0.5">
                {s.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-1.5 text-[0.81em]">
        <p className="font-bold text-alak-navy">인증업체 주요 특전</p>
        <ul className="space-y-1 text-stone-700">
          {CAS_CERTIFICATION.benefits.map((b) => (
            <li key={b} className="flex items-start gap-2">
              <span className="text-alak-purple font-bold">—</span>
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-2 pt-2 border-t border-stone-300">
        <p className="font-serif font-bold text-[0.88em] text-alak-navy">
          CAS 인증 공식 안내 및 인증 업체 현황
        </p>
        <div className="grid grid-cols-3 gap-2 text-[0.76em]">
          <a
            href={CAS_CERTIFICATION.aboutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white border-l-4 border-l-alak-blue border border-stone-200 hover:border-alak-blue px-2.5 py-2 transition-colors"
          >
            <p className="text-[0.84em] font-bold text-alak-blue">ABOUT CAS</p>
            <p className="font-serif font-bold text-alak-navy group-hover:text-alak-blue mt-0.5 flex items-center justify-between gap-1">
              <span>CAS 인증 안내</span>
              <ExternalLink className="w-3 h-3 shrink-0" />
            </p>
          </a>
          <a
            href={CAS_CERTIFICATION.criteriaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white border-l-4 border-l-alak-purple border border-stone-200 hover:border-alak-purple px-2.5 py-2 transition-colors"
          >
            <p className="text-[0.84em] font-bold text-alak-purple">CRITERIA</p>
            <p className="font-serif font-bold text-alak-navy group-hover:text-alak-purple mt-0.5 flex items-center justify-between gap-1">
              <span>CAS 인증 기준</span>
              <ExternalLink className="w-3 h-3 shrink-0" />
            </p>
          </a>
          <a
            href={CAS_CERTIFICATION.certifiedInstitutesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white border-l-4 border-l-alak-emerald border border-stone-200 hover:border-alak-emerald px-2.5 py-2 transition-colors"
          >
            <p className="text-[0.84em] font-bold text-alak-emerald-dark">CERTIFIED</p>
            <p className="font-serif font-bold text-alak-navy group-hover:text-alak-emerald-dark mt-0.5 flex items-center justify-between gap-1">
              <span>CAS 인증 업체</span>
              <ExternalLink className="w-3 h-3 shrink-0" />
            </p>
          </a>
        </div>
        <div className="flex flex-wrap items-center gap-4 pt-1 text-[0.76em] font-bold">
          <a
            href={CAS_CERTIFICATION.sampleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-alak-navy underline underline-offset-4 inline-flex items-center gap-1"
          >
            인증서 샘플 <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={`mailto:${CAS_CERTIFICATION.contactEmail}`}
            className="text-alak-purple hover:underline"
          >
            문의: {CAS_CERTIFICATION.contactEmail}
          </a>
        </div>
      </div>
    </div>
  );
}

/* ================= P.14 MEMBER NEW BOOKS SPOTLIGHT (2 BOOKS) ================= */
export function Page13MemberBook({
  onOpenLightbox,
}: {
  onOpenLightbox: (img: LightboxImage) => void;
}) {
  return (
    <div className="space-y-3.5">
      <div className="pb-2 border-b border-stone-300">
        <p className="text-[0.7em] font-bold tracking-[0.18em] uppercase text-alak-purple">
          07 · MEMBER NEWS · NEW BOOK SPOTLIGHT
        </p>
        <h2 className="font-serif text-[1.4em] font-bold text-alak-navy mt-0.5">
          회원 소식 · 신간 소개
        </h2>
      </div>

      <div className="divide-y divide-stone-200 space-y-3">
        {FEATURED_MEMBER_BOOKS.map((book, idx) => (
          <article
            key={book.title}
            className={`${idx > 0 ? 'pt-3.5' : ''} space-y-2`}
          >
            <div className="grid grid-cols-12 gap-3.5 items-start">
              {/* Real Book Cover Thumbnail (Clickable Zoom) */}
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    url: book.coverUrl,
                    title: `${book.author} — 『${book.title}』`,
                    caption: `${book.affiliation} · ${book.publisherOrPlatform}`,
                    linkUrl: book.primaryUrl,
                    linkLabel: book.primaryLabel,
                  })
                }
                className="col-span-4 sm:col-span-3 group relative bg-white p-1 border border-stone-300 shadow-sm hover:border-alak-purple transition-colors"
              >
                <img
                  src={book.coverUrl}
                  alt={`${book.title} 표지`}
                  loading="lazy"
                  className="w-full aspect-[3/4.2] object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
                <span className="absolute bottom-1.5 right-1.5 p-1 bg-white/95 border border-stone-200 text-alak-purple">
                  <ZoomIn className="w-3 h-3" />
                </span>
              </button>

              {/* Book Info & Summary */}
              <div className="col-span-8 sm:col-span-9 space-y-1.5">
                <p className="text-[0.76em] font-bold text-alak-purple">
                  {book.author}{' '}
                  <span className="font-normal text-stone-500">
                    ({book.affiliation})
                  </span>
                </p>
                <h3 className="font-serif text-[1.02em] font-bold text-alak-navy leading-snug">
                  『{book.title}』
                </h3>
                <p className="text-[0.72em] text-stone-500">
                  {book.publisherOrPlatform}
                </p>
                <div className="space-y-1.5 text-[0.79em] text-stone-700 leading-[1.68] pt-0.5">
                  {book.summaryParagraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <span className="text-[0.7em] text-stone-400">
                    {book.keywords.slice(0, 4).map((kw) => `#${kw}`).join('  ')}
                  </span>
                  <a
                    href={book.primaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1 bg-alak-navy hover:bg-alak-purple text-white text-[0.74em] font-bold transition-colors shrink-0"
                  >
                    <span>{book.primaryLabel}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

/* ================= P.14 MEMBER NEWS & GROUP PORTRAIT ================= */
export function Page14MemberNews({
  onOpenLightbox,
}: {
  onOpenLightbox: (img: LightboxImage) => void;
}) {
  return (
    <div className="space-y-2.5">
      <div className="pb-2 border-b border-stone-300">
        <p className="text-[0.7em] font-bold tracking-[0.18em] uppercase text-alak-emerald-dark">
          06 · ALAK PEOPLE &amp; GALLERY
        </p>
        <h2 className="font-serif text-[1.4em] font-bold text-alak-navy mt-0.5">
          회원 동정 · 학회 현장
        </h2>
      </div>

      <figure className="space-y-1">
        <button
          type="button"
          onClick={() =>
            onOpenLightbox({
              url: ISSUE_META.groupBannerUrl,
              title: '2026 ALAK International Conference 전체 기념사진',
              caption: '2026.09.12 · 서울교육대학교 사향융합체육관 그랜드홀',
              linkUrl:
                'https://alak.or.kr/bbs/gallery/7c9fe22c-d76e-4849-88fb-d327d52747f8',
              linkLabel: '공식 갤러리 보기',
            })
          }
          className="group relative block w-full overflow-hidden border border-stone-300 bg-alak-navy"
        >
          <img
            src={ISSUE_META.groupBannerUrl}
            alt="2026 ALAK 국제학술대회 전체 기념사진"
            loading="lazy"
            className="w-full h-[142px] object-cover group-hover:scale-[1.02] transition-transform duration-500"
          />
          <span className="absolute bottom-1.5 right-1.5 px-2 py-0.5 bg-white/95 text-alak-navy text-[10px] font-bold inline-flex items-center gap-1">
            <ZoomIn className="w-3 h-3 text-alak-purple" />
            확대
          </span>
        </button>
        <figcaption className="text-[0.72em] text-stone-500">
          <strong className="text-alak-navy">2026 ALAK 국제학술대회</strong> 전체 기념사진 (2026.09.12 · 서울교대)
        </figcaption>
      </figure>

      <div className="divide-y divide-stone-200 border-t border-stone-200">
        {MEMBER_UPDATES.map((item) => (
          <article key={item.id} className="py-2 grid grid-cols-12 gap-3 items-center">
            {item.imageUrl ? (
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    url: item.imageUrl!,
                    title: item.name,
                    caption: item.headline,
                    linkUrl: item.linkUrl,
                    linkLabel: item.linkLabel ?? '갤러리 보기',
                  })
                }
                className="col-span-4 h-[88px] overflow-hidden border border-stone-300 bg-stone-100 group relative"
              >
                <img
                  src={item.imageUrl}
                  alt={item.headline}
                  loading="lazy"
                  className={`w-full h-full object-cover ${
                    item.imagePosition === 'top' ? 'object-top' : 'object-center'
                  } group-hover:scale-[1.03] transition-transform duration-300`}
                />
              </button>
            ) : (
              <div className="col-span-4 h-[88px] border border-dashed border-stone-300 bg-[#f8f7f3] flex flex-col items-center justify-center text-center p-1.5">
                <PlusCircle className="w-4 h-4 text-alak-purple/50 mb-0.5" />
                <span className="text-[10px] font-bold text-alak-purple">
                  {item.category}
                </span>
              </div>
            )}

            <div className="col-span-8 space-y-0.5">
              <p className="text-[0.7em] font-bold text-alak-purple">
                {item.category} · {item.date}
              </p>
              <h3 className="font-serif font-bold text-[0.84em] text-alak-navy leading-snug">
                {item.headline}
              </h3>
              <p className="text-[0.74em] text-stone-600 leading-snug line-clamp-2">
                {item.description}
              </p>
              {item.linkUrl && (
                <a
                  href={item.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[0.72em] font-bold text-alak-navy hover:text-alak-purple underline underline-offset-4"
                >
                  {item.linkLabel ?? '갤러리 보기'} <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

/* ================= P.15 NEW MEMBERS PART 1 (1–68 + FULL SEARCH) ================= */
export function Page15NewMembersPart1() {
  const [query, setQuery] = useState('');

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q) {
      return NEW_MEMBERS_2026.filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.affiliation.toLowerCase().includes(q)
      );
    }
    return NEW_MEMBERS_2026.slice(0, 68);
  }, [query]);

  return (
    <div className="space-y-3">
      <div className="pb-2.5 border-b border-stone-300 flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-[0.7em] font-bold tracking-[0.18em] uppercase text-alak-purple">
            07 · NEW MEMBERS (1 / 2)
          </p>
          <h2 className="font-serif text-[1.4em] font-bold text-alak-navy mt-0.5">
            2026 신입회원 소개 (1)
          </h2>
        </div>

        <div className="relative w-44">
          <Search className="w-3.5 h-3.5 text-stone-400 absolute left-0 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`${NEW_MEMBERS_2026.length}명 이름·소속 검색`}
            className="w-full pl-5 pr-5 py-1 bg-transparent border-b border-stone-400 text-[0.78em] focus:outline-none focus:border-alak-purple"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-0 top-1/2 -translate-y-1/2 text-stone-400"
              aria-label="검색 지우기"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      <p className="text-[0.76em] text-stone-500">
        {query.trim()
          ? `전체 ${NEW_MEMBERS_2026.length}명 중 검색 결과: ${list.length}명`
          : `총 ${NEW_MEMBERS_2026.length}명 중 1–68번 (가나다순 · 다음 쪽에 69–${NEW_MEMBERS_2026.length}번 계속)`}
      </p>

      <ul className="grid grid-cols-2 sm:grid-cols-4 gap-x-2.5 gap-y-1.5 border-y border-stone-200 py-2.5 items-baseline">
        {list.map((m) => {
          const isExtraWide = m.name.length > 18;
          const totalLen = m.name.length + m.affiliation.length;
          const isCompact = !isExtraWide && totalLen >= 11;
          return (
            <li
              key={m.id}
              className={`leading-tight whitespace-nowrap ${
                isExtraWide
                  ? 'col-span-2 text-[0.68em] tracking-tight'
                  : isCompact
                    ? 'text-[0.62em] tracking-tighter'
                    : 'text-[0.74em]'
              }`}
              title={`${m.name}(${m.affiliation})`}
            >
              <span className="font-bold text-alak-navy">{m.name}</span>
              <span className="text-[0.88em] text-stone-500">
                ({m.affiliation})
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ================= P.16 NEW MEMBERS PART 2 (69–133) + MEMBERSHIP ================= */
export function Page16NewMembersPart2({
  onNotify,
}: {
  onNotify: (msg: string) => void;
}) {
  const [copied, setCopied] = useState(false);
  const list = NEW_MEMBERS_2026.slice(68);

  const handleCopy = async () => {
    const text = `${MEMBERSHIP_INFO.bankName} ${MEMBERSHIP_INFO.accountNumber} (${MEMBERSHIP_INFO.accountHolder})`;
    try {
      await navigator.clipboard.writeText(MEMBERSHIP_INFO.accountNumber);
      setCopied(true);
      onNotify(`계좌번호(${text})가 복사되었습니다.`);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      onNotify(`계좌번호: ${text}`);
    }
  };

  return (
    <div className="space-y-3.5">
      <div className="pb-2.5 border-b border-stone-300">
        <p className="text-[0.7em] font-bold tracking-[0.18em] uppercase text-alak-purple">
          07 · NEW MEMBERS (2 / 2) &amp; MEMBERSHIP
        </p>
        <h2 className="font-serif text-[1.4em] font-bold text-alak-navy mt-0.5">
          2026 신입회원 소개 (2)
        </h2>
      </div>

      <ul className="grid grid-cols-2 sm:grid-cols-4 gap-x-2.5 gap-y-1.5 border-b border-stone-200 pb-2.5 items-baseline">
        {list.map((m) => {
          const isExtraWide = m.name.length > 18;
          const totalLen = m.name.length + m.affiliation.length;
          const isCompact = !isExtraWide && totalLen >= 11;
          return (
            <li
              key={m.id}
              className={`leading-tight whitespace-nowrap ${
                isExtraWide
                  ? 'col-span-2 text-[0.68em] tracking-tight'
                  : isCompact
                    ? 'text-[0.62em] tracking-tighter'
                    : 'text-[0.74em]'
              }`}
              title={`${m.name}(${m.affiliation})`}
            >
              <span className="font-bold text-alak-navy">{m.name}</span>
              <span className="text-[0.88em] text-stone-500">
                ({m.affiliation})
              </span>
            </li>
          );
        })}
      </ul>

      {/* Compact Membership & Dues Callout */}
      <div className="bg-[#f6f4ee] border-t-2 border-t-alak-navy border border-stone-200 p-3 space-y-2">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-serif font-bold text-[0.94em] text-alak-navy">
            회원가입 및 연회비 납부 안내
          </h3>
          <span className="text-[0.74em] text-stone-600">
            {MEMBERSHIP_INFO.annualFees.map((f, idx) => (
              <span key={f.label}>
                {idx > 0 && ' · '}
                {f.shortLabel} <strong>{f.shortFee}</strong>
              </span>
            ))}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2 bg-white border border-stone-200 px-3 py-2">
          <div className="text-[0.8em]">
            <span className="font-extrabold text-alak-navy">
              {MEMBERSHIP_INFO.bankName} {MEMBERSHIP_INFO.accountNumber}
            </span>
            <span className="text-stone-500 ml-2">
              ({MEMBERSHIP_INFO.accountHolder})
            </span>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 px-2.5 py-1 border border-stone-300 text-[0.75em] font-bold text-alak-navy hover:border-alak-purple hover:text-alak-purple shrink-0"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-alak-emerald" />
                복사됨
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                복사
              </>
            )}
          </button>
        </div>

        <div className="flex flex-wrap gap-4 text-[0.78em] font-bold">
          <a
            href={MEMBERSHIP_INFO.joinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-alak-navy hover:text-alak-purple underline underline-offset-4 inline-flex items-center gap-1"
          >
            회원가입 바로가기 <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={`mailto:${MEMBERSHIP_INFO.email}`}
            className="text-alak-purple hover:underline inline-flex items-center gap-1"
          >
            <Mail className="w-3 h-3" />
            {MEMBERSHIP_INFO.email}
          </a>
        </div>
      </div>
    </div>
  );
}

/* ================= P.17 20TH EXECUTIVE BOARD ================= */
export function Page17Board() {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return BOARD_20TH;
    return BOARD_20TH.map((g) => ({
      ...g,
      members: g.members.filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.affiliation.toLowerCase().includes(q) ||
          g.role.toLowerCase().includes(q)
      ),
    })).filter((g) => g.members.length > 0);
  }, [query]);

  return (
    <div className="space-y-2">
      <div className="pb-2 border-b border-stone-300 flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-[0.7em] font-bold tracking-[0.18em] uppercase text-alak-purple">
            08 · 20TH EXECUTIVE BOARD
          </p>
          <h2 className="font-serif text-[1.4em] font-bold text-alak-navy mt-0.5">
            제20대 임원진 명단
          </h2>
        </div>

        <div className="relative w-36">
          <Search className="w-3.5 h-3.5 text-stone-400 absolute left-0 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="임원 검색"
            className="w-full pl-5 pr-5 py-0.5 bg-transparent border-b border-stone-400 text-[0.76em] focus:outline-none focus:border-alak-purple"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-0 top-1/2 -translate-y-1/2 text-stone-400"
              aria-label="검색 지우기"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      <div className="border-y-2 border-alak-navy divide-y divide-stone-200">
        {filtered.map((group) => (
          <div
            key={group.id}
            className="py-1 grid grid-cols-12 gap-1.5 items-baseline"
          >
            <h3 className="col-span-3 font-serif font-bold text-[0.73em] text-alak-navy">
              {group.role}
            </h3>
            <div className="col-span-9 text-[0.72em] leading-[1.42] text-stone-700">
              {group.members.map((m, idx) => (
                <span key={`${m.name}-${idx}`}>
                  {m.subRole && (
                    <span className="font-bold text-alak-purple text-[0.9em] mr-0.5">
                      [{m.subRole}]
                    </span>
                  )}
                  <strong className="text-alak-navy">{m.name}</strong>
                  <span className="text-stone-500 text-[0.92em]">
                    ({m.affiliation})
                  </span>
                  {idx < group.members.length - 1 && (
                    <span className="mx-1 text-stone-300">·</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ================= P.18 OVERSEAS SISTER-SOCIETY EXCHANGES ================= */
export function Page18OverseasExchanges({
  onOpenLightbox,
}: {
  onOpenLightbox: (img: LightboxImage) => void;
}) {
  const completedExchanges = OVERSEAS_EXCHANGES_2026.filter((ex) => !ex.isUpcoming);
  const upcomingExchanges = OVERSEAS_EXCHANGES_2026.filter((ex) => ex.isUpcoming);

  return (
    <div className="space-y-2.5">
      <div className="pb-2 border-b border-stone-300">
        <p className="text-[0.7em] font-bold tracking-[0.18em] uppercase text-alak-blue">
          09 · INTERNATIONAL ACADEMIC EXCHANGE
        </p>
        <h2 className="font-serif text-[1.4em] font-bold text-alak-navy mt-0.5">
          해외 자매학회 학술대회 초청 교류
        </h2>
      </div>

      {/* 01–03 Completed 2026 Exchanges — Uniform 50/50 Editorial Grid (Text Left, Full-Width Photos Right) */}
      <div className="divide-y divide-stone-200 border-b border-stone-200">
        {completedExchanges.map((ex, idx) => {
          const isSinglePhoto = ex.photos && ex.photos.length === 1;
          return (
            <article
              key={ex.id}
              className="py-2.5 first:pt-1 grid grid-cols-12 gap-3 items-center"
            >
              {/* Left 6 cols: Event Details */}
              <div className="col-span-6 space-y-1">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-display font-semibold text-[0.8em] text-alak-purple shrink-0">
                    0{idx + 1}
                  </span>
                  <h3 className="font-serif font-bold text-[0.86em] text-alak-navy leading-snug">
                    {ex.eventTitle}
                  </h3>
                </div>
                <p className="text-[0.76em] text-stone-700 leading-snug">
                  <strong className="text-alak-navy">{ex.delegate}</strong>
                  <span className="block text-[0.92em] text-stone-500 mt-0.5">
                    {ex.date}
                  </span>
                </p>
                <p className="text-[0.71em] text-stone-500 leading-snug">
                  {ex.venue} · {ex.organization}
                  {ex.url && (
                    <a
                      href={ex.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-1.5 font-bold text-alak-blue hover:underline inline-flex items-center gap-0.5"
                    >
                      웹사이트 <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  )}
                </p>
                {ex.theme && (
                  <p className="text-[0.68em] text-stone-500 italic leading-snug line-clamp-2">
                    Theme: {ex.theme}
                  </p>
                )}
              </div>

              {/* Right 6 cols: Uniform-Width Photo Frame (2x 4:3 OR 1x Wide Banner) */}
              {ex.photos && ex.photos.length > 0 && (
                <div
                  className={
                    isSinglePhoto
                      ? 'col-span-6'
                      : 'col-span-6 grid grid-cols-2 gap-1.5'
                  }
                >
                  {ex.photos.map((photoUrl, pIdx) => (
                    <button
                      key={pIdx}
                      type="button"
                      onClick={() =>
                        onOpenLightbox({
                          url: photoUrl,
                          title: `${ex.eventTitle} — ${ex.delegate}`,
                          caption: `${ex.date} · ${ex.venue}`,
                          linkUrl: ex.url,
                          linkLabel: ex.organization,
                        })
                      }
                      className={`group relative overflow-hidden border border-stone-300 bg-stone-200 w-full ${
                        isSinglePhoto ? 'h-[116px]' : 'h-[98px]'
                      }`}
                    >
                      <img
                        src={photoUrl}
                        alt={ex.photoAlts?.[pIdx] ?? `${ex.eventTitle} 현장 사진`}
                        loading="lazy"
                        className={`w-full h-full object-cover ${
                          isSinglePhoto
                            ? 'object-[55%_44%]'
                            : 'object-center'
                        } group-hover:scale-105 transition-transform duration-300`}
                      />
                      <span className="absolute bottom-1 right-1 p-0.5 bg-white/90 border border-stone-200 text-alak-purple opacity-80 group-hover:opacity-100">
                        <ZoomIn className="w-2.5 h-2.5" />
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* 04 Upcoming 2027 Exchange — Full-Width Highlight Banner (Zero Clipping) */}
      {upcomingExchanges.map((ex, idx) => (
        <article
          key={ex.id}
          className="bg-alak-purple-soft/55 border-l-4 border-l-alak-purple border border-stone-200/90 px-3.5 py-2.5 space-y-1"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-baseline gap-1.5">
              <span className="font-display font-semibold text-[0.82em] text-alak-purple">
                0{completedExchanges.length + idx + 1}
              </span>
              <h3 className="font-serif font-bold text-[0.88em] text-alak-navy">
                {ex.eventTitle}
              </h3>
            </div>
            <span className="px-2 py-0.5 bg-alak-purple text-white text-[0.66em] font-bold tracking-wider">
              2027 예정
            </span>
          </div>
          <div className="flex flex-wrap items-baseline justify-between gap-2 text-[0.76em]">
            <p className="text-stone-700">
              <strong className="text-alak-navy">{ex.delegate}</strong>
              <span className="mx-1.5 text-stone-300">|</span>
              <span>{ex.date}</span>
              <span className="mx-1.5 text-stone-300">|</span>
              <span className="text-stone-600">{ex.venue}</span>
            </p>
            <div className="flex items-center gap-2.5 text-[0.94em]">
              {ex.url && (
                <a
                  href={ex.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-alak-blue hover:underline inline-flex items-center gap-0.5"
                >
                  학회 웹사이트 <ExternalLink className="w-2.5 h-2.5" />
                </a>
              )}
              {ex.secondaryUrl && (
                <a
                  href={ex.secondaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-alak-purple hover:underline inline-flex items-center gap-0.5"
                >
                  학술대회 안내 <ExternalLink className="w-2.5 h-2.5" />
                </a>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

/* ================= P.19 AFFILIATED ORGANIZATIONS (13 NATIONAL + 6 INTERNATIONAL) ================= */
export function Page19Affiliates() {
  return (
    <div className="space-y-4">
      <div className="pb-2.5 border-b border-stone-300">
        <p className="text-[0.7em] font-bold tracking-[0.18em] uppercase text-alak-blue">
          09 · AFFILIATED ORGANIZATIONS
        </p>
        <h2 className="font-serif text-[1.4em] font-bold text-alak-navy mt-0.5">
          국내 · 해외 자매학회
        </h2>
      </div>

      {/* National 13 */}
      <div className="space-y-2">
        <p className="text-[0.76em] font-bold text-alak-navy border-b border-stone-200 pb-1">
          국내 자매학회 · Affiliated National Organizations ({NATIONAL_AFFILIATES.length})
        </p>
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
          {NATIONAL_AFFILIATES.map((org) => (
            <a
              key={org.name}
              href={org.url}
              target="_blank"
              rel="noopener noreferrer"
              title={org.name}
              className="bg-white border border-stone-200 hover:border-alak-purple/50 p-2 flex flex-col items-center justify-center gap-1 transition-colors"
            >
              <img
                src={org.logoUrl}
                alt={org.name}
                loading="lazy"
                className="h-9 w-auto max-w-full object-contain"
              />
              <span className="text-[10px] text-stone-600 truncate w-full text-center font-medium">
                {org.code ?? org.name}
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* International 6 */}
      <div className="space-y-2">
        <p className="text-[0.76em] font-bold text-alak-navy border-b border-stone-200 pb-1">
          해외 자매학회 · Affiliated International Organizations ({INTERNATIONAL_AFFILIATES.length})
        </p>
        <div className="grid grid-cols-3 gap-2.5">
          {INTERNATIONAL_AFFILIATES.map((org) => (
            <a
              key={org.name}
              href={org.url}
              target="_blank"
              rel="noopener noreferrer"
              title={org.name}
              className="bg-white border border-stone-200 hover:border-alak-purple/50 p-2.5 flex flex-col items-center justify-center gap-1 transition-colors"
            >
              <img
                src={org.logoUrl}
                alt={org.name}
                loading="lazy"
                className="h-10 w-auto max-w-full object-contain"
              />
              <span className="text-[10.5px] text-stone-600 truncate w-full text-center font-medium">
                {org.name}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ================= P.20 SPONSORS & ACADEMIC PARTNERS (20 LOGOS) ================= */
export function Page20Sponsors() {
  return (
    <div className="space-y-3.5">
      <div className="pb-2.5 border-b border-stone-300 flex items-baseline justify-between gap-2">
        <div>
          <p className="text-[0.7em] font-bold tracking-[0.18em] uppercase text-alak-purple">
            09 · SPONSORS &amp; PARTNERS
          </p>
          <h2 className="font-serif text-[1.4em] font-bold text-alak-navy mt-0.5">
            후원 및 협력기관
          </h2>
        </div>
        <a
          href="https://alak.or.kr/about/affiliations_sponsors"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[0.75em] font-bold text-alak-purple hover:underline inline-flex items-center gap-1 shrink-0"
        >
          공식 안내 <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
        {SPONSORS_2026.map((org) => (
          <a
            key={org.name}
            href={org.url}
            target="_blank"
            rel="noopener noreferrer"
            title={org.name}
            className="bg-white border border-stone-200 hover:border-alak-purple/50 p-2 flex flex-col items-center justify-center gap-1 transition-colors"
          >
            <img
              src={org.logoUrl}
              alt={org.name}
              loading="lazy"
              className="h-8 w-auto max-w-full object-contain"
            />
            <span className="text-[9.5px] leading-tight text-stone-600 w-full text-center font-medium break-keep">
              {org.name}
            </span>
          </a>
        ))}
      </div>

      <div className="bg-[#f4f3ee] border-l-4 border-l-alak-purple p-3 text-[0.78em] text-stone-700 leading-relaxed">
        <strong className="text-alak-navy">후원 안내:</strong> {SPONSORSHIP_NOTE}
        (문의:{' '}
        <a
          href="mailto:alaksecretary@gmail.com"
          className="font-bold text-alak-purple underline underline-offset-2"
        >
          alaksecretary@gmail.com
        </a>
        ).
      </div>
    </div>
  );
}

/* ================= P.21 NEW HOMEPAGE LAUNCHED IN 2026 ================= */
export function Page21NewHomepage({
  onOpenLightbox,
}: {
  onOpenLightbox: (img: LightboxImage) => void;
}) {
  return (
    <div className="space-y-3">
      <div className="pb-1.5 border-b border-stone-300">
        <p className="text-[0.68em] font-bold tracking-[0.18em] uppercase text-alak-emerald-dark">
          10 · {NEW_HOMEPAGE_NOTICE.eyebrow}
        </p>
        <h2 className="font-serif text-[1.32em] font-bold text-alak-navy mt-0.5 leading-snug">
          {NEW_HOMEPAGE_NOTICE.title}
        </h2>
      </div>

      <p className="text-[0.82em] text-stone-700 leading-[1.68]">
        {NEW_HOMEPAGE_NOTICE.description}
      </p>

      {/* Twin Browser-Window Showcase: Main Homepage + Online Submission System (JOSS) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <figure className="space-y-1">
          <button
            type="button"
            onClick={() =>
              onOpenLightbox({
                url: './images/alak-new-homepage.jpg',
                title: 'ALAK 신규 공식 홈페이지 (2026년 1월 오픈)',
                caption: 'https://alak.or.kr · 학술행사·학술지·CAS 인증 통합 플랫폼',
                linkUrl: 'https://alak.or.kr',
                linkLabel: '홈페이지 방문하기',
              })
            }
            className="group block w-full bg-white border border-stone-300 shadow-sm overflow-hidden text-left focus:outline-none focus:ring-2 focus:ring-alak-purple"
          >
            <div className="px-2.5 py-1 bg-stone-100 border-b border-stone-200 flex items-center justify-between gap-1.5">
              <span className="text-[9.5px] font-mono text-stone-500 truncate">
                alak.or.kr
              </span>
              <span className="inline-flex items-center gap-0.5 text-[9.5px] font-bold text-alak-purple shrink-0">
                <ZoomIn className="w-2.5 h-2.5" />
                확대
              </span>
            </div>
            <div className="bg-white p-1 aspect-[16/11] flex items-center justify-center overflow-hidden">
              <img
                src="./images/alak-new-homepage.jpg"
                alt="2026 ALAK 신규 메인 홈페이지 화면"
                className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
          </button>
          <figcaption className="text-[0.72em] font-semibold text-alak-navy text-center">
            ① 신규 메인 홈페이지
          </figcaption>
        </figure>

        <figure className="space-y-1">
          <button
            type="button"
            onClick={() =>
              onOpenLightbox({
                url: './images/alak-new-joss.jpg',
                title: 'ALAK 온라인 논문투고시스템 (JOSS)',
                caption: 'https://alak.joss.co.kr · 학술지 『응용언어학』 온라인 투고·심사',
                linkUrl: 'https://alak.joss.co.kr',
                linkLabel: '투고시스템 방문하기',
              })
            }
            className="group block w-full bg-white border border-stone-300 shadow-sm overflow-hidden text-left focus:outline-none focus:ring-2 focus:ring-alak-purple"
          >
            <div className="px-2.5 py-1 bg-stone-100 border-b border-stone-200 flex items-center justify-between gap-1.5">
              <span className="text-[9.5px] font-mono text-stone-500 truncate">
                alak.joss.co.kr
              </span>
              <span className="inline-flex items-center gap-0.5 text-[9.5px] font-bold text-alak-purple shrink-0">
                <ZoomIn className="w-2.5 h-2.5" />
                확대
              </span>
            </div>
            <div className="bg-white p-1 aspect-[16/11] flex items-center justify-center overflow-hidden">
              <img
                src="./images/alak-new-joss.jpg"
                alt="2026 ALAK 온라인 논문투고시스템 JOSS 화면"
                className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
          </button>
          <figcaption className="text-[0.72em] font-semibold text-alak-navy text-center">
            ② 온라인 논문투고시스템 (JOSS)
          </figcaption>
        </figure>
      </div>

      {/* 4 Official Platform Links (2x2 Grid including ALAK Journal Homepage) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 border-t border-stone-300">
        {NEW_HOMEPAGE_NOTICE.links.map((item) => (
          <a
            key={item.label}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-[#f8f7f3] hover:bg-alak-purple-soft/55 border border-stone-200 hover:border-alak-purple/50 px-3 py-2 flex items-center justify-between gap-2 text-[0.78em] transition-colors"
          >
            <div className="min-w-0">
              <p className="font-bold text-alak-navy group-hover:text-alak-purple truncate">
                {item.label}
              </p>
              <p className="text-[0.82em] text-stone-500 truncate">
                {item.url.startsWith('https://journal.kstudy.com')
                  ? 'journal.kstudy.com (KISS)'
                  : item.url}
              </p>
            </div>
            <ExternalLink className="w-3.5 h-3.5 text-alak-purple shrink-0" />
          </a>
        ))}
      </div>
    </div>
  );
}

/* ================= P.24 BACK COVER (ZERO-SCROLL FLEX-FITTED) ================= */
export function Page22BackCover({
  onGoFrontCover,
}: {
  onGoFrontCover: () => void;
}) {
  return (
    <div className="h-full w-full flex flex-col justify-between bg-[#fdfcf9] border-r-[10px] border-r-alak-navy px-7 sm:px-9 py-6 overflow-hidden">
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-stone-300 pb-3">
          <img
            src={ISSUE_META.logoUrl}
            alt="한국응용언어학회 ALAK"
            className="h-7 w-auto object-contain"
          />
          <span className="text-xs font-bold tracking-[0.16em] uppercase text-stone-400">
            BACK COVER · P.24
          </span>
        </div>

        <div className="space-y-1.5">
          <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-alak-purple">
            COLOPHON &amp; CONTACT US
          </p>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-alak-navy">
            한국응용언어학회 2026 소식지
          </h2>
          <p className="text-xs sm:text-sm text-stone-600">
            발행일 {ISSUE_META.issueDate} · 발행기관 {ISSUE_META.publisher}
          </p>
          <p className="flex items-start gap-1.5 text-xs sm:text-sm text-stone-500">
            <MapPin className="w-4 h-4 text-alak-navy shrink-0 mt-0.5" />
            <span>{ISSUE_META.address}</span>
          </p>
        </div>

        <dl className="divide-y divide-stone-200 border-y border-stone-300 text-xs sm:text-sm">
          {CONTACT_LIST.map((contact) => (
            <div
              key={contact.email}
              className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
            >
              <dt className="text-stone-500 font-medium">{contact.role}</dt>
              <dd>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-1.5 font-bold text-alak-navy hover:text-alak-purple"
                >
                  <Mail className="w-3.5 h-3.5" />
                  {contact.email}
                </a>
              </dd>
            </div>
          ))}
        </dl>

        {/* 3 Official Homepages + 2025 Newsletter Link */}
        <div className="space-y-2 pt-1">
          <div className="grid grid-cols-1 gap-1.5 text-xs sm:text-[13px]">
            <a
              href={ISSUE_META.officialSite}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 bg-alak-navy hover:bg-alak-purple text-white font-bold flex items-center justify-between gap-2 transition-colors"
            >
              <span>ALAK 공식 홈페이지</span>
              <span className="inline-flex items-center gap-1 font-normal text-white/85 text-[11px]">
                {ISSUE_META.officialSite}
                <ExternalLink className="w-3 h-3" />
              </span>
            </a>
            <a
              href={ISSUE_META.submissionSite}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 border border-alak-navy/30 bg-white hover:border-alak-purple text-alak-navy hover:text-alak-purple font-bold flex items-center justify-between gap-2 transition-colors"
            >
              <span>학술지(응용언어학) 온라인논문투고시스템</span>
              <span className="inline-flex items-center gap-1 font-normal text-stone-500 text-[11px]">
                {ISSUE_META.submissionSite}
                <ExternalLink className="w-3 h-3" />
              </span>
            </a>
            <a
              href={ISSUE_META.journalSite}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 border border-alak-navy/30 bg-white hover:border-alak-purple text-alak-navy hover:text-alak-purple font-bold flex items-center justify-between gap-2 transition-colors"
            >
              <span>학술지(응용언어학) 홈페이지</span>
              <span className="inline-flex items-center gap-1 font-normal text-stone-500 text-[11px]">
                {ISSUE_META.journalSite}
                <ExternalLink className="w-3 h-3" />
              </span>
            </a>
          </div>
          <div className="pt-0.5">
            <a
              href={ISSUE_META.newsletterBoardUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-bold text-alak-purple hover:underline underline-offset-4"
            >
              <span>2025년 뉴스레터 보기</span>
              <span className="font-normal text-stone-500 text-[11px]">
                ({ISSUE_META.newsletterBoardUrl})
              </span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-stone-300 flex items-center justify-between gap-3">
        <p className="text-xs text-stone-400">
          © 2026 ALAK. All rights reserved.
        </p>
        <button
          type="button"
          onClick={onGoFrontCover}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-alak-navy hover:text-alak-purple"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>앞표지로 돌아가기</span>
        </button>
      </div>
    </div>
  );
}
