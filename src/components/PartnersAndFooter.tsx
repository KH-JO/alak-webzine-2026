import { ArrowUp, ExternalLink, Mail, MapPin } from 'lucide-react';
import {
  CONTACT_LIST,
  ISSUE_META,
  NEW_HOMEPAGE_NOTICE,
  OVERSEAS_EXCHANGES_2026,
  SPONSORSHIP_NOTE,
} from '../data/issue2026';
import {
  INTERNATIONAL_AFFILIATES,
  NATIONAL_AFFILIATES,
  SPONSORS_2026,
  type OrganizationItem,
} from '../data/organizations';
import { ChapterHeader } from './ChapterHeader';

function LogoWallGroup({
  titleEn,
  titleKo,
  items,
  columnsClass,
  hideCount = false,
}: {
  titleEn: string;
  titleKo: string;
  items: OrganizationItem[];
  columnsClass: string;
  hideCount?: boolean;
}) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2.5 border-b border-stone-300">
        <div className="flex items-baseline gap-3">
          <h3 className="font-serif text-lg sm:text-xl font-bold text-alak-navy">
            {titleKo}
          </h3>
          <span className="font-display text-sm text-stone-500">{titleEn}</span>
        </div>
        {!hideCount && (
          <span className="text-sm text-stone-500">{items.length}개 기관</span>
        )}
      </div>

      <div className={`grid ${columnsClass} gap-3.5 sm:gap-4`}>
        {items.map((org) => (
          <a
            key={org.name}
            href={org.url}
            target="_blank"
            rel="noopener noreferrer"
            title={`${org.name} 공식 홈페이지로 이동`}
            className="group bg-white border border-stone-200/90 hover:border-alak-purple/50 hover:shadow-card px-4 py-4 flex flex-col items-center justify-between gap-3 transition-all"
          >
            <div className="h-12 sm:h-14 w-full flex items-center justify-center">
              <img
                src={org.logoUrl}
                alt={`${org.name} 로고`}
                loading="lazy"
                className="max-h-full max-w-[155px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <p className="text-xs font-medium text-stone-600 group-hover:text-alak-navy text-center leading-tight line-clamp-1">
              {org.code ? `${org.code} · ${org.name}` : org.name}
            </p>
          </a>
        ))}
      </div>
    </div>
  );
}

export function PartnersSection() {
  return (
    <section id="partners" className="py-12 sm:py-16 bg-[#f8f7f3]">
      <div className="folio-container space-y-12">
        <ChapterHeader
          chapter="08"
          eyebrow="AFFILIATIONS & SPONSORS"
          title="자매학회 및 후원기관"
          subtitle="한국응용언어학회와 함께 학문적 연대와 발전을 이끌어 주시는 국내외 자매학회 및 후원기관입니다."
          rightSlot={
            <a
              href="https://alak.or.kr/about/affiliations_sponsors"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-bold text-alak-purple hover:underline underline-offset-4"
            >
              학회 공식 안내 <ExternalLink className="w-3.5 h-3.5" />
            </a>
          }
        />

        {/* Overseas Sister-Society Exchanges */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2.5 border-b border-stone-300">
            <div className="flex items-baseline gap-3">
              <h3 className="font-serif text-lg sm:text-xl font-bold text-alak-navy">
                해외 자매학회 학술대회 초청 교류
              </h3>
              <span className="font-display text-sm text-stone-500">
                International Academic Exchange
              </span>
            </div>
            <span className="text-sm text-stone-500">
              {OVERSEAS_EXCHANGES_2026.length}건
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {OVERSEAS_EXCHANGES_2026.map((ex, idx) => (
              <article
                key={ex.id}
                className="bg-white border border-stone-200 p-5 space-y-2.5"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display font-semibold text-sm text-alak-purple">
                    0{idx + 1} · {ex.date}
                  </span>
                  {ex.isUpcoming && (
                    <span className="px-2 py-0.5 bg-alak-purple/10 text-alak-purple text-xs font-bold">
                      2027 예정
                    </span>
                  )}
                </div>
                <h4 className="font-serif text-base sm:text-lg font-bold text-alak-navy">
                  {ex.eventTitle}
                </h4>
                <p className="text-sm font-bold text-stone-800">{ex.delegate}</p>
                <p className="text-sm text-stone-600">
                  {ex.venue} · {ex.organization}
                </p>
                {ex.theme && (
                  <p className="text-xs sm:text-sm text-stone-500 italic">
                    Theme: {ex.theme}
                  </p>
                )}
                {ex.photos && ex.photos.length > 0 && (
                  <div className="grid grid-cols-3 gap-2 pt-2">
                    {ex.photos.map((photoUrl, pIdx) => (
                      <img
                        key={pIdx}
                        src={photoUrl}
                        alt={`${ex.eventTitle} 사진 ${pIdx + 1}`}
                        loading="lazy"
                        className="w-full aspect-[4/3] object-cover border border-stone-200"
                      />
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>

        <LogoWallGroup
          titleKo="국내 자매학회"
          titleEn="Affiliated National Organizations"
          items={NATIONAL_AFFILIATES}
          columnsClass="grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
        />

        <LogoWallGroup
          titleKo="해외 자매학회"
          titleEn="Affiliated International Organizations"
          items={INTERNATIONAL_AFFILIATES}
          columnsClass="grid-cols-2 sm:grid-cols-3 lg:grid-cols-6"
        />

        <LogoWallGroup
          titleKo="후원 및 협력기관"
          titleEn="Sponsors & Academic Partners"
          items={SPONSORS_2026}
          columnsClass="grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
          hideCount
        />

        <div className="bg-white border-l-4 border-l-alak-purple border border-stone-200 p-5 text-sm sm:text-base text-stone-700">
          <strong className="text-alak-navy">후원 안내:</strong> {SPONSORSHIP_NOTE}
          (문의:{' '}
          <a
            href="mailto:alaksecretary@gmail.com"
            className="font-bold text-alak-purple underline underline-offset-4"
          >
            alaksecretary@gmail.com
          </a>
          ).
        </div>

        <div className="bg-white border-t-4 border-t-alak-emerald border border-stone-200 p-6 sm:p-8 space-y-5">
          <div className="space-y-2">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-alak-emerald-dark">
              {NEW_HOMEPAGE_NOTICE.eyebrow}
            </p>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-alak-navy">
              {NEW_HOMEPAGE_NOTICE.title}
            </h3>
            <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
              {NEW_HOMEPAGE_NOTICE.description}
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            <figure className="space-y-2">
              <div className="border border-stone-300 bg-white overflow-hidden">
                <div className="px-3 py-1.5 bg-stone-100 border-b border-stone-200 text-xs font-mono text-stone-500">
                  https://alak.or.kr
                </div>
                <img
                  src="./images/alak-new-homepage.jpg"
                  alt="2026 ALAK 공식 홈페이지 개편 화면"
                  loading="lazy"
                  className="w-full aspect-[16/11] object-contain bg-white p-1"
                />
              </div>
              <figcaption className="text-xs font-semibold text-alak-navy text-center">
                ① ALAK 신규 메인 홈페이지
              </figcaption>
            </figure>

            <figure className="space-y-2">
              <div className="border border-stone-300 bg-white overflow-hidden">
                <div className="px-3 py-1.5 bg-stone-100 border-b border-stone-200 text-xs font-mono text-stone-500">
                  https://alak.joss.co.kr
                </div>
                <img
                  src="./images/alak-new-joss.jpg"
                  alt="2026 ALAK 온라인 논문투고시스템 JOSS 화면"
                  loading="lazy"
                  className="w-full aspect-[16/11] object-contain bg-white p-1"
                />
              </div>
              <figcaption className="text-xs font-semibold text-alak-navy text-center">
                ② 온라인 논문투고시스템 (JOSS)
              </figcaption>
            </figure>
          </div>
          <div className="flex flex-wrap gap-5 pt-1 text-sm font-bold">
            {NEW_HOMEPAGE_NOTICE.links.map((item) => (
              <a
                key={item.label}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-alak-navy hover:text-alak-purple underline underline-offset-4"
              >
                {item.label} <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface ColophonFooterProps {
  onGoCover: () => void;
}

export function ColophonFooter({ onGoCover }: ColophonFooterProps) {
  return (
    <footer className="bg-[#f2f1ec] border-t-4 border-t-alak-navy text-stone-700">
      <div className="folio-container py-12 sm:py-14">
        <div className="grid lg:grid-cols-12 gap-10">
          {/* Magazine Colophon */}
          <div className="lg:col-span-5 space-y-4">
            <img
              src={ISSUE_META.logoUrl}
              alt="한국응용언어학회 ALAK"
              className="h-8 w-auto object-contain"
            />
            <div className="text-sm text-stone-600 leading-relaxed space-y-1">
              <p className="font-serif font-bold text-alak-navy">
                {ISSUE_META.titleKo} ({ISSUE_META.issueCode})
              </p>
              <p>
                발행일 {ISSUE_META.issueDate} · 발행기관 {ISSUE_META.publisher}
              </p>
              <p className="flex items-start gap-1.5 text-sm text-stone-500 pt-1">
                <MapPin className="w-4 h-4 text-alak-navy shrink-0 mt-0.5" />
                <span>{ISSUE_META.address}</span>
              </p>
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1 text-sm font-bold">
              <a
                href={ISSUE_META.officialSite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-alak-navy hover:text-alak-purple underline underline-offset-4"
              >
                ALAK 공식 홈페이지 <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={ISSUE_META.submissionSite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-alak-navy hover:text-alak-purple underline underline-offset-4"
              >
                온라인논문투고시스템 <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={ISSUE_META.journalSite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-alak-navy hover:text-alak-purple underline underline-offset-4"
              >
                학술지 홈페이지 <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={ISSUE_META.newsletterBoardUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-alak-purple hover:underline underline-offset-4"
              >
                2025년 뉴스레터 보기 <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Contact Us */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="font-display font-semibold text-lg text-alak-navy border-b border-stone-300 pb-2">
              Contact Us
            </h3>
            <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-4 text-sm">
              {CONTACT_LIST.map((contact) => (
                <div key={contact.email} className="space-y-0.5">
                  <dt className="text-stone-500 font-medium">{contact.role}</dt>
                  <dd>
                    <a
                      href={`mailto:${contact.email}`}
                      className="inline-flex items-center gap-1.5 text-[15px] font-bold text-alak-navy hover:text-alak-purple"
                    >
                      <Mail className="w-4 h-4 shrink-0" />
                      <span>{contact.email}</span>
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-10 pt-5 border-t border-stone-300 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-stone-500">
          <p>
            © 2026 The Applied Linguistics Association of Korea (ALAK). All rights
            reserved.
          </p>
          <button
            type="button"
            onClick={onGoCover}
            className="inline-flex items-center gap-1 font-bold text-alak-navy hover:text-alak-purple no-print"
          >
            <span>표지로 돌아가기</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
