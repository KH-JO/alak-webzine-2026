import { ArrowRight, ArrowUpRight, ZoomIn } from 'lucide-react';
import {
  COVER_FOCUS_ITEMS,
  ISSUE_META,
  NAV_ITEMS,
  YEAR_HIGHLIGHTS,
} from '../data/issue2026';
import type { LightboxImage } from './LightboxModal';

interface HeroCoverProps {
  onNavigate: (pageId: string) => void;
  onOpenLightbox: (img: LightboxImage) => void;
}

export function HeroCover({ onNavigate, onOpenLightbox }: HeroCoverProps) {
  return (
    <section id="cover" className="bg-[#f8f7f3] pt-8 sm:pt-12 pb-14 sm:pb-20">
      <div className="folio-container">
        {/* Top Publication Metadata Line */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-stone-300 text-xs sm:text-sm text-stone-600">
          <span className="font-semibold text-alak-navy tracking-[0.12em] uppercase">
            {ISSUE_META.issueCode} · ONLINE EDITION
          </span>
          <span>
            발행일 {ISSUE_META.issueDate} · 발행 {ISSUE_META.publisher}
          </span>
        </div>

        {/* Harmonious Magazine Masthead — Unified Font Weight & Color */}
        <div className="py-8 sm:py-11 text-center border-b-2 border-alak-navy">
          <p className="text-xs sm:text-[13px] font-semibold tracking-[0.22em] uppercase text-alak-purple mb-2.5">
            THE APPLIED LINGUISTICS ASSOCIATION OF KOREA
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-[0.04em] text-alak-navy leading-tight">
            ALAK NEWS LETTER
          </h1>
          <p className="mt-3 font-serif text-lg sm:text-2xl font-medium text-stone-700">
            2026 한국응용언어학회 소식지 · 2026년 12월호
          </p>
        </div>

        {/* Double-Rule Accent */}
        <div className="h-[3px] border-b border-stone-300" />

        {/* Asymmetric Editorial Cover + Clickable Book Contents Spread */}
        <div className="mt-9 sm:mt-11 grid lg:grid-cols-12 gap-9 lg:gap-11 items-start">
          {/* Left: Cover Story Photography & Headline */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-[13px] font-semibold tracking-[0.12em] uppercase text-stone-500">
              <span className="text-alak-purple">COVER STORY · 2026.09.12</span>
              <span>서울교육대학교 사향융합체육관</span>
            </div>

            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  url: ISSUE_META.heroImageUrl,
                  title: '2026 ALAK International Conference',
                  caption:
                    '2026년 9월 12일 서울교육대학교 사향융합체육관 그랜드홀 · AI 시대의 응용언어학, 초학제적 협력과 혁신',
                  linkUrl:
                    'https://alak.or.kr/bbs/gallery/7c9fe22c-d76e-4849-88fb-d327d52747f8',
                  linkLabel: '공식 갤러리 보기',
                })
              }
              className="group relative block w-full overflow-hidden bg-alak-navy border border-stone-300 focus:outline-none focus:ring-2 focus:ring-alak-purple"
            >
              <div className="bg-[#121a3b] overflow-hidden">
                <img
                  src={ISSUE_META.heroImageUrl}
                  alt="2026 ALAK 국제학술대회 전체 기념사진"
                  className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </div>
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/95 text-alak-navy text-xs font-bold shadow-sm">
                <ZoomIn className="w-3.5 h-3.5 text-alak-purple" />
                <span>사진 크게 보기</span>
              </span>
            </button>

            <div className="space-y-3 pt-1">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-alak-navy leading-snug">
                {ISSUE_META.subtitle}
              </h2>
              <div className="bg-white border-l-4 border-l-alak-navy border border-stone-200 px-4 py-3">
                <dl className="space-y-1.5 text-sm leading-relaxed">
                  {COVER_FOCUS_ITEMS.map((item) => (
                    <div key={item.label} className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-3">
                      <dt className="font-bold text-alak-navy whitespace-nowrap sm:w-24 shrink-0">
                        {item.label}
                      </dt>
                      <dd className="text-stone-700">{item.text}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('greeting')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-alak-navy hover:bg-alak-purple text-white text-sm font-bold transition-colors no-print"
                >
                  <span>01 회장 인사말부터 읽기</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('conference')}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-alak-navy hover:text-alak-purple underline underline-offset-4 no-print"
                >
                  <span>2026 국제학술대회 특집 바로가기</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right: Clickable Book Table of Contents */}
          <aside className="lg:col-span-5 lg:border-l lg:border-stone-300 lg:pl-8">
            <div className="flex items-baseline justify-between pb-3.5 border-b-2 border-alak-navy">
              <h3 className="font-serif text-xl font-bold text-alak-navy">
                이번 호 목차
              </h3>
              <span className="font-display text-xs font-semibold tracking-[0.16em] uppercase text-stone-500">
                IN THIS ISSUE
              </span>
            </div>

            <ol className="divide-y divide-stone-200">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="group w-full text-left flex items-start gap-3.5 py-3.5 transition-colors"
                  >
                    <span className="font-display font-semibold text-base text-alak-purple/80 group-hover:text-alak-purple leading-snug pt-0.5 w-7 shrink-0">
                      {item.chapter}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-serif text-base font-bold text-alak-navy group-hover:text-alak-purple transition-colors">
                          {item.label}
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:text-alak-purple group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
                      </div>
                      <p className="text-[13.5px] text-stone-600 leading-relaxed mt-0.5">
                        {item.teaser}
                      </p>
                    </div>
                  </button>
                </li>
              ))}
            </ol>
          </aside>
        </div>

        {/* Clean Typographic Year-in-Numbers Strip */}
        <div className="mt-12 pt-7 border-t border-stone-300 grid grid-cols-2 lg:grid-cols-4 gap-y-6 lg:divide-x lg:divide-stone-300">
          {YEAR_HIGHLIGHTS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`${idx > 0 ? 'lg:pl-7' : ''} pr-4 space-y-1`}
            >
              <div className="flex items-baseline gap-1">
                <span className="font-display text-3xl sm:text-4xl font-semibold text-alak-navy">
                  {stat.value}
                </span>
                <span className="font-serif text-base font-bold text-alak-purple">
                  {stat.unit}
                </span>
              </div>
              <p className="text-sm sm:text-[15px] font-bold text-alak-navy">
                {stat.label}
              </p>
              <p className="text-xs sm:text-[13px] text-stone-600 leading-snug">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
