import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';

export interface PageDescriptor {
  id: string;
  chapter: string;
  label: string;
  shortLabel: string;
}

interface PagePagerProps {
  pages: PageDescriptor[];
  activePageId: string;
  onNavigate: (pageId: string) => void;
}

export function PagePager({ pages, activePageId, onNavigate }: PagePagerProps) {
  const currentIndex = pages.findIndex((p) => p.id === activePageId);
  const prevPage = currentIndex > 0 ? pages[currentIndex - 1] : null;
  const nextPage =
    currentIndex >= 0 && currentIndex < pages.length - 1
      ? pages[currentIndex + 1]
      : null;

  return (
    <nav
      aria-label="페이지 이동"
      className="bg-[#f4f3ee] border-t border-stone-300 no-print"
    >
      <div className="folio-container py-6 sm:py-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 items-center gap-4">
          {/* Previous Page */}
          <div className="flex justify-start">
            {prevPage ? (
              <button
                type="button"
                onClick={() => onNavigate(prevPage.id)}
                className="group flex items-center gap-3 text-left py-2 px-3 -ml-3 hover:bg-white/80 transition-colors"
              >
                <ArrowLeft className="w-4 h-4 text-alak-purple group-hover:-translate-x-1 transition-transform shrink-0" />
                <div>
                  <p className="text-xs text-stone-500 font-medium">이전 페이지</p>
                  <p className="font-serif text-sm sm:text-base font-bold text-alak-navy group-hover:text-alak-purple">
                    {prevPage.chapter ? `${prevPage.chapter} ` : ''}
                    {prevPage.label}
                  </p>
                </div>
              </button>
            ) : (
              <span className="text-xs text-stone-400">표지 · 첫 페이지</span>
            )}
          </div>

          {/* Center Page Indicator & Cover Shortcut */}
          <div className="flex flex-col items-center justify-center gap-1.5">
            <span className="font-display text-sm font-semibold text-alak-navy tracking-wider">
              {currentIndex + 1} / {pages.length}
            </span>
            {activePageId !== 'cover' && (
              <button
                type="button"
                onClick={() => onNavigate('cover')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-alak-purple transition-colors"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>표지 · 전체 목차로</span>
              </button>
            )}
          </div>

          {/* Next Page */}
          <div className="flex justify-start sm:justify-end">
            {nextPage ? (
              <button
                type="button"
                onClick={() => onNavigate(nextPage.id)}
                className="group flex items-center gap-3 text-left sm:text-right py-2 px-3 -mr-3 hover:bg-white/80 transition-colors"
              >
                <div>
                  <p className="text-xs text-stone-500 font-medium">다음 페이지</p>
                  <p className="font-serif text-sm sm:text-base font-bold text-alak-navy group-hover:text-alak-purple">
                    {nextPage.chapter ? `${nextPage.chapter} ` : ''}
                    {nextPage.label}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-alak-purple group-hover:translate-x-1 transition-transform shrink-0" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate('cover')}
                className="group flex items-center gap-2 text-sm font-bold text-alak-navy hover:text-alak-purple"
              >
                <span>표지로 돌아가기</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
