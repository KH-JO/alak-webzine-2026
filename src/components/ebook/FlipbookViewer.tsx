import { useCallback, useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  List,
  Minus,
  Plus,
  Printer,
  ScrollText,
  Share2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { ISSUE_META } from '../../data/issue2026';
import { playPaperTurnSound } from '../../utils/pageSound';
import type { LightboxImage } from '../LightboxModal';
import { BookPageFrame } from './BookPageFrame';
import {
  BOOK_TOC_ENTRIES,
  Page01FrontCover,
  Page02Contents,
  Page03GreetingPart1,
  Page04GreetingPart2,
  Page05Conference,
  Page06ConferenceFeaturedAndPre,
  Page07ConferenceMedia,
  Page07BridgeTalk,
  PageWorkshopsSplit,
} from './PagesFrontAndEvents';
import {
  Page11JournalIntro,
  Page12JournalNo1And2,
  Page13JournalNo3,
  Page14JournalNo4,
  Page12Cas,
  Page13MemberBook,
  Page15NewMembersPart1,
  Page16NewMembersPart2,
  Page17Board,
  Page18OverseasExchanges,
  Page19Affiliates,
  Page20Sponsors,
  Page21NewHomepage,
  Page22BackCover,
} from './PagesJournalToBack';

const TOTAL_PAGES = 24;
const TOTAL_SPREADS = 13; // 0: Cover(1), 1: (2-3), ..., 11: (22-23), 12: BackCover(24)

// Step 0 = "한눈에 맞춤" (autoFit=true, zero scroll!), Steps 1..2 = enlarged scrollable reading
const ZOOM_MODES = [
  { label: '맞춤', scale: 1.0, autoFit: true },
  { label: '110%', scale: 1.1, autoFit: false },
  { label: '122%', scale: 1.22, autoFit: false },
];

function pageToSpread(page: number): number {
  if (page <= 1) return 0;
  if (page >= TOTAL_PAGES) return TOTAL_SPREADS - 1;
  return Math.floor(page / 2);
}

function spreadToPages(spread: number): [number | null, number | null] {
  if (spread <= 0) return [null, 1];
  if (spread >= TOTAL_SPREADS - 1) return [TOTAL_PAGES, null];
  return [spread * 2, spread * 2 + 1];
}

function getPageMeta(page: number): { title: string; tint?: 'ivory' | 'sky' } {
  switch (page) {
    case 1:
      return { title: '앞표지' };
    case 2:
      return { title: '목차 · In This Issue' };
    case 3:
      return { title: '01 회장 인사말 (1)' };
    case 4:
      return { title: '01 회장 인사말 (2) · 제21대 회장 선출' };
    case 5:
      return { title: '02 2026 국제학술대회 · 기조강연' };
    case 6:
      return { title: '02 해외 자매학회 특별강연 · 사전 워크숍' };
    case 7:
      return { title: '02 학술대회 화보 · 동영상 · 프로그램북' };
    case 8:
      return { title: '03 2026 ALAK Bridge Talk' };
    case 9:
      return { title: '04 연구방법론 워크숍 (1–3차)' };
    case 10:
      return { title: '04 연구방법론 워크숍 (4–6차)' };
    case 11:
      return { title: '05 학술지 『응용언어학』 (안내 · 검색)' };
    case 12:
      return { title: '05 학술지 『응용언어학』 (42권 1–2호)' };
    case 13:
      return { title: '05 학술지 『응용언어학』 (42권 3호)' };
    case 14:
      return { title: '05 학술지 『응용언어학』 (42권 4호)' };
    case 15:
      return { title: '06 ALAK CAS 인증 안내', tint: 'sky' };
    case 16:
      return { title: '07 회원 소식 · 신간 소개' };
    case 17:
      return { title: '07 회원 소식 · 신입회원 (1)' };
    case 18:
      return { title: '07 회원 소식 · 신입회원 (2) · 가입안내' };
    case 19:
      return { title: '08 제20대 임원진 명단' };
    case 20:
      return { title: '09 해외 자매학회 교류 현황' };
    case 21:
      return { title: '09 국내외 자매학회' };
    case 22:
      return { title: '09 후원 및 협력기관' };
    case 23:
      return { title: '10 ALAK 신규 홈페이지 운영 안내' };
    case 24:
      return { title: '뒤표지 · Contact Us' };
    default:
      return { title: '2026 ALAK NEWS LETTER' };
  }
}

interface FlipState {
  fromSpread: number;
  toSpread: number;
  direction: 'next' | 'prev';
}

interface FlipbookViewerProps {
  initialPage?: number;
  onSwitchToReadingMode: (currentPage: number) => void;
  onOpenLightbox: (img: LightboxImage) => void;
  onNotify: (msg: string) => void;
  onShare: () => void;
  lightboxOpen: boolean;
}

export function FlipbookViewer({
  initialPage,
  onSwitchToReadingMode,
  onOpenLightbox,
  onNotify,
  onShare,
  lightboxOpen,
}: FlipbookViewerProps) {
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 1024px)').matches
      : true
  );
  const [currentPage, setCurrentPage] = useState<number>(() => {
    if (initialPage && initialPage >= 1 && initialPage <= TOTAL_PAGES) {
      return initialPage;
    }
    if (typeof window === 'undefined') return 1;
    const match = window.location.hash.match(/^#p=(\d+)$/);
    if (match) {
      const p = Number(match[1]);
      if (p >= 1 && p <= TOTAL_PAGES) return p;
    }
    return 1;
  });

  const [flipState, setFlipState] = useState<FlipState | null>(null);
  const [singleTurnDir, setSingleTurnDir] = useState<'next' | 'prev' | null>(null);
  const [zoomIdx, setZoomIdx] = useState<number>(0); // default 0 = "한눈에 맞춤" (zero scroll!)
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [tocOpen, setTocOpen] = useState<boolean>(false);

  const flipTimerRef = useRef<number | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const activeZoom = ZOOM_MODES[zoomIdx];
  const currentSpread = pageToSpread(currentPage);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    return () => {
      if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
    };
  }, []);

  const syncHash = useCallback((page: number) => {
    const nextHash = `#p=${page}`;
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
  }, []);

  const goToSpread = useCallback(
    (targetSpread: number) => {
      const clamped = Math.max(0, Math.min(TOTAL_SPREADS - 1, targetSpread));
      if (clamped === currentSpread || flipState) return;

      const direction: 'next' | 'prev' = clamped > currentSpread ? 'next' : 'prev';
      const [leftP, rightP] = spreadToPages(clamped);
      const targetPage = leftP ?? rightP ?? 1;

      if (soundEnabled) playPaperTurnSound();

      const bothOpenSpreads =
        currentSpread >= 1 &&
        currentSpread <= TOTAL_SPREADS - 2 &&
        clamped >= 1 &&
        clamped <= TOTAL_SPREADS - 2;

      if (isDesktop && bothOpenSpreads) {
        setFlipState({ fromSpread: currentSpread, toSpread: clamped, direction });
        flipTimerRef.current = window.setTimeout(() => {
          setCurrentPage(targetPage);
          syncHash(targetPage);
          setFlipState(null);
        }, 620);
      } else {
        setSingleTurnDir(direction);
        setCurrentPage(targetPage);
        syncHash(targetPage);
      }
    },
    [currentSpread, flipState, isDesktop, soundEnabled, syncHash]
  );

  const goToPage = useCallback(
    (targetPage: number) => {
      const clamped = Math.max(1, Math.min(TOTAL_PAGES, targetPage));
      setTocOpen(false);

      if (isDesktop) {
        const targetSpread = pageToSpread(clamped);
        if (targetSpread !== currentSpread) {
          goToSpread(targetSpread);
        } else {
          setCurrentPage(clamped);
          syncHash(clamped);
        }
        return;
      }

      if (clamped === currentPage) return;
      const direction: 'next' | 'prev' = clamped > currentPage ? 'next' : 'prev';
      if (soundEnabled) playPaperTurnSound();
      setSingleTurnDir(direction);
      setCurrentPage(clamped);
      syncHash(clamped);
    },
    [currentPage, currentSpread, goToSpread, isDesktop, soundEnabled, syncHash]
  );

  const handleNext = useCallback(() => {
    if (isDesktop) {
      goToSpread(currentSpread + 1);
    } else {
      goToPage(currentPage + 1);
    }
  }, [currentPage, currentSpread, goToPage, goToSpread, isDesktop]);

  const handlePrev = useCallback(() => {
    if (isDesktop) {
      goToSpread(currentSpread - 1);
    } else {
      goToPage(currentPage - 1);
    }
  }, [currentPage, currentSpread, goToPage, goToSpread, isDesktop]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxOpen) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'Escape' && tocOpen) {
        setTocOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev, lightboxOpen, tocOpen]);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  const renderPageNode = (pageNum: number, side: 'left' | 'right' | 'single') => {
    if (pageNum === 1) {
      return (
        <Page01FrontCover
          onOpenBook={() => handleNext()}
          onOpenLightbox={onOpenLightbox}
        />
      );
    }
    if (pageNum === TOTAL_PAGES) {
      return <Page22BackCover onGoFrontCover={() => goToPage(1)} />;
    }

    const meta = getPageMeta(pageNum);
    let content: React.ReactNode = null;
    switch (pageNum) {
      case 2:
        content = <Page02Contents onJumpToPage={goToPage} />;
        break;
      case 3:
        content = <Page03GreetingPart1 />;
        break;
      case 4:
        content = <Page04GreetingPart2 />;
        break;
      case 5:
        content = <Page05Conference onOpenLightbox={onOpenLightbox} />;
        break;
      case 6:
        content = <Page06ConferenceFeaturedAndPre />;
        break;
      case 7:
        content = <Page07ConferenceMedia onOpenLightbox={onOpenLightbox} />;
        break;
      case 8:
        content = <Page07BridgeTalk onOpenLightbox={onOpenLightbox} />;
        break;
      case 9:
        content = <PageWorkshopsSplit part={1} onOpenLightbox={onOpenLightbox} />;
        break;
      case 10:
        content = <PageWorkshopsSplit part={2} onOpenLightbox={onOpenLightbox} />;
        break;
      case 11:
        content = <Page11JournalIntro onJumpToPage={goToPage} />;
        break;
      case 12:
        content = <Page12JournalNo1And2 />;
        break;
      case 13:
        content = <Page13JournalNo3 />;
        break;
      case 14:
        content = <Page14JournalNo4 />;
        break;
      case 15:
        content = <Page12Cas />;
        break;
      case 16:
        content = <Page13MemberBook onOpenLightbox={onOpenLightbox} />;
        break;
      case 17:
        content = <Page15NewMembersPart1 />;
        break;
      case 18:
        content = <Page16NewMembersPart2 onNotify={onNotify} />;
        break;
      case 19:
        content = <Page17Board />;
        break;
      case 20:
        content = <Page18OverseasExchanges onOpenLightbox={onOpenLightbox} />;
        break;
      case 21:
        content = <Page19Affiliates />;
        break;
      case 22:
        content = <Page20Sponsors />;
        break;
      case 23:
        content = <Page21NewHomepage onOpenLightbox={onOpenLightbox} />;
        break;
      default:
        content = null;
    }

    return (
      <BookPageFrame
        pageNumber={pageNum}
        side={side}
        runningTitle={meta.title}
        fontScale={activeZoom.scale}
        autoFit={isDesktop && activeZoom.autoFit}
        tint={meta.tint}
      >
        {content}
      </BookPageFrame>
    );
  };

  const canPrev = isDesktop ? currentSpread > 0 : currentPage > 1;
  const canNext = isDesktop
    ? currentSpread < TOTAL_SPREADS - 1
    : currentPage < TOTAL_PAGES;

  const [dispLeft, dispRight] = spreadToPages(currentSpread);
  let baseLeftPage = dispLeft;
  let baseRightPage = dispRight;
  let flipFrontPage: number | null = null;
  let flipBackPage: number | null = null;

  if (flipState) {
    const [fromL, fromR] = spreadToPages(flipState.fromSpread);
    const [toL, toR] = spreadToPages(flipState.toSpread);
    if (flipState.direction === 'next') {
      baseLeftPage = fromL;
      baseRightPage = toR;
      flipFrontPage = fromR;
      flipBackPage = toL;
    } else {
      baseLeftPage = toL;
      baseRightPage = fromR;
      flipFrontPage = fromL;
      flipBackPage = toR;
    }
  }

  const pageLabel = isDesktop
    ? currentSpread === 0
      ? `앞표지 · 01 / ${TOTAL_PAGES}`
      : currentSpread === TOTAL_SPREADS - 1
        ? `뒤표지 · ${TOTAL_PAGES} / ${TOTAL_PAGES}`
        : `${String(dispLeft).padStart(2, '0')}–${String(dispRight).padStart(2, '0')} / ${TOTAL_PAGES}`
    : `${String(currentPage).padStart(2, '0')} / ${TOTAL_PAGES}`;

  const currentSectionTitle = isDesktop
    ? currentSpread === 0
      ? '앞표지'
      : currentSpread === TOTAL_SPREADS - 1
        ? '뒤표지 · Contact Us'
        : `${getPageMeta(dispLeft ?? 1).title}  |  ${getPageMeta(dispRight ?? 1).title}`
    : getPageMeta(currentPage).title;

  return (
    <div className="h-screen flex flex-col ebook-desk text-stone-800 overflow-hidden no-print">
      {/* Slim Top E-Book Reader Toolbar */}
      <header className="shrink-0 z-40 bg-[#faf9f5]/95 backdrop-blur-md border-b border-stone-300/90">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-12 flex items-center justify-between gap-2">
          {/* Brand + Book Title */}
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => goToPage(1)}
              className="flex items-center gap-2.5 shrink-0"
              title="앞표지로 이동"
            >
              <img
                src={ISSUE_META.logoUrl}
                alt="ALAK"
                className="h-6 w-auto object-contain"
              />
              <span className="hidden sm:inline-flex items-baseline gap-1.5 pl-2.5 border-l border-stone-300">
                <span className="font-bold text-sm text-alak-navy whitespace-nowrap">
                  2026 ALAK NEWS LETTER
                </span>
                <span className="text-[10.5px] font-semibold px-1.5 py-0.5 bg-alak-purple/10 text-alak-purple">
                  E-BOOK
                </span>
              </span>
            </button>

            <span className="hidden xl:inline-block text-xs text-stone-500 truncate pl-3 border-l border-stone-200 max-w-md">
              {currentSectionTitle}
            </span>
          </div>

          {/* Right Reader Tools */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Font Zoom Control (맞춤 / 110% / 122%) */}
            <div
              className="inline-flex items-center border border-stone-300 bg-white text-alak-navy"
              title="화면 맞춤 / 글자 확대"
            >
              <button
                type="button"
                onClick={() => setZoomIdx((i) => Math.max(0, i - 1))}
                disabled={zoomIdx === 0}
                className="px-2 py-1 hover:bg-stone-100 disabled:opacity-35 transition-colors inline-flex items-center gap-0.5 text-xs font-bold"
                aria-label="글자 작게"
              >
                <span>가</span>
                <Minus className="w-3 h-3" />
              </button>
              <span className="hidden sm:inline-block px-2 text-[11px] font-semibold text-alak-purple border-x border-stone-200 min-w-[44px] text-center">
                {activeZoom.label}
              </span>
              <button
                type="button"
                onClick={() =>
                  setZoomIdx((i) => Math.min(ZOOM_MODES.length - 1, i + 1))
                }
                disabled={zoomIdx === ZOOM_MODES.length - 1}
                className="px-2 py-1 hover:bg-stone-100 disabled:opacity-35 transition-colors inline-flex items-center gap-0.5 text-xs font-bold"
                aria-label="글자 크게"
              >
                <span>가</span>
                <Plus className="w-3 h-3" />
              </button>
            </div>

            {/* Paper Turn Sound Toggle */}
            <button
              type="button"
              onClick={() => {
                const next = !soundEnabled;
                setSoundEnabled(next);
                if (next) playPaperTurnSound();
                onNotify(
                  next
                    ? '종이 넘김 효과음이 켜졌습니다.'
                    : '종이 넘김 효과음이 꺼졌습니다.'
                );
              }}
              className={`inline-flex items-center gap-1 px-2.5 py-1 border text-xs font-semibold transition-colors whitespace-nowrap ${
                soundEnabled
                  ? 'border-alak-purple bg-alak-purple-soft text-alak-purple'
                  : 'border-stone-300 bg-white text-stone-600 hover:text-alak-navy'
              }`}
              title="종이 넘김 효과음 켜기/끄기"
            >
              {soundEnabled ? (
                <Volume2 className="w-3.5 h-3.5" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" />
              )}
              <span className="hidden md:inline">효과음</span>
            </button>

            {/* Switch to Standard Web Reading Mode */}
            <button
              type="button"
              onClick={() => onSwitchToReadingMode(currentPage)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-stone-300 bg-white hover:border-alak-navy text-alak-navy text-xs font-bold transition-colors whitespace-nowrap"
              title="일반 웹 읽기 모드로 전환"
            >
              <ScrollText className="w-3.5 h-3.5 text-alak-purple" />
              <span>일반 읽기</span>
            </button>

            <button
              type="button"
              onClick={onShare}
              className="p-1.5 text-stone-600 hover:text-alak-purple transition-colors"
              title="현재 페이지 링크 복사"
              aria-label="링크 복사"
            >
              <Share2 className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 bg-alak-navy hover:bg-alak-purple text-white text-xs font-bold transition-colors whitespace-nowrap"
              title="전체 호 PDF 저장 / 인쇄"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>전체 인쇄</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main E-Book Reading Stage — Maximized Viewport Height */}
      <main
        className="flex-1 min-h-0 flex items-center justify-center px-3 sm:px-6 lg:px-14 py-2.5 sm:py-3.5 relative overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Left Navigation Arrow (Desktop) */}
        <button
          type="button"
          onClick={handlePrev}
          disabled={!canPrev || Boolean(flipState)}
          aria-label="이전 페이지"
          className="hidden lg:flex items-center justify-center w-10 h-10 rounded-full bg-white/90 hover:bg-alak-navy hover:text-white text-alak-navy border border-stone-300 shadow-md disabled:opacity-25 disabled:pointer-events-none transition-all absolute left-3 xl:left-6 z-30"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Right Navigation Arrow (Desktop) */}
        <button
          type="button"
          onClick={handleNext}
          disabled={!canNext || Boolean(flipState)}
          aria-label="다음 페이지"
          className="hidden lg:flex items-center justify-center w-10 h-10 rounded-full bg-white/90 hover:bg-alak-navy hover:text-white text-alak-navy border border-stone-300 shadow-md disabled:opacity-25 disabled:pointer-events-none transition-all absolute right-3 xl:right-6 z-30"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* THE BOOK */}
        <div className="book-stage w-full h-full flex items-center justify-center">
          {isDesktop ? (
            currentSpread === 0 ? (
              /* DESKTOP FRONT COVER (Single Closed Book — Wider Magazine Proportion) */
              <div
                key="desktop-cover"
                className={`book-shell book-cover-edge h-full max-h-[820px] aspect-[1/1.22] max-w-[630px] bg-[#fdfcf9] border border-stone-300 ${
                  singleTurnDir === 'prev' ? 'single-page-turn-prev' : ''
                }`}
              >
                {renderPageNode(1, 'single')}
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="책 펼치기"
                  className="absolute bottom-0 right-0 w-9 h-9 corner-peel-right opacity-60 hover:opacity-100 hover:w-12 hover:h-12 transition-all z-20"
                  title="클릭하여 책 펼치기"
                />
              </div>
            ) : currentSpread === TOTAL_SPREADS - 1 ? (
              /* DESKTOP BACK COVER (Single Closed Back Cover) */
              <div
                key="desktop-backcover"
                className={`book-shell book-backcover-edge h-full max-h-[820px] aspect-[1/1.22] max-w-[630px] bg-[#fdfcf9] border border-stone-300 ${
                  singleTurnDir === 'next' ? 'single-page-turn-next' : ''
                }`}
              >
                {renderPageNode(TOTAL_PAGES, 'single')}
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="이전 펼침면"
                  className="absolute bottom-0 left-0 w-9 h-9 corner-peel-left opacity-60 hover:opacity-100 hover:w-12 hover:h-12 transition-all z-20"
                  title="이전 페이지로"
                />
              </div>
            ) : (
              /* DESKTOP 2-PAGE OPEN SPREAD WITH 3D FLIP SHEET */
              <div className="book-shell book-spread-edges w-full max-w-[1260px] h-full max-h-[820px] grid grid-cols-2 bg-[#fdfcf9] border border-stone-300">
                {/* Left Base Page */}
                <div className="h-full min-h-0 overflow-hidden relative">
                  {baseLeftPage ? renderPageNode(baseLeftPage, 'left') : null}
                  {!flipState && canPrev && (
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="이전 쪽으로 넘기기"
                      title="이전 쪽으로 넘기기"
                      className="absolute bottom-0 left-0 w-9 h-9 corner-peel-left opacity-55 hover:opacity-100 hover:w-12 hover:h-12 transition-all z-20"
                    />
                  )}
                </div>

                {/* Right Base Page */}
                <div className="h-full min-h-0 overflow-hidden relative">
                  {baseRightPage ? renderPageNode(baseRightPage, 'right') : null}
                  {!flipState && canNext && (
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="다음 쪽으로 넘기기"
                      title="다음 쪽으로 넘기기"
                      className="absolute bottom-0 right-0 w-9 h-9 corner-peel-right opacity-55 hover:opacity-100 hover:w-12 hover:h-12 transition-all z-20"
                    />
                  )}
                </div>

                {/* Center Spine Shadow Line */}
                <div
                  className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-[3px] bg-gradient-to-r from-alak-navy/15 via-alak-navy/25 to-alak-navy/10 z-20"
                  aria-hidden="true"
                />

                {/* 3D Animated Flipping Page Sheet */}
                {flipState && flipFrontPage && flipBackPage && (
                  <div
                    className={`flip-sheet ${
                      flipState.direction === 'next'
                        ? 'flip-sheet-next'
                        : 'flip-sheet-prev'
                    }`}
                  >
                    <div className="flip-face">
                      {renderPageNode(
                        flipFrontPage,
                        flipState.direction === 'next' ? 'right' : 'left'
                      )}
                    </div>
                    <div className="flip-face flip-face-back">
                      {renderPageNode(
                        flipBackPage,
                        flipState.direction === 'next' ? 'left' : 'right'
                      )}
                    </div>
                  </div>
                )}
              </div>
            )
          ) : (
            /* MOBILE / TABLET SINGLE-PAGE SWIPE READER */
            <div
              key={`mobile-page-${currentPage}`}
              className={`book-shell w-full max-w-[600px] h-full bg-[#fdfcf9] border border-stone-300 overflow-hidden ${
                singleTurnDir === 'next'
                  ? 'single-page-turn-next'
                  : singleTurnDir === 'prev'
                    ? 'single-page-turn-prev'
                    : ''
              }`}
            >
              {renderPageNode(currentPage, 'single')}
            </div>
          )}
        </div>
      </main>

      {/* Slim Bottom E-Book Control Dock */}
      <footer className="shrink-0 z-30 bg-[#faf9f5]/95 backdrop-blur-md border-t border-stone-300">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-3 sm:gap-6">
          {/* TOC Trigger */}
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => setTocOpen((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1 border text-xs sm:text-sm font-bold transition-colors ${
                tocOpen
                  ? 'border-alak-purple bg-alak-purple text-white'
                  : 'border-stone-300 bg-white text-alak-navy hover:border-alak-purple hover:text-alak-purple'
              }`}
            >
              <List className="w-4 h-4" />
              <span>목차</span>
            </button>

            {tocOpen && (
              <>
                <div
                  className="fixed inset-0 z-30"
                  onClick={() => setTocOpen(false)}
                />
                <div className="absolute bottom-11 left-0 w-80 sm:w-96 max-h-[70vh] overflow-y-auto bg-white border border-stone-300 shadow-2xl z-40 p-4 space-y-2">
                  <div className="flex items-center justify-between pb-2.5 border-b border-stone-200">
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-alak-purple" />
                      <span className="font-serif font-bold text-sm text-alak-navy">
                        2026 ALAK NEWS LETTER 목차 ({TOTAL_PAGES}쪽)
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setTocOpen(false)}
                      className="p-1 text-stone-400 hover:text-alak-navy"
                      aria-label="목차 닫기"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="divide-y divide-stone-100 text-xs sm:text-sm">
                    <button
                      type="button"
                      onClick={() => goToPage(1)}
                      className="w-full py-2 flex items-center justify-between text-left hover:text-alak-purple"
                    >
                      <span className="font-bold text-alak-navy">앞표지 · 표지 이야기</span>
                      <span className="font-display text-xs text-stone-400">p.01</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => goToPage(2)}
                      className="w-full py-2 flex items-center justify-between text-left hover:text-alak-purple"
                    >
                      <span className="font-bold text-alak-navy">목차 · 숫자로 보는 2026</span>
                      <span className="font-display text-xs text-stone-400">p.02</span>
                    </button>

                    {BOOK_TOC_ENTRIES.map((entry) => (
                      <button
                        key={entry.chapter}
                        type="button"
                        onClick={() => goToPage(entry.targetPage)}
                        className="w-full py-2 flex items-baseline justify-between gap-2 text-left hover:text-alak-purple"
                      >
                        <span className="truncate">
                          <span className="font-display font-semibold text-alak-purple mr-2">
                            {entry.chapter}
                          </span>
                          <span className="font-medium text-alak-navy">
                            {entry.title}
                          </span>
                        </span>
                        <span className="font-display text-xs text-stone-400 shrink-0">
                          p.{String(entry.targetPage).padStart(2, '0')}
                        </span>
                      </button>
                    ))}

                    <button
                      type="button"
                      onClick={() => goToPage(TOTAL_PAGES)}
                      className="w-full py-2 flex items-center justify-between text-left hover:text-alak-purple"
                    >
                      <span className="font-bold text-alak-navy">
                        뒤표지 · Contact Us &amp; 판권
                      </span>
                      <span className="font-display text-xs text-stone-400">
                        p.{TOTAL_PAGES}
                      </span>
                    </button>
                  </div>

                  <div className="pt-2 border-t border-stone-200 flex items-center justify-between text-xs">
                    <a
                      href={ISSUE_META.newsletterBoardUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-stone-500 hover:text-alak-purple inline-flex items-center gap-1"
                    >
                      2025년 뉴스레터 보기 <ExternalLink className="w-3 h-3" />
                    </a>
                    <a
                      href={ISSUE_META.officialSite}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-alak-navy hover:text-alak-purple inline-flex items-center gap-1"
                    >
                      alak.or.kr <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Center Page Scrubber Slider */}
          <div className="flex-1 max-w-xl flex items-center gap-3">
            <span className="font-display text-xs sm:text-sm font-semibold text-alak-navy whitespace-nowrap min-w-[78px] sm:min-w-[106px]">
              {pageLabel}
            </span>
            <input
              type="range"
              min={isDesktop ? 0 : 1}
              max={isDesktop ? TOTAL_SPREADS - 1 : TOTAL_PAGES}
              value={isDesktop ? currentSpread : currentPage}
              onChange={(e) => {
                const v = Number(e.target.value);
                if (isDesktop) goToSpread(v);
                else goToPage(v);
              }}
              aria-label="페이지 이동 슬라이더"
              className="flex-1 accent-alak-purple h-1.5 bg-stone-300 rounded-lg cursor-pointer"
            />
          </div>

          {/* Right Quick Turn Buttons */}
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="hidden lg:inline text-[11px] text-stone-400 mr-1">
              ← → 키로 넘기기
            </span>
            <button
              type="button"
              onClick={handlePrev}
              disabled={!canPrev || Boolean(flipState)}
              className="p-1 border border-stone-300 bg-white text-alak-navy hover:border-alak-purple hover:text-alak-purple disabled:opacity-30 transition-colors"
              aria-label="이전 쪽"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={!canNext || Boolean(flipState)}
              className="p-1 border border-stone-300 bg-white text-alak-navy hover:border-alak-purple hover:text-alak-purple disabled:opacity-30 transition-colors"
              aria-label="다음 쪽"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
