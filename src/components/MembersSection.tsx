import { ExternalLink, PlusCircle, ZoomIn } from 'lucide-react';
import {
  FEATURED_MEMBER_BOOKS,
  ISSUE_META,
  MEMBER_UPDATES,
} from '../data/issue2026';
import { ChapterHeader } from './ChapterHeader';
import type { LightboxImage } from './LightboxModal';

interface MembersSectionProps {
  onOpenLightbox: (img: LightboxImage) => void;
}

export function MembersSection({ onOpenLightbox }: MembersSectionProps) {
  return (
    <section id="members" className="py-12 sm:py-16 bg-white">
      <div className="folio-container space-y-14">
        <ChapterHeader
          chapter="05"
          eyebrow="BOOKS & PEOPLE"
          title="회원 신간 · 학회 현장"
          subtitle="2026년 회원 여러분의 저술 성과와 학술 교류 현장을 기록합니다."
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

        {/* 2. Wide Editorial Group Portrait */}
        <figure className="space-y-2.5">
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
            className="group relative block w-full overflow-hidden border border-stone-300 bg-alak-navy focus:outline-none focus:ring-2 focus:ring-alak-purple"
          >
            <img
              src={ISSUE_META.groupBannerUrl}
              alt="2026 ALAK 국제학술대회 전체 기념사진"
              loading="lazy"
              className="w-full max-h-[360px] object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/95 text-alak-navy text-xs font-bold shadow-sm">
              <ZoomIn className="w-3.5 h-3.5 text-alak-purple" />
              <span>단체사진 크게 보기</span>
            </span>
          </button>
          <figcaption className="flex flex-wrap items-center justify-between gap-2 text-sm text-stone-600">
            <span>
              <strong className="text-alak-navy">2026 ALAK International Conference</strong>{' '}
              참가자 전체 기념사진 (2026.09.12 · 서울교육대학교)
            </span>
            <a
              href="https://alak.or.kr/bbs/gallery/7c9fe22c-d76e-4849-88fb-d327d52747f8"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-alak-purple hover:underline inline-flex items-center gap-1"
            >
              전체 22장 갤러리 보기 <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </figcaption>
        </figure>

        {/* 3. Member Updates & Field Notes */}
        <div className="space-y-6">
          <h3 className="text-sm font-bold tracking-[0.14em] uppercase text-stone-600 border-b border-stone-300 pb-2.5">
            FIELD NOTES &amp; MEMBER UPDATES · 회원 동정 및 현장 소식
          </h3>
          <div className="grid md:grid-cols-3 gap-7">
            {MEMBER_UPDATES.map((item) => (
              <article key={item.id} className="flex flex-col space-y-3.5">
                {item.imageUrl ? (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenLightbox({
                        url: item.imageUrl!,
                        title: item.name,
                        caption: item.headline,
                        linkUrl: item.linkUrl,
                        linkLabel: item.linkLabel ?? '갤러리 원문 보기',
                      })
                    }
                    className="group relative block w-full aspect-[16/10] overflow-hidden border border-stone-300 bg-stone-100 focus:outline-none focus:ring-2 focus:ring-alak-purple"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.headline}
                      loading="lazy"
                      className={`w-full h-full object-cover ${
                        item.imagePosition === 'top' ? 'object-top' : 'object-center'
                      } transition-transform duration-500 group-hover:scale-105`}
                    />
                  </button>
                ) : (
                  <div className="aspect-[16/10] border border-dashed border-stone-300 bg-[#f8f7f3] flex flex-col items-center justify-center p-5 text-center">
                    <PlusCircle className="w-7 h-7 text-alak-purple/50 mb-1.5" />
                    <span className="text-xs font-bold text-alak-purple">
                      {item.category}
                    </span>
                  </div>
                )}

                <div className="space-y-2 flex-1">
                  <div className="flex items-center justify-between text-xs text-stone-500">
                    <span className="font-bold text-alak-purple">
                      {item.category} · {item.affiliation}
                    </span>
                    {item.date && <span>{item.date}</span>}
                  </div>
                  <h4 className="font-serif text-lg font-bold text-alak-navy leading-snug">
                    {item.headline}
                  </h4>
                  <p className="text-sm sm:text-[15px] text-stone-600 leading-[1.75]">
                    {item.description}
                  </p>
                </div>

                {item.linkUrl && (
                  <a
                    href={item.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-bold text-alak-navy hover:text-alak-purple underline underline-offset-4 w-fit"
                  >
                    {item.linkLabel ?? '자세히 보기'} <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
