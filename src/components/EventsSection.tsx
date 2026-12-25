import { ExternalLink, ZoomIn } from 'lucide-react';
import {
  BRIDGE_TALK_2026,
  CONFERENCE_2026,
  SPECIAL_NOTICES_2026,
  WORKSHOPS_2026,
  WORKSHOPS_2026_OVERVIEW,
} from '../data/events2026';
import { ChapterHeader } from './ChapterHeader';
import type { LightboxImage } from './LightboxModal';

interface EventsSectionProps {
  onOpenLightbox: (img: LightboxImage) => void;
}

export function EventsSection({ onOpenLightbox }: EventsSectionProps) {
  return (
    <section id="events" className="py-12 sm:py-16 bg-[#f8f7f3]">
      <div className="folio-container space-y-16">
        <ChapterHeader
          chapter="02"
          eyebrow="2026 ACADEMIC CHRONICLE"
          title="2026 학술 행사 특집"
          subtitle="국제학술대회 · 에이전틱 AI 사전 워크숍 · ALAK Bridge Talk · 연구방법론 워크숍 1–6차"
          rightSlot={
            <p className="text-xs sm:text-sm text-stone-500">
              포스터·사진 클릭 시 고화질 확대
            </p>
          }
        />

        {/* FEATURE 1: 2026 ALAK International Conference */}
        <article className="space-y-8">
          <div className="space-y-2.5">
            <p className="text-xs sm:text-[13px] font-bold tracking-[0.16em] uppercase text-alak-purple">
              FEATURE STORY · 2026.09.11–12 · 서울교육대학교
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-alak-navy leading-snug">
              {CONFERENCE_2026.title}
            </h3>
            <p className="font-serif text-lg sm:text-xl text-alak-blue font-medium">
              “{CONFERENCE_2026.themeKo}”
            </p>
            <p className="text-sm sm:text-[15px] text-stone-500">
              {CONFERENCE_2026.themeEn}
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Poster Frame */}
            <div className="lg:col-span-5 space-y-3.5">
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    url: CONFERENCE_2026.posterUrl,
                    title: CONFERENCE_2026.title,
                    caption: `${CONFERENCE_2026.date} · ${CONFERENCE_2026.venue}`,
                    linkUrl: CONFERENCE_2026.links.programPost,
                    linkLabel: '프로그램 안내 보기',
                  })
                }
                className="group relative block w-full bg-white p-3 border border-stone-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-alak-purple"
              >
                <img
                  src={CONFERENCE_2026.posterUrl}
                  alt="2026 ALAK 국제학술대회 공식 포스터"
                  className="w-full max-h-[480px] object-contain"
                />
                <span className="absolute bottom-5 right-5 inline-flex items-center gap-1.5 px-3 py-1.5 bg-alak-navy/90 text-white text-xs font-semibold">
                  <ZoomIn className="w-3.5 h-3.5" />
                  포스터 확대
                </span>
              </button>

              <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1 text-sm font-bold">
                <a
                  href={CONFERENCE_2026.links.conferenceSite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-alak-navy hover:text-alak-purple underline underline-offset-4"
                >
                  학술대회 공식 사이트 <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={CONFERENCE_2026.links.galleryPost}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-alak-navy hover:text-alak-purple underline underline-offset-4"
                >
                  현장 사진 갤러리 <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={CONFERENCE_2026.links.acknowledgmentPost}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-alak-navy hover:text-alak-purple underline underline-offset-4"
                >
                  감사인사 <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Editorial Details */}
            <div className="lg:col-span-7 space-y-7">
              {/* Fact Sheet Row */}
              <dl className="grid sm:grid-cols-2 gap-4 py-4 border-y border-stone-300 text-sm sm:text-[15px]">
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-stone-500">
                    본 학술대회 일시
                  </dt>
                  <dd className="font-bold text-alak-navy mt-1">
                    {CONFERENCE_2026.date}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-stone-500">
                    개최 장소
                  </dt>
                  <dd className="font-bold text-alak-navy mt-1">
                    {CONFERENCE_2026.venue}
                  </dd>
                </div>
              </dl>

              {/* Plenary Speakers Editorial List */}
              <div className="space-y-3">
                <h4 className="text-xs sm:text-[13px] font-bold tracking-[0.16em] uppercase text-alak-purple">
                  PLENARY SPEAKERS · 기조강연
                </h4>
                <div className="divide-y divide-stone-200 border-t border-stone-200">
                  {CONFERENCE_2026.plenarySpeakers.map((speaker) => (
                    <div key={speaker.name} className="py-4">
                      <p className="text-base font-bold text-alak-navy">
                        {speaker.name}{' '}
                        <span className="font-normal text-sm text-stone-600">
                          — {speaker.affiliation}
                        </span>
                      </p>
                      <p className="mt-1.5 font-serif text-sm sm:text-[15px] text-stone-700 leading-relaxed">
                        “{speaker.topic}”
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pre-Conference Workshop Editorial Callout */}
              <div className="bg-alak-sky/55 border-l-4 border-l-alak-blue border border-stone-200/80 p-5 sm:p-6 space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-xs font-bold tracking-[0.15em] uppercase text-alak-blue">
                    PRE-CONFERENCE WORKSHOP
                  </span>
                  <span className="text-xs sm:text-sm text-stone-700 font-medium">
                    {CONFERENCE_2026.preWorkshop.date} · {CONFERENCE_2026.preWorkshop.venue}
                  </span>
                </div>
                <p className="font-serif text-lg font-bold text-alak-navy">
                  {CONFERENCE_2026.preWorkshop.theme}
                </p>
                <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-alak-blue/15 text-sm">
                  {CONFERENCE_2026.preWorkshop.sessions.map((s) => (
                    <div key={s.speaker} className="space-y-0.5">
                      <p className="text-xs font-bold text-alak-blue">{s.time}</p>
                      <p className="font-bold text-alak-navy">{s.topic}</p>
                      <p className="text-stone-600">{s.speaker}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Photo Essay Strip */}
          <div className="pt-2 space-y-3.5">
            <div className="flex items-center justify-between text-xs sm:text-[13px] font-bold tracking-[0.14em] uppercase text-stone-500">
              <span>PHOTO ESSAY · 2026 국제학술대회 현장</span>
              <span>4 SELECTED FRAMES</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {CONFERENCE_2026.galleryImages.map((photo, idx) => (
                <figure key={idx} className="space-y-2">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenLightbox({
                        url: photo.url,
                        title: '2026 ALAK 국제학술대회 현장',
                        caption: photo.caption,
                        linkUrl: CONFERENCE_2026.links.galleryPost,
                        linkLabel: '홈페이지 갤러리 보기',
                      })
                    }
                    className="group relative block w-full aspect-[4/3] overflow-hidden border border-stone-300 bg-stone-200 focus:outline-none focus:ring-2 focus:ring-alak-purple"
                  >
                    <img
                      src={photo.url}
                      alt={photo.caption}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </button>
                  <figcaption className="text-xs sm:text-[13px] text-stone-600 leading-snug">
                    <span className="font-display font-semibold text-alak-navy mr-1.5">
                      Fig.{idx + 1}
                    </span>
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </article>

        <hr className="border-stone-300" />

        {/* FEATURE 2: 2026 ALAK Bridge Talk */}
        <article className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  url: BRIDGE_TALK_2026.posterUrl,
                  title: BRIDGE_TALK_2026.title,
                  caption: `${BRIDGE_TALK_2026.subtitle} · ${BRIDGE_TALK_2026.date}`,
                  linkUrl: BRIDGE_TALK_2026.detailUrl,
                  linkLabel: '행사 안내 원문 보기',
                })
              }
              className="group relative block w-full bg-white p-3 border border-stone-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-alak-purple"
            >
              <img
                src={BRIDGE_TALK_2026.posterUrl}
                alt="2026 ALAK Bridge Talk 포스터"
                loading="lazy"
                className="w-full max-h-[440px] object-contain"
              />
              <span className="absolute bottom-5 right-5 inline-flex items-center gap-1 px-2.5 py-1 bg-alak-navy/90 text-white text-xs font-semibold">
                <ZoomIn className="w-3.5 h-3.5" />
                확대
              </span>
            </button>
          </div>

          <div className="lg:col-span-8 space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-xs sm:text-[13px] font-bold tracking-[0.14em] uppercase text-alak-emerald-dark">
                NEW SCHOLARS FORUM · {BRIDGE_TALK_2026.date} · {BRIDGE_TALK_2026.format}
              </p>
              <a
                href={BRIDGE_TALK_2026.detailUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-bold text-alak-navy hover:text-alak-purple underline underline-offset-4"
              >
                안내 원문 <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-alak-navy">
                {BRIDGE_TALK_2026.title}
              </h3>
              <p className="mt-1.5 font-serif text-lg text-alak-purple font-bold">
                {BRIDGE_TALK_2026.subtitle}
              </p>
              <p className="mt-3 text-base text-stone-700 leading-[1.85]">
                {BRIDGE_TALK_2026.description}
              </p>
              <p className="mt-2 text-sm text-stone-500">{BRIDGE_TALK_2026.hosts}</p>
            </div>

            <div className="divide-y divide-stone-200 border-y border-stone-300">
              {BRIDGE_TALK_2026.sessions.map((session, idx) => (
                <div
                  key={idx}
                  className="py-4 grid sm:grid-cols-12 gap-2 items-baseline"
                >
                  <div className="sm:col-span-5 text-sm">
                    <span className="font-bold text-alak-navy">{session.mentee}</span>
                    <span className="text-stone-400 mx-1.5">with</span>
                    <span className="font-semibold text-alak-blue">{session.mentor}</span>
                  </div>
                  <p className="sm:col-span-7 text-sm sm:text-[15px] text-stone-700 leading-relaxed">
                    {session.topic}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              {BRIDGE_TALK_2026.photos.map((photo, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      url: photo.url,
                      title: `2026 ALAK Bridge Talk 발표 현장 (${idx + 1}/4)`,
                      caption: `${BRIDGE_TALK_2026.date} · ${BRIDGE_TALK_2026.subtitle}`,
                      linkUrl: BRIDGE_TALK_2026.detailUrl,
                      linkLabel: '행사 안내 원문',
                    })
                  }
                  className="group aspect-[16/10] overflow-hidden border border-stone-300 bg-stone-200"
                >
                  <img
                    src={photo.url}
                    alt={photo.caption}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </button>
              ))}
            </div>
          </div>
        </article>

        <hr className="border-stone-300" />

        {/* FEATURE 3: 2026 Research Method Online Workshops (1차~6차) */}
        <article className="space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <p className="text-xs sm:text-[13px] font-bold tracking-[0.14em] uppercase text-alak-blue">
                WORKSHOP SERIES · {WORKSHOPS_2026_OVERVIEW.subtitle}
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-alak-navy">
                {WORKSHOPS_2026_OVERVIEW.title}
              </h3>
              <p className="text-base text-stone-700 leading-[1.85] pt-1">
                {WORKSHOPS_2026_OVERVIEW.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-5 text-sm font-bold shrink-0">
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    url: WORKSHOPS_2026_OVERVIEW.overviewPosterUrl,
                    title: '2026 ALAK 연구방법론 온라인 워크숍 전체 안내',
                    caption: WORKSHOPS_2026_OVERVIEW.subtitle,
                    linkUrl: WORKSHOPS_2026_OVERVIEW.overviewUrl,
                    linkLabel: '전체 공지 보기',
                  })
                }
                className="inline-flex items-center gap-1.5 text-alak-purple hover:text-alak-navy underline underline-offset-4"
              >
                <ZoomIn className="w-4 h-4" />
                <span>전체 일정 포스터 보기</span>
              </button>
              <a
                href={WORKSHOPS_2026_OVERVIEW.overviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-alak-navy hover:text-alak-purple underline underline-offset-4"
              >
                <span>워크숍 게시판</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
            {WORKSHOPS_2026.map((ws) => (
              <div key={ws.round} className="flex flex-col space-y-3.5">
                <div className="flex items-baseline justify-between pb-2 border-b border-stone-300 text-sm">
                  <span className="font-display font-semibold text-alak-purple">
                    Session 0{ws.round}
                  </span>
                  <span className="text-xs sm:text-[13px] text-stone-600 font-medium">
                    {ws.date}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      url: ws.posterUrl,
                      title: `[${ws.round}차 워크숍] ${ws.title}`,
                      caption: `${ws.date} · ${ws.speaker} (${ws.affiliation})`,
                      linkUrl: ws.detailUrl,
                      linkLabel: '워크숍 상세 보기',
                    })
                  }
                  className="group relative h-60 w-full bg-white p-3 border border-stone-300 flex items-center justify-center overflow-hidden focus:outline-none focus:ring-2 focus:ring-alak-purple"
                >
                  <img
                    src={ws.posterUrl}
                    alt={`${ws.round}차 워크숍 포스터`}
                    loading="lazy"
                    className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-2 right-2 px-2.5 py-1 bg-white/95 border border-stone-300 text-xs font-bold text-alak-navy inline-flex items-center gap-1">
                    <ZoomIn className="w-3 h-3 text-alak-purple" />
                    확대
                  </span>
                </button>

                <div className="space-y-2 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h4 className="font-serif text-base sm:text-lg font-bold text-alak-navy leading-snug">
                      {ws.title}
                    </h4>
                    <p className="text-sm font-bold text-stone-800">
                      {ws.speaker}{' '}
                      <span className="font-normal text-stone-600">
                        ({ws.affiliation})
                      </span>
                    </p>
                    <p className="text-sm text-stone-600 leading-[1.75]">
                      {ws.summary}
                    </p>
                  </div>

                  <div className="pt-2.5 flex items-center justify-between text-xs sm:text-[13px]">
                    <span className="text-stone-500">
                      {ws.keywords.map((k) => `#${k}`).join('  ')}
                    </span>
                    <a
                      href={ws.detailUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-alak-navy hover:text-alak-purple inline-flex items-center gap-1 shrink-0"
                    >
                      상세 <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </article>

        {/* Research Ethics Footnote */}
        {SPECIAL_NOTICES_2026.map((notice) => (
          <div
            key={notice.title}
            className="bg-white border-l-4 border-l-alak-emerald border border-stone-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-1.5">
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-alak-emerald-dark">
                {notice.badge} · {notice.date}
              </p>
              <h4 className="font-serif text-lg font-bold text-alak-navy">
                {notice.title}
              </h4>
              <p className="text-sm sm:text-[15px] text-stone-600 leading-relaxed">
                {notice.description}
              </p>
            </div>
            <a
              href={notice.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-alak-emerald-dark hover:text-alak-navy underline underline-offset-4 shrink-0"
            >
              <span>가이드 열람</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
