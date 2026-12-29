import { ExternalLink, ZoomIn } from 'lucide-react';
import { FEATURED_MEMBER_BOOKS } from '../data/issue2026';
import { NEW_MEMBERS_2026 } from '../data/newMembers2026';
import { ChapterHeader } from './ChapterHeader';
import type { LightboxImage } from './LightboxModal';

interface MembersSectionProps {
  onOpenLightbox: (img: LightboxImage) => void;
}

export function MembersSection({ onOpenLightbox }: MembersSectionProps) {
  return (
    <section id="members" className="py-12 sm:py-16 bg-white">
      <div className="folio-container space-y-12">
        <ChapterHeader
          chapter="07"
          eyebrow="MEMBER NEWS · BOOKS & NEW MEMBERS"
          title="회원 소식"
          subtitle={`회원 신간 2권 · 2026 신입회원 ${NEW_MEMBERS_2026.length}명 소개 및 회원가입 안내`}
        />

        {/* 1. Magazine Book Review Feature Spreads (2 Books with Real Covers) */}
        <div className="divide-y divide-stone-200 border-b border-stone-200">
          {FEATURED_MEMBER_BOOKS.map((book, idx) => (
            <article
              key={book.title}
              className={`grid lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
                idx === 0 ? 'pb-12' : 'py-12'
              }`}
            >
              {/* Real Book Cover Plate */}
              <div className="lg:col-span-4 bg-[#f8f7f3] border border-stone-200 p-7 flex flex-col items-center justify-center">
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
                  className="group relative block w-48 sm:w-52 bg-white p-1.5 border border-stone-300 shadow-editorial focus:outline-none focus:ring-2 focus:ring-alak-purple"
                >
                  <img
                    src={book.coverUrl}
                    alt={`${book.title} 표지`}
                    className="w-full aspect-[3/4.2] object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 bg-white/95 text-alak-navy text-xs font-bold shadow-sm">
                    <ZoomIn className="w-3.5 h-3.5 text-alak-purple" />
                    확대
                  </span>
                </button>
                <p className="mt-4 text-xs font-semibold text-stone-500 text-center">
                  {book.publisherOrPlatform}
                </p>
              </div>

              {/* Book Review Editorial Copy */}
              <div className="lg:col-span-8 space-y-4">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="text-xs font-bold tracking-[0.16em] uppercase text-alak-purple">
                    NEW BOOK SPOTLIGHT 0{idx + 1}
                  </span>
                  <span className="text-stone-300">|</span>
                  <span className="text-sm sm:text-[15px] font-bold text-alak-navy">
                    {book.author}{' '}
                    <span className="font-normal text-stone-600">
                      ({book.affiliation})
                    </span>
                  </span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-alak-navy leading-snug">
                  『{book.title}』 출간
                </h3>

                <div className="space-y-3.5 text-base sm:text-[17px] text-stone-700 leading-[1.9]">
                  {book.summaryParagraphs.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>

                <p className="text-sm text-stone-500 pt-1">
                  {book.keywords.map((kw) => `#${kw}`).join('   ')}
                </p>

                <div className="flex flex-wrap items-center gap-5 pt-4 border-t border-stone-200 text-sm font-bold">
                  <a
                    href={book.primaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-alak-navy hover:bg-alak-purple text-white transition-colors"
                  >
                    <span>{book.primaryLabel}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
