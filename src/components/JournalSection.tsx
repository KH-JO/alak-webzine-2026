import { useMemo, useState } from 'react';
import { Clock, ExternalLink, Search, X } from 'lucide-react';
import { JOURNAL_2026_META, JOURNAL_ISSUES_2026 } from '../data/journal2026';
import { ChapterHeader } from './ChapterHeader';

export function JournalSection() {
  const [selectedIssue, setSelectedIssue] = useState<string>('all');
  const [query, setQuery] = useState('');

  const allPublishedCount = useMemo(
    () =>
      JOURNAL_ISSUES_2026.reduce((sum, issue) => sum + issue.articles.length, 0),
    []
  );

  const filteredIssues = useMemo(() => {
    const q = query.trim().toLowerCase();
    return JOURNAL_ISSUES_2026.filter(
      (issue) => selectedIssue === 'all' || issue.id === selectedIssue
    ).map((issue) => ({
      ...issue,
      articles: q
        ? issue.articles.filter(
            (a) =>
              a.title.toLowerCase().includes(q) ||
              (a.englishTitle?.toLowerCase().includes(q) ?? false) ||
              a.authors.toLowerCase().includes(q) ||
              (a.doi?.toLowerCase().includes(q) ?? false)
          )
        : issue.articles,
    }));
  }, [selectedIssue, query]);

  const matchedCount = useMemo(
    () => filteredIssues.reduce((sum, issue) => sum + issue.articles.length, 0),
    [filteredIssues]
  );

  return (
    <section id="journal" className="py-12 sm:py-16 bg-white">
      <div className="folio-container space-y-10">
        <ChapterHeader
          chapter="05"
          eyebrow="ALAK JOURNAL · VOL. 42 (2026)"
          title={`학술지 『${JOURNAL_2026_META.titleKo}』 제42권`}
          subtitle={`${JOURNAL_2026_META.titleEn} · ISSN ${JOURNAL_2026_META.issnPrint} (P) / ${JOURNAL_2026_META.issnOnline} (E)`}
        />

        {/* Editorial Masthead Block for Journal */}
        <div className="grid md:grid-cols-12 gap-8 items-center pb-8 border-b border-stone-200">
          <div className="md:col-span-3 flex justify-center md:justify-start">
            <img
              src={JOURNAL_2026_META.coverUrl}
              alt="응용언어학 학술지 표지"
              className="w-40 sm:w-44 border border-stone-300 shadow-md"
            />
          </div>

          <div className="md:col-span-5 space-y-2.5">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-alak-purple">
              QUARTERLY ACADEMIC JOURNAL
            </p>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-alak-navy">
              『응용언어학』 제42권 수록 논문 색인
            </h3>
            <p className="text-base text-stone-700 leading-[1.85]">
              매년 3월·6월·9월·12월 연 4회 발간되는 한국응용언어학회 공식
              등재학술지입니다. 각 논문 제목을 클릭하면 KISS 원문 페이지에서
              초록 및 전문을 열람하실 수 있습니다.
            </p>
          </div>

          {/* ALAK 3-Color Left-Accented Links */}
          <div className="md:col-span-4 space-y-2.5">
            <a
              href={JOURNAL_2026_META.guidelinesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between border-l-4 border-l-alak-purple bg-[#f8f7f3] hover:bg-alak-purple-soft/70 px-4 py-3.5 transition-colors"
            >
              <div>
                <p className="font-semibold text-[15px] text-alak-navy">
                  투고 규정 (Submission Guidelines)
                </p>
                <p className="text-xs text-stone-500 mt-0.5">논문 작성 및 심사 지침</p>
              </div>
              <ExternalLink className="w-4 h-4 text-alak-purple shrink-0" />
            </a>

            <a
              href={JOURNAL_2026_META.submitUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between border-l-4 border-l-alak-blue bg-[#f8f7f3] hover:bg-alak-sky/60 px-4 py-3.5 transition-colors"
            >
              <div>
                <p className="font-semibold text-[15px] text-alak-navy">
                  온라인 논문 투고 (JOSS)
                </p>
                <p className="text-xs text-stone-500 mt-0.5">Submit an Article</p>
              </div>
              <ExternalLink className="w-4 h-4 text-alak-blue shrink-0" />
            </a>

            <a
              href={JOURNAL_2026_META.searchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between border-l-4 border-l-alak-emerald bg-[#f8f7f3] hover:bg-emerald-50/80 px-4 py-3.5 transition-colors"
            >
              <div>
                <p className="font-semibold text-[15px] text-alak-navy">
                  학술지 논문 검색 (KISS)
                </p>
                <p className="text-xs text-stone-500 mt-0.5">전체 과월호 통합 검색</p>
              </div>
              <ExternalLink className="w-4 h-4 text-alak-emerald-dark shrink-0" />
            </a>
          </div>
        </div>

        {/* Minimal Underlined Tabs + Search */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-200 pb-3">
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => setSelectedIssue('all')}
              className={`pb-2.5 text-sm sm:text-[15px] transition-colors border-b-2 -mb-[13px] ${
                selectedIssue === 'all'
                  ? 'border-alak-navy text-alak-navy font-bold'
                  : 'border-transparent text-stone-500 hover:text-alak-navy font-medium'
              }`}
            >
              전체 ({allPublishedCount})
            </button>
            {JOURNAL_ISSUES_2026.map((issue) => (
              <button
                key={issue.id}
                type="button"
                onClick={() => setSelectedIssue(issue.id)}
                className={`pb-2.5 text-sm sm:text-[15px] transition-colors border-b-2 -mb-[13px] ${
                  selectedIssue === issue.id
                    ? 'border-alak-purple text-alak-purple font-bold'
                    : 'border-transparent text-stone-500 hover:text-alak-navy font-medium'
                }`}
              >
                {issue.label}{' '}
                <span className="text-xs opacity-75">
                  {issue.status === 'published' ? `(${issue.articles.length})` : '(예정)'}
                </span>
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-stone-400 absolute left-0 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="논문 제목, 저자, 키워드 검색"
              className="w-full pl-6 pr-6 py-1.5 bg-transparent border-b border-stone-300 text-sm focus:outline-none focus:border-alak-purple"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-0 top-1/2 -translate-y-1/2 text-stone-400 hover:text-alak-navy"
                aria-label="검색어 지우기"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Academic Table-of-Contents Listing */}
        <div className="space-y-10">
          {filteredIssues.map((issue) => {
            if (issue.status === 'upcoming') {
              if (query) return null;
              return (
                <div
                  key={issue.id}
                  className="bg-[#f8f7f3] border border-dashed border-stone-300 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-alak-purple mt-0.5 shrink-0" />
                    <div>
                      <h4 className="font-serif text-lg font-bold text-alak-navy">
                        {issue.label} ({issue.publishedDate})
                      </h4>
                      <p className="text-sm sm:text-[15px] text-stone-600 mt-1">
                        제42권 4호 수록 논문은 12월 말 발간 확정 즉시 이 색인에
                        추가됩니다.
                      </p>
                    </div>
                  </div>
                  <a
                    href={JOURNAL_2026_META.searchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-alak-purple hover:underline shrink-0"
                  >
                    KISS 최신호 확인 <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              );
            }

            if (issue.articles.length === 0) return null;

            return (
              <div key={issue.id} className="space-y-2">
                <div className="flex items-baseline justify-between pb-2.5 border-b-2 border-alak-navy">
                  <div className="flex items-baseline gap-3">
                    <h4 className="font-serif text-xl font-bold text-alak-navy">
                      {issue.label}
                    </h4>
                    <span className="text-sm text-stone-500">{issue.publishedDate}</span>
                  </div>
                  <span className="text-sm font-medium text-stone-500">
                    {issue.articles.length}편
                  </span>
                </div>

                <ol className="divide-y divide-stone-200">
                  {issue.articles.map((article, idx) => {
                    const rowContent = (
                      <>
                        <div className="flex items-baseline gap-3.5 min-w-0">
                          <span className="font-display text-sm font-semibold text-stone-400 w-6 shrink-0">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <div className="space-y-1.5 min-w-0">
                            <p
                              className={`text-base sm:text-[17px] font-bold text-alak-navy transition-colors leading-snug ${
                                article.url ? 'group-hover:text-alak-purple' : ''
                              }`}
                            >
                              {article.title}
                            </p>
                            {article.englishTitle && (
                              <p className="text-sm text-stone-500 leading-snug">
                                {article.englishTitle}
                              </p>
                            )}
                            <p className="text-sm text-stone-600 pt-0.5">
                              <span className="font-semibold text-stone-800">
                                {article.authors}
                              </span>
                              <span className="mx-2 text-stone-300">·</span>
                              <span className="text-stone-500">{article.pages}</span>
                              {article.doi && (
                                <>
                                  <span className="mx-2 text-stone-300 hidden sm:inline">
                                    ·
                                  </span>
                                  <span className="font-mono text-xs text-stone-400 hidden sm:inline">
                                    DOI {article.doi}
                                  </span>
                                </>
                              )}
                            </p>
                          </div>
                        </div>

                        {article.url ? (
                          <span className="inline-flex items-center gap-1 text-sm font-bold text-stone-400 group-hover:text-alak-purple shrink-0 pl-9 sm:pl-0">
                            <span>KISS</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </span>
                        ) : (
                          <span className="inline-flex items-center text-xs font-medium text-stone-400 shrink-0 pl-9 sm:pl-0">
                            원문 링크 준비 중
                          </span>
                        )}
                      </>
                    );

                    return (
                      <li key={article.doi ?? `${issue.id}-${idx}`} className="py-5">
                        {article.url ? (
                          <a
                            href={article.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 sm:gap-6"
                          >
                            {rowContent}
                          </a>
                        ) : (
                          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 sm:gap-6">
                            {rowContent}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </div>
            );
          })}

          {query && matchedCount === 0 && (
            <div className="py-12 text-center border-y border-stone-200">
              <p className="text-base text-stone-600">
                &ldquo;{query}&rdquo;에 해당하는 제42권 논문이 없습니다.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-3 text-sm font-bold text-alak-purple underline underline-offset-4"
              >
                검색 초기화
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
