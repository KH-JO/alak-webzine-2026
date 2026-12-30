import { FileEdit } from 'lucide-react';
import {
  ISSUE_META,
  PRESIDENT_ELECT_NOTICE,
  PRESIDENT_GREETING,
} from '../data/issue2026';
import { ChapterHeader } from './ChapterHeader';

export function GreetingSection() {
  return (
    <section id="greeting" className="py-12 sm:py-16 bg-white">
      <div className="folio-container space-y-10">
        <ChapterHeader
          chapter="01"
          eyebrow="PRESIDENT'S LETTER"
          title="회장 인사말"
          subtitle={`${PRESIDENT_GREETING.authorName} · ${PRESIDENT_GREETING.authorTitle}`}
          rightSlot={
            PRESIDENT_GREETING.isDraft ? (
              <div className="inline-flex items-center gap-2 px-3.5 py-2 bg-amber-50 border border-amber-300/80 text-amber-900 text-xs sm:text-[13px] font-medium">
                <FileEdit className="w-4 h-4 shrink-0" />
                <span>{PRESIDENT_GREETING.draftNote}</span>
              </div>
            ) : undefined
          }
        />

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Editorial Column: Photo + Pull Quote */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <figure className="space-y-2.5">
              <div className="bg-gradient-to-b from-[#edf6fb] via-[#e2f0f8] to-[#d5e7f4] border border-stone-200 pt-5 px-4 flex items-end justify-center overflow-hidden">
                <img
                  src={ISSUE_META.presidentPhotoUrl}
                  alt="안경자 제20대 한국응용언어학회 회장"
                  className="w-full max-w-[240px] aspect-[4/5] object-contain object-bottom"
                />
              </div>
              <figcaption className="text-xs sm:text-[13px] text-stone-600 leading-relaxed text-center">
                <strong className="text-alak-navy">안경자 회장</strong> · 제20대 한국응용언어학회 회장 (서울교육대학교)
              </figcaption>
            </figure>

            <blockquote className="border-l-2 border-alak-purple pl-5 py-1">
              <p className="font-serif text-base sm:text-lg text-alak-navy leading-[1.8] break-keep">
                {PRESIDENT_GREETING.pullQuote}
              </p>
            </blockquote>

            <div className="pt-4 border-t border-stone-200 text-sm text-stone-600 leading-relaxed">
              <p className="font-bold text-alak-navy mb-1">한국응용언어학회(ALAK)</p>
              언어 습득·발달, 사회·심리언어학, 언어 기술, 언어 평가 및 정책을
              아우르는 대한민국 대표 학술단체이자 국제응용언어학회(AILA)의 한국
              회원학회입니다.
            </div>
          </div>

          {/* Right Main Editorial Letter & Q&A */}
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-5">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-alak-navy">
                {PRESIDENT_GREETING.salutation}
              </h3>
              {PRESIDENT_GREETING.introParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={`text-stone-700 text-base sm:text-[17px] leading-[1.9] ${
                    idx === 0 ? 'editorial-dropcap' : ''
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Clean Hairline-Divided Magazine Interview Q&A */}
            <div className="divide-y divide-stone-200 border-t border-b border-stone-300">
              {PRESIDENT_GREETING.qaList.map((qa, idx) => (
                <article key={idx} className="py-7 space-y-3.5">
                  <h4 className="font-serif text-lg sm:text-xl font-bold text-alak-navy flex items-baseline gap-2.5 leading-snug">
                    <span className="font-display font-semibold text-alak-purple">
                      Q{idx + 1}.
                    </span>
                    <span>{qa.question}</span>
                  </h4>
                  <div className="space-y-3.5 pl-0 sm:pl-8">
                    {qa.paragraphs.map((p, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-stone-700 text-base sm:text-[17px] leading-[1.9]"
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <div className="text-right pt-2">
              <p className="font-serif text-base sm:text-lg font-bold text-alak-navy">
                2026년 12월 · 한국응용언어학회 제20대 회장 {PRESIDENT_GREETING.authorName} 드림
              </p>
            </div>

            {/* 21st President Elect Official Notice */}
            <div className="bg-[#f4f1fa] border-l-4 border-l-alak-purple border border-alak-purple/20 p-6 sm:p-7 space-y-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-xs font-bold tracking-[0.16em] uppercase text-alak-purple">
                    {PRESIDENT_ELECT_NOTICE.eyebrow}
                  </span>
                  <span className="text-sm font-bold text-alak-navy">
                    {PRESIDENT_ELECT_NOTICE.term}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-bold text-alak-navy">
                  {PRESIDENT_ELECT_NOTICE.title} —{' '}
                  <span className="text-alak-purple">
                    {PRESIDENT_ELECT_NOTICE.presidentElect}
                  </span>
                </h3>
              </div>

              <div className="flex flex-col sm:flex-row gap-5 sm:gap-6 items-center sm:items-start">
                <figure className="w-36 sm:w-40 shrink-0 space-y-1.5">
                  <div className="w-full aspect-square bg-stone-200 border-2 border-white shadow-sm overflow-hidden">
                    <img
                      src={PRESIDENT_ELECT_NOTICE.photoUrl}
                      alt="신정아 제21대 한국응용언어학회 차기 회장 (동국대학교)"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <figcaption className="text-xs font-semibold text-alak-navy text-center">
                    신정아 차기 회장 (동국대)
                  </figcaption>
                </figure>
                <div className="space-y-2.5 text-sm sm:text-base text-stone-700 leading-[1.85] break-keep">
                  {PRESIDENT_ELECT_NOTICE.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
