import type { ReactNode } from 'react';

interface ChapterHeaderProps {
  chapter: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  rightSlot?: ReactNode;
}

export function ChapterHeader({
  chapter,
  eyebrow,
  title,
  subtitle,
  rightSlot,
}: ChapterHeaderProps) {
  return (
    <div className="pb-6 border-b border-stone-300">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex items-baseline gap-4 sm:gap-5">
          <span
            className="font-display text-3xl sm:text-5xl font-semibold text-alak-purple/75 leading-none select-none tracking-tight"
            aria-hidden="true"
          >
            {chapter}
          </span>
          <div>
            <p className="chapter-eyebrow">{eyebrow}</p>
            <h2 className="chapter-title mt-1.5">{title}</h2>
            {subtitle && (
              <p className="mt-2 text-sm sm:text-[15px] text-stone-600 leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>
        </div>
        {rightSlot && <div className="shrink-0">{rightSlot}</div>}
      </div>
    </div>
  );
}
