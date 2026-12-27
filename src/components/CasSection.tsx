import { ExternalLink, Mail } from 'lucide-react';
import { CAS_CERTIFICATION } from '../data/issue2026';
import { ChapterHeader } from './ChapterHeader';

export function CasSection() {
  return (
    <section id="cas" className="py-12 sm:py-16 bg-[#f3f8fb]">
      <div className="folio-container space-y-10">
        <ChapterHeader
          chapter="04"
          eyebrow="CAS CERTIFICATION"
          title="ALAK CAS 인증 안내"
          subtitle={CAS_CERTIFICATION.subtitle}
          rightSlot={
            <a
              href={CAS_CERTIFICATION.applyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-alak-blue hover:bg-alak-blue-dark text-white text-sm font-bold transition-colors"
            >
              <span>온라인 인증 신청</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          }
        />

        {/* Intro Brief & Quick Links */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <p className="lg:col-span-8 text-base sm:text-[17px] text-stone-700 leading-[1.85]">
            {CAS_CERTIFICATION.description}
          </p>
          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-x-5 gap-y-2.5 text-sm font-bold">
            <a
              href={CAS_CERTIFICATION.sampleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-alak-navy hover:text-alak-blue underline underline-offset-4"
            >
              인증서 샘플 <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href={CAS_CERTIFICATION.criteriaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-alak-navy hover:text-alak-blue underline underline-offset-4"
            >
              평가 기준 안내 <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href={`mailto:${CAS_CERTIFICATION.contactEmail}`}
              className="inline-flex items-center gap-1.5 text-alak-purple hover:underline underline-offset-4"
            >
              <Mail className="w-3.5 h-3.5" />
              {CAS_CERTIFICATION.contactEmail}
            </a>
          </div>
        </div>

        {/* 3-Step Hairline Editorial Process */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-0 md:divide-x md:divide-stone-300 border-y border-stone-300 py-8 bg-white/80 px-5 sm:px-8">
          {CAS_CERTIFICATION.steps.map((item, idx) => (
            <div
              key={item.step}
              className={`${idx > 0 ? 'md:pl-7' : ''} md:pr-6 space-y-2.5`}
            >
              <p className="font-display text-2xl font-semibold text-alak-blue">
                Step {item.step}
              </p>
              <h3 className="font-serif text-lg font-bold text-alak-navy">
                {item.title}
              </h3>
              <p className="text-sm sm:text-[15px] text-stone-600 leading-[1.75]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Eligibility & Benefits Two-Column Typography */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <div className="space-y-3.5">
            <h3 className="text-sm font-bold tracking-[0.14em] uppercase text-alak-navy border-b border-stone-300 pb-2">
              인증 대상
            </h3>
            <ul className="space-y-2.5 text-sm sm:text-base text-stone-700 leading-relaxed">
              {CAS_CERTIFICATION.eligibility.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="text-alak-blue font-bold mt-0.5">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3.5">
            <h3 className="text-sm font-bold tracking-[0.14em] uppercase text-alak-navy border-b border-stone-300 pb-2">
              인증업체 특전
            </h3>
            <ul className="space-y-2.5 text-sm sm:text-base text-stone-700 leading-relaxed">
              {CAS_CERTIFICATION.benefits.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="text-alak-purple font-bold mt-0.5">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Certified Products Strip */}
        <div className="pt-5 border-t border-stone-300 space-y-4">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-serif text-lg font-bold text-alak-navy">
              공식 CAS 인증 제품 현황
            </h3>
            <a
              href="https://alak.or.kr/cas/certified_institutes"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-bold text-alak-blue hover:underline inline-flex items-center gap-1"
            >
              인증 기관 안내 <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid sm:grid-cols-3 gap-5">
            <a
              href={CAS_CERTIFICATION.aboutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white border-l-4 border-l-alak-blue border border-stone-200 hover:border-alak-blue px-5 py-4 transition-colors"
            >
              <span className="text-xs font-bold text-alak-blue">ABOUT CAS</span>
              <p className="mt-1.5 font-serif text-base font-bold text-alak-navy group-hover:text-alak-blue flex items-center justify-between">
                <span>CAS 인증 안내</span>
                <ExternalLink className="w-4 h-4" />
              </p>
              <p className="text-xs text-stone-500 mt-1">공식 인증 제도 개요 및 신청 절차</p>
            </a>
            <a
              href={CAS_CERTIFICATION.criteriaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white border-l-4 border-l-alak-purple border border-stone-200 hover:border-alak-purple px-5 py-4 transition-colors"
            >
              <span className="text-xs font-bold text-alak-purple">CRITERIA</span>
              <p className="mt-1.5 font-serif text-base font-bold text-alak-navy group-hover:text-alak-purple flex items-center justify-between">
                <span>CAS 인증 기준</span>
                <ExternalLink className="w-4 h-4" />
              </p>
              <p className="text-xs text-stone-500 mt-1">영역별 심사 항목 및 평가 척도</p>
            </a>
            <a
              href={CAS_CERTIFICATION.certifiedInstitutesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white border-l-4 border-l-alak-emerald border border-stone-200 hover:border-alak-emerald px-5 py-4 transition-colors"
            >
              <span className="text-xs font-bold text-alak-emerald-dark">CERTIFIED</span>
              <p className="mt-1.5 font-serif text-base font-bold text-alak-navy group-hover:text-alak-emerald-dark flex items-center justify-between">
                <span>CAS 인증 업체 현황</span>
                <ExternalLink className="w-4 h-4" />
              </p>
              <p className="text-xs text-stone-500 mt-1">공식 인증 제품 및 기관 확인</p>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
