import { useCallback, useEffect, useMemo, useState } from 'react';
import { CheckCircle2, ExternalLink } from 'lucide-react';
import { Header } from './components/Header';
import { HeroCover } from './components/HeroCover';
import { GreetingSection } from './components/GreetingSection';
import {
  BridgeTalkSection,
  ConferenceSection,
  WorkshopsSection,
} from './components/EventsSection';
import { JournalSection } from './components/JournalSection';
import { CasSection } from './components/CasSection';
import { MembersSection } from './components/MembersSection';
import { NewMembersSection } from './components/NewMembersSection';
import { BoardSection } from './components/BoardSection';
import {
  ColophonFooter,
  HomepageSection,
  PartnersSection,
} from './components/PartnersAndFooter';
import { PagePager, type PageDescriptor } from './components/PagePager';
import { LightboxModal, type LightboxImage } from './components/LightboxModal';
import { FlipbookViewer } from './components/ebook/FlipbookViewer';
import { EXTRA_SECTIONS, NAV_ITEMS } from './data/issue2026';

type ViewMode = 'ebook' | 'reading';

function ebookPageToChapter(pageNum: number): string {
  if (pageNum <= 2) return 'cover';
  if (pageNum <= 4) return 'greeting';
  if (pageNum <= 7) return 'conference';
  if (pageNum === 8) return 'bridgetalk';
  if (pageNum <= 10) return 'workshops';
  if (pageNum <= 12) return 'journal';
  if (pageNum === 13) return 'cas';
  if (pageNum <= 16) return 'members';
  if (pageNum === 17) return 'board';
  if (pageNum <= 20) return 'partners';
  return 'homepage';
}

function chapterToEbookPage(chapterId: string): number {
  if (chapterId === 'cover') return 1;
  const found = NAV_ITEMS.find((item) => item.id === chapterId);
  return found ? found.targetPage : 1;
}

export function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('ebook');
  const [ebookInitialPage, setEbookInitialPage] = useState<number | undefined>(
    undefined
  );
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const pages: PageDescriptor[] = useMemo(
    () => [
      { id: 'cover', chapter: '', label: '표지 · 목차', shortLabel: '표지' },
      ...NAV_ITEMS.map((item) => ({
        id: item.id,
        chapter: item.chapter,
        label: item.label,
        shortLabel: item.shortLabel,
      })),
    ],
    []
  );

  const resolveHashPage = useCallback(() => {
    const hash = window.location.hash.replace(/^#/, '');
    if (hash && pages.some((p) => p.id === hash)) {
      return hash;
    }
    return 'cover';
  }, [pages]);

  const [activePage, setActivePage] = useState<string>(() => resolveHashPage());

  const navigateTo = useCallback(
    (pageId: string) => {
      if (!pages.some((p) => p.id === pageId)) return;
      setActivePage(pageId);
      const nextHash = pageId === 'cover' ? '#cover' : `#${pageId}`;
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [pages]
  );

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#p=')) {
        const match = hash.match(/^#p=(\d+)$/);
        if (match) setEbookInitialPage(Number(match[1]));
        setViewMode('ebook');
        return;
      }
      const resolved = resolveHashPage();
      if (resolved !== 'cover') {
        setActivePage(resolved);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [resolveHashPage]);

  // Keyboard Left/Right navigation in standard reading mode
  useEffect(() => {
    if (viewMode !== 'reading') return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxImage) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      const idx = pages.findIndex((p) => p.id === activePage);
      if (e.key === 'ArrowRight' && idx >= 0 && idx < pages.length - 1) {
        navigateTo(pages[idx + 1].id);
      } else if (e.key === 'ArrowLeft' && idx > 0) {
        navigateTo(pages[idx - 1].id);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePage, lightboxImage, navigateTo, pages, viewMode]);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 3000);
  };

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: '2026 ALAK NEWS LETTER | 한국응용언어학회 2026 소식지',
          text: '2026 한국응용언어학회(ALAK) 공식 웹진 소식지를 확인해보세요.',
          url,
        });
        return;
      } catch {
        // fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      showToast('현재 페이지 링크가 클립보드에 복사되었습니다.');
    } catch {
      showToast('브라우저 주소창에서 웹진 링크를 복사해 공유해 주세요.');
    }
  };

  const pageIndex = Math.max(
    0,
    pages.findIndex((p) => p.id === activePage)
  );

  const renderReadingPage = (pageId: string) => {
    switch (pageId) {
      case 'cover':
        return (
          <HeroCover
            onNavigate={navigateTo}
            onOpenLightbox={setLightboxImage}
          />
        );
      case 'greeting':
        return <GreetingSection />;
      case 'conference':
        return <ConferenceSection onOpenLightbox={setLightboxImage} />;
      case 'bridgetalk':
        return <BridgeTalkSection onOpenLightbox={setLightboxImage} />;
      case 'workshops':
        return <WorkshopsSection onOpenLightbox={setLightboxImage} />;
      case 'journal':
        return <JournalSection />;
      case 'cas':
        return <CasSection />;
      case 'members':
        return (
          <>
            <MembersSection onOpenLightbox={setLightboxImage} />
            <NewMembersSection onNotify={showToast} />
            {EXTRA_SECTIONS.map((sec) => (
              <section key={sec.id} id={sec.id} className="py-12 sm:py-16 bg-white">
                <div className="folio-container space-y-6">
                  <div className="pb-4 border-b border-stone-300">
                    <p className="chapter-eyebrow">{sec.eyebrow}</p>
                    <h2 className="chapter-title mt-1.5">{sec.title}</h2>
                    {sec.subtitle && (
                      <p className="mt-2 text-sm text-stone-600">{sec.subtitle}</p>
                    )}
                  </div>
                  <div className="space-y-4 text-base sm:text-[17px] text-stone-700 leading-[1.9] max-w-4xl">
                    {sec.bodyParagraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                  {sec.linkUrl && (
                    <a
                      href={sec.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-alak-purple text-white text-sm font-bold hover:bg-alak-purple-dark transition-colors"
                    >
                      <span>{sec.linkLabel ?? '자세히 보기'}</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </section>
            ))}
          </>
        );
      case 'board':
        return <BoardSection />;
      case 'partners':
        return <PartnersSection onOpenLightbox={setLightboxImage} />;
      case 'homepage':
        return <HomepageSection onOpenLightbox={setLightboxImage} />;
      default:
        return (
          <HeroCover
            onNavigate={navigateTo}
            onOpenLightbox={setLightboxImage}
          />
        );
    }
  };

  return (
    <>
      {/* Mode 1 (Default): Interactive 3D Magazine E-Book Flipbook */}
      {viewMode === 'ebook' ? (
        <FlipbookViewer
          initialPage={ebookInitialPage}
          onSwitchToReadingMode={(currentPage) => {
            const targetChapter = ebookPageToChapter(currentPage);
            setActivePage(targetChapter);
            const nextHash = targetChapter === 'cover' ? '#cover' : `#${targetChapter}`;
            if (window.location.hash !== nextHash) {
              window.history.replaceState(null, '', nextHash);
            }
            setViewMode('reading');
            window.scrollTo({ top: 0, behavior: 'auto' });
          }}
          onOpenLightbox={setLightboxImage}
          onNotify={showToast}
          onShare={handleShare}
          lightboxOpen={Boolean(lightboxImage)}
        />
      ) : (
        /* Mode 2: Standard Chapter-by-Chapter Web Reading Mode */
        <div className="min-h-screen flex flex-col bg-[#f8f7f3] text-stone-800 screen-active-page">
          <Header
            activePage={activePage}
            pageIndex={pageIndex}
            totalPages={pages.length}
            onNavigate={navigateTo}
            onSwitchToEbookMode={() => {
              const targetPage = chapterToEbookPage(activePage);
              setEbookInitialPage(targetPage);
              window.history.replaceState(null, '', `#p=${targetPage}`);
              setViewMode('ebook');
            }}
            onShare={handleShare}
          />

          <main className="flex-1">
            <div key={activePage} className="animate-pageTurn">
              {renderReadingPage(activePage)}
            </div>
          </main>

          <PagePager
            pages={pages}
            activePageId={activePage}
            onNavigate={navigateTo}
          />

          <ColophonFooter onGoCover={() => navigateTo('cover')} />
        </div>
      )}

      {/* Print-Only Full Multi-Page Book Output */}
      <div className="print-all-chapters">
        <HeroCover onNavigate={navigateTo} onOpenLightbox={setLightboxImage} />
        <div className="print-chapter-break">
          <GreetingSection />
        </div>
        <div className="print-chapter-break">
          <ConferenceSection onOpenLightbox={setLightboxImage} />
        </div>
        <div className="print-chapter-break">
          <BridgeTalkSection onOpenLightbox={setLightboxImage} />
        </div>
        <div className="print-chapter-break">
          <WorkshopsSection onOpenLightbox={setLightboxImage} />
        </div>
        <div className="print-chapter-break">
          <JournalSection />
        </div>
        <div className="print-chapter-break">
          <CasSection />
        </div>
        <div className="print-chapter-break">
          <MembersSection onOpenLightbox={setLightboxImage} />
          <NewMembersSection onNotify={showToast} />
        </div>
        <div className="print-chapter-break">
          <BoardSection />
        </div>
        <div className="print-chapter-break">
          <PartnersSection onOpenLightbox={setLightboxImage} />
        </div>
        <div className="print-chapter-break">
          <HomepageSection onOpenLightbox={setLightboxImage} />
        </div>
      </div>

      <LightboxModal
        image={lightboxImage}
        onClose={() => setLightboxImage(null)}
      />

      {/* Floating Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 px-4 py-3 bg-alak-navy text-white text-sm font-semibold shadow-2xl border border-white/15 no-print"
        >
          <CheckCircle2 className="w-4 h-4 text-alak-emerald shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </>
  );
}

export default App;
