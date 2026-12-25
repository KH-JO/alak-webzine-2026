import { useCallback, useLayoutEffect, useRef, useState, type ReactNode } from 'react';

interface BookPageFrameProps {
  pageNumber: number;
  side: 'left' | 'right' | 'single';
  runningTitle: string;
  fontScale: number;
  autoFit?: boolean;
  tint?: 'ivory' | 'sky';
  children: ReactNode;
}

/**
 * Editorial paper page shell.
 * When `autoFit` is true (default desktop "한눈에 맞춤" mode), measures inner content height
 * against the page viewport and smoothly scales down so the entire magazine page
 * fits cleanly in a single glance without vertical scrollbars.
 * When the reader zooms in (`가+`, autoFit=false) or on mobile, scrolls naturally inside the page.
 */
export function BookPageFrame({
  pageNumber,
  side,
  runningTitle,
  fontScale,
  autoFit = false,
  tint = 'ivory',
  children,
}: BookPageFrameProps) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [fitScale, setFitScale] = useState<number>(1);

  const recalc = useCallback(() => {
    if (!autoFit) {
      setFitScale(1);
      return;
    }
    const viewport = viewportRef.current;
    const content = contentRef.current;
    if (!viewport || !content) return;

    const cs = window.getComputedStyle(viewport);
    const padY = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
    const availH = viewport.clientHeight - padY;
    if (availH <= 0) return;

    const prevTransform = content.style.transform;
    const prevWidth = content.style.width;
    content.style.transform = 'none';
    content.style.width = '100%';
    let ratio = 1;
    const targetH = availH - 12;
    const naturalH = content.scrollHeight;

    if (naturalH > availH - 6) {
      ratio = Math.max(0.62, Math.min(1, targetH / naturalH));
      // Second pass: account for width-compensated reflow (e.g. aspect-ratio thumbnails)
      content.style.width = `${(100 / ratio).toFixed(3)}%`;
      const scaledH = content.scrollHeight * ratio;
      if (scaledH > targetH) {
        ratio = Math.max(0.62, Math.min(ratio, ratio * (targetH / scaledH)));
      }
    }

    content.style.transform = prevTransform;
    content.style.width = prevWidth;

    if (ratio < 0.995) {
      setFitScale((prev) => (Math.abs(prev - ratio) > 0.004 ? ratio : prev));
    } else {
      setFitScale(1);
    }
  }, [autoFit]);

  useLayoutEffect(() => {
    if (!autoFit) {
      setFitScale(1);
      return;
    }

    recalc();
    const timer = window.setTimeout(recalc, 180);

    const viewport = viewportRef.current;
    const ro = viewport ? new ResizeObserver(() => recalc()) : null;
    if (ro && viewport) ro.observe(viewport);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(recalc).catch(() => {});
    }

    return () => {
      window.clearTimeout(timer);
      ro?.disconnect();
    };
  }, [autoFit, fontScale, pageNumber, recalc]);

  const sideClass =
    side === 'left'
      ? 'book-page-left border-r border-stone-200/80'
      : side === 'right'
        ? 'book-page-right'
        : 'bg-[#fdfcf9]';

  const bgTint = tint === 'sky' ? 'bg-[#f4f9fc]' : '';
  const isScaled = autoFit && fitScale < 0.995;

  return (
    <div
      className={`h-full w-full flex flex-col ${sideClass} ${bgTint} select-text`}
    >
      {/* Magazine Running Header */}
      <div className="shrink-0 px-6 sm:px-7 pt-2.5 pb-1.5 flex items-center justify-between border-b border-stone-200/90 text-[10.5px] tracking-[0.14em] uppercase text-stone-400">
        {side === 'left' ? (
          <>
            <span className="font-semibold text-alak-navy/75">2026 ALAK NEWS LETTER</span>
            <span className="truncate ml-2">{runningTitle}</span>
          </>
        ) : (
          <>
            <span className="truncate mr-2">{runningTitle}</span>
            <span className="font-semibold text-alak-navy/75">VOL. 2026 · DEC</span>
          </>
        )}
      </div>

      {/* Page Body */}
      <div
        ref={viewportRef}
        onLoadCapture={autoFit ? recalc : undefined}
        className={`flex-1 min-h-0 px-6 sm:px-7 py-3.5 ${
          autoFit ? 'overflow-hidden' : 'overflow-y-auto book-scroll'
        }`}
      >
        <div
          ref={contentRef}
          style={{
            fontSize: `${Math.round(fontScale * 100)}%`,
            ...(isScaled
              ? {
                  transform: `scale(${fitScale})`,
                  transformOrigin: 'top left',
                  width: `${(100 / fitScale).toFixed(3)}%`,
                }
              : {}),
          }}
        >
          {children}
        </div>
      </div>

      {/* Magazine Running Footer / Folio Number */}
      <div className="shrink-0 px-6 sm:px-7 py-2 border-t border-stone-200/80 flex items-center justify-between text-[10.5px] text-stone-400">
        {side === 'left' ? (
          <>
            <span className="font-display font-semibold text-alak-navy text-xs">
              {String(pageNumber).padStart(2, '0')}
            </span>
            <span>한국응용언어학회 소식지</span>
          </>
        ) : (
          <>
            <span>The Applied Linguistics Association of Korea</span>
            <span className="font-display font-semibold text-alak-navy text-xs">
              {String(pageNumber).padStart(2, '0')}
            </span>
          </>
        )}
      </div>
    </div>
  );
}
