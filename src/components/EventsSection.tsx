import { ExternalLink, Play, Users, ZoomIn } from 'lucide-react';
import {
  BRIDGE_TALK_2026,
  CONFERENCE_2026,
  SPECIAL_NOTICES_2026,
  WORKSHOPS_2026,
  WORKSHOPS_2026_OVERVIEW,
} from '../data/events2026';
import { ChapterHeader } from './ChapterHeader';
import type { LightboxImage } from './LightboxModal';

interface MediaSectionProps {
  onOpenLightbox: (img: LightboxImage) => void;
}

/* ================= 02. 2026 ALAK INTERNATIONAL CONFERENCE ================= */
export function ConferenceSection({ onOpenLightbox }: MediaSectionProps) {
  return (
    <section id="conference" className="py-12 sm:py-16 bg-[#f8f7f3]">
      <div className="folio-container space-y-12">
        <ChapterHeader
          chapter="02"
          eyebrow="2026 ANNUAL INTERNATIONAL CONFERENCE"
          title="2026 ALAK 국제학술대회"
          subtitle="기조·특별강연 · 에이전틱 AI 사전 워크숍 · 현장 화보 · 사진모음 동영상 3편"
          rightSlot={
            <a
              href={CONFERENCE_2026.links.invitedSpeakers}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-alak-purple hover:bg-alak-purple-dark text-white text-sm font-bold transition-colors"
            >
              <Users className="w-4 h-4" />
              <span>Invited Speakers 소개</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          }
        />

        <article className="space-y-10">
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
                    linkUrl: CONFERENCE_2026.links.programBook,
                    linkLabel: '공식 프로그램북 보기',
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
                  href={CONFERENCE_2026.links.programBook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-alak-purple hover:text-alak-navy underline underline-offset-4"
                >
                  공식 프로그램북 <ExternalLink className="w-3.5 h-3.5" />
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

              {/* Plenary Speakers */}
              <div className="space-y-3">
                <h4 className="text-xs sm:text-[13px] font-bold tracking-[0.16em] uppercase text-alak-purple">
                  INVITED SPEAKERS · PLENARY SPEAKERS · 기조강연
                </h4>
                <div className="divide-y divide-stone-200 border-t border-stone-200">
                  {CONFERENCE_2026.plenarySpeakers.map((speaker) => (
                    <div key={speaker.name} className="py-3.5">
                      <p className="text-base font-bold text-alak-navy">
                        {speaker.name}{' '}
                        <span className="font-normal text-sm text-stone-600">
                          — {speaker.affiliation}
                        </span>
                      </p>
                      <p className="mt-1 font-serif text-sm sm:text-[15px] text-stone-700 leading-relaxed">
                        “{speaker.topic}”
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Featured Speakers (5 Overseas Sister-Society Invited Speakers) */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="text-xs sm:text-[13px] font-bold tracking-[0.15em] uppercase text-alak-purple">
                    FEATURED SPEAKERS · 해외 자매학회 특별강연
                  </h4>
                  <a
                    href={CONFERENCE_2026.links.invitedSpeakers}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-alak-purple hover:underline inline-flex items-center gap-1"
                  >
                    Invited Speakers 소개 <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <div className="divide-y divide-stone-200 border-y border-stone-300">
                  {CONFERENCE_2026.featuredSpeakers.map((speaker) => (
                    <div key={speaker.name} className="py-3">
                      <p className="text-sm sm:text-[15px] font-bold text-alak-navy">
                        {speaker.name}{' '}
                        <span className="font-normal text-stone-600">
                          ({speaker.affiliation})
                        </span>
                      </p>
                      <p className="mt-0.5 font-serif text-sm text-stone-700 leading-relaxed">
                        {speaker.topic}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pre-Conference Workshop Callout */}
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
              <a
                href={CONFERENCE_2026.links.galleryPost}
                target="_blank"
                rel="noopener noreferrer"
                className="text-alak-purple hover:underline inline-flex items-center gap-1 normal-case tracking-normal"
              >
                전체 21장 보기 <ExternalLink className="w-3.5 h-3.5" />
              </a>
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
                      src={photo.thumbUrl}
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

          {/* 3 Conference Photo-Compilation Videos */}
          <div className="pt-4 border-t border-stone-300 space-y-4">
            <p className="text-xs sm:text-[13px] font-bold tracking-[0.14em] uppercase text-alak-purple">
              VIDEO ARCHIVE · 현장 사진모음 동영상 (3편 · 클릭 재생)
            </p>
            <div className="grid sm:grid-cols-3 gap-5">
              {CONFERENCE_2026.videos.map((vid) => (
                <button
                  key={vid.id}
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      url: vid.videoUrl,
                      mediaType: 'video',
                      posterUrl: vid.posterThumbUrl,
                      title: `2026 ALAK ${vid.title}`,
                      caption: vid.subtitle,
                      linkUrl: vid.galleryUrl,
                      linkLabel: vid.galleryLabel,
                    })
                  }
                  className="group text-left bg-white border border-stone-300 hover:border-alak-purple overflow-hidden transition-colors shadow-sm"
                >
                  <div className="relative aspect-[16/10] w-full bg-alak-navy overflow-hidden">
                    <img
                      src={vid.posterThumbUrl}
                      alt={`2026 ALAK ${vid.title} 대표 장면`}
                      loading="lazy"
                      className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="w-11 h-11 rounded-full bg-alak-navy/85 group-hover:bg-alak-purple text-white flex items-center justify-center shadow-lg transition-colors">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </span>
                    </span>
                    <span className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-alak-navy/85 text-white text-[11px] font-bold tracking-wider">
                      {vid.badge}
                    </span>
                  </div>
                  <div className="p-3.5 space-y-1">
                    <p className="font-serif font-bold text-base text-alak-navy group-hover:text-alak-purple">
                      {vid.title}
                    </p>
                    <p className="text-xs sm:text-[13px] text-stone-500">
                      {vid.subtitle}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Official Program Book Callout */}
          <div className="bg-white border-l-4 border-l-alak-navy border border-stone-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4">
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  url: './images/program-book-poster.png',
                  title: '2026 ALAK 국제학술대회 공식 프로그램북 포스터',
                  caption: '기조·특별강연 및 전 분과 발표 일정·초록 수록',
                  linkUrl: CONFERENCE_2026.links.programBook,
                  linkLabel: '프로그램북 열람',
                })
              }
              className="w-28 h-20 shrink-0 overflow-hidden border border-stone-300 bg-white group"
            >
              <img
                src="./images/thumbs/program-book-poster-thumb.jpg"
                alt="2026 ALAK 공식 프로그램북 포스터"
                loading="lazy"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform"
              />
            </button>
            <div className="flex-1 min-w-0 space-y-1">
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-alak-purple">
                OFFICIAL PROGRAM BOOK · 공식 프로그램북
              </p>
              <p className="font-serif text-lg font-bold text-alak-navy">
                2026 국제학술대회 전 분과 발표 일정 및 초록 아카이브
              </p>
            </div>
            <a
              href={CONFERENCE_2026.links.programBook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-alak-navy hover:bg-alak-purple text-white text-sm font-bold shrink-0 transition-colors w-fit"
            >
              <span>프로그램북 열람</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}

/* ================= 03. 2026 ALAK BRIDGE TALK & RESEARCH ETHICS ================= */
export function BridgeTalkSection({ onOpenLightbox }: MediaSectionProps) {
  return (
    <section id="bridgetalk" className="py-12 sm:py-16 bg-white">
      <div className="folio-container space-y-12">
        <ChapterHeader
          chapter="03"
          eyebrow="NEW SCHOLARS FORUM · 2026.01.23"
          title="2026 ALAK Bridge Talk"
          subtitle="신진연구자 멘토링 포럼 및 생성형 AI 연구윤리 가이드"
          rightSlot={
            <a
              href={BRIDGE_TALK_2026.detailUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-bold text-alak-navy hover:text-alak-purple underline underline-offset-4"
            >
              안내 원문 보기 <ExternalLink className="w-3.5 h-3.5" />
            </a>
          }
        />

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
                src={BRIDGE_TALK_2026.posterThumbUrl}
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
            <p className="text-xs sm:text-[13px] font-bold tracking-[0.14em] uppercase text-alak-emerald-dark">
              {BRIDGE_TALK_2026.date} · {BRIDGE_TALK_2026.format}
            </p>

            <div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-alak-navy">
                {BRIDGE_TALK_2026.subtitle}
              </h3>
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
                      title: photo.caption,
                      caption: `${BRIDGE_TALK_2026.date} · ${BRIDGE_TALK_2026.subtitle}`,
                      linkUrl: BRIDGE_TALK_2026.detailUrl,
                      linkLabel: '행사 안내 원문',
                    })
                  }
                  className="group aspect-[16/10] overflow-hidden border border-stone-300 bg-stone-200"
                >
                  <img
                    src={photo.thumbUrl}
                    alt={photo.caption}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </button>
              ))}
            </div>
          </div>
        </article>

        {/* Research Ethics Footnote */}
        {SPECIAL_NOTICES_2026.map((notice) => (
          <div
            key={notice.title}
            className="bg-[#f8f7f3] border-l-4 border-l-alak-emerald border border-stone-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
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

/* ================= 04. 2026 RESEARCH METHOD WORKSHOPS (1–6차) ================= */
export function WorkshopsSection({ onOpenLightbox }: MediaSectionProps) {
  return (
    <section id="workshops" className="py-12 sm:py-16 bg-[#f8f7f3]">
      <div className="folio-container space-y-10">
        <ChapterHeader
          chapter="04"
          eyebrow="WORKSHOP SERIES · 2026.04 – 2026.12"
          title="2026 연구방법론 워크숍"
          subtitle="공식 전체 포스터 및 1–6차 온라인 워크숍 기록"
          rightSlot={
            <a
              href={WORKSHOPS_2026_OVERVIEW.overviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-bold text-alak-navy hover:text-alak-purple underline underline-offset-4"
            >
              <span>워크숍 게시판</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          }
        />

        {/* Official Series Poster + Overview */}
        <div className="bg-white border border-stone-200 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-6">
          <button
            type="button"
            onClick={() =>
              onOpenLightbox({
                url: WORKSHOPS_2026_OVERVIEW.overviewPosterUrl,
                title: '2026 ALAK 연구방법론 온라인 워크숍 공식 포스터',
                caption: WORKSHOPS_2026_OVERVIEW.subtitle,
                linkUrl: WORKSHOPS_2026_OVERVIEW.overviewUrl,
                linkLabel: '전체 공지 보기',
              })
            }
            className="group relative w-32 sm:w-36 aspect-[3/4.2] shrink-0 overflow-hidden border border-stone-300 bg-black shadow-sm"
          >
            <img
              src={WORKSHOPS_2026_OVERVIEW.overviewPosterUrl}
              alt="2026 연구방법론 워크숍 공식 포스터"
              loading="lazy"
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform"
            />
            <span className="absolute bottom-1.5 right-1.5 px-2 py-0.5 bg-white/95 text-alak-purple text-[11px] font-bold inline-flex items-center gap-1">
              <ZoomIn className="w-3 h-3" />
              확대
            </span>
          </button>

          <div className="space-y-2.5 flex-1">
            <p className="text-xs font-bold tracking-[0.14em] uppercase text-alak-blue">
              OFFICIAL SERIES POSTER · {WORKSHOPS_2026_OVERVIEW.subtitle}
            </p>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-alak-navy">
              {WORKSHOPS_2026_OVERVIEW.title}
            </h3>
            <p className="text-sm sm:text-base text-stone-700 leading-[1.85]">
              {WORKSHOPS_2026_OVERVIEW.description}
            </p>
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
                className="group relative aspect-[4/3] w-full bg-white border border-stone-300 overflow-hidden focus:outline-none focus:ring-2 focus:ring-alak-purple"
              >
                <img
                  src={ws.posterUrl}
                  alt={`${ws.round}차 워크숍 포스터`}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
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
      </div>
    </section>
  );
}
