import { useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  Mail,
  Search,
  X,
} from 'lucide-react';
import { MEMBERSHIP_INFO } from '../data/issue2026';
import { NEW_MEMBERS_2026 } from '../data/newMembers2026';

interface NewMembersSectionProps {
  onNotify: (msg: string) => void;
}

const INITIAL_VISIBLE = 60;

export function NewMembersSection({ onNotify }: NewMembersSectionProps) {
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(true);
  const [copied, setCopied] = useState(false);

  const filteredMembers = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return NEW_MEMBERS_2026;
    return NEW_MEMBERS_2026.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.affiliation.toLowerCase().includes(q)
    );
  }, [query]);

  const displayedMembers =
    query.trim() || expanded
      ? filteredMembers
      : filteredMembers.slice(0, INITIAL_VISIBLE);

  const handleCopyAccount = async () => {
    const text = `${MEMBERSHIP_INFO.bankName} ${MEMBERSHIP_INFO.accountNumber} (${MEMBERSHIP_INFO.accountHolder})`;
    try {
      await navigator.clipboard.writeText(MEMBERSHIP_INFO.accountNumber);
      setCopied(true);
      onNotify(`계좌번호(${text})가 복사되었습니다.`);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      onNotify(`계좌번호: ${text}`);
    }
  };

  return (
    <section id="new-members" className="py-12 sm:py-16 bg-[#f8f7f3]">
      <div className="folio-container space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-stone-300">
          <div>
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-alak-purple">
              07 · WELCOME NEW MEMBERS
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-alak-navy mt-1">
              2026 ALAK 신입회원 소개 ({NEW_MEMBERS_2026.length}명)
            </h3>
            <p className="text-sm sm:text-base text-stone-600 mt-1">
              2026년 한국응용언어학회에 새로 합류한 {NEW_MEMBERS_2026.length}명의 회원을 진심으로 환영합니다.
            </p>
          </div>
          <div className="relative w-64 sm:w-72">
            <Search className="w-4 h-4 text-stone-400 absolute left-0 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="이름·소속 검색 (예: 서울교대)"
              className="w-full pl-6 pr-6 py-1.5 bg-transparent border-b border-stone-400 text-sm focus:outline-none focus:border-alak-purple"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-0 top-1/2 -translate-y-1/2 text-stone-400 hover:text-alak-navy"
                aria-label="검색어 지우기"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Clean Borderless Print-Magazine Typographic Roster */}
        <div className="space-y-6">
          <div className="flex items-baseline justify-between text-sm text-stone-600">
            <span>
              {query.trim()
                ? `검색 결과 ${filteredMembers.length}명`
                : `총 ${NEW_MEMBERS_2026.length}명 · 가나다순 및 영문 성명순`}
            </span>
            {!query.trim() && (
              <span className="hidden sm:inline text-xs text-stone-500">
                이름(소속) — 복수 소속인 경우 병기
              </span>
            )}
          </div>

          {displayedMembers.length > 0 ? (
            <div className="bg-white border-y-2 border-alak-navy px-5 sm:px-8 py-8">
              <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-7 gap-y-3.5">
                {displayedMembers.map((member) => {
                  const isWideName = member.name.length > 18;
                  return (
                    <li
                      key={member.id}
                      className={`text-[15px] sm:text-base leading-snug flex flex-wrap items-baseline gap-x-1.5 ${
                        isWideName ? 'sm:col-span-2 whitespace-nowrap' : ''
                      }`}
                    >
                      <span className="font-bold text-alak-navy">{member.name}</span>
                      <span className="text-[13.5px] sm:text-sm text-stone-500">
                        ({member.affiliation})
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : (
            <div className="py-12 text-center bg-white border-y border-stone-300">
              <p className="text-base text-stone-600">
                &ldquo;{query}&rdquo;와 일치하는 신입회원이 없습니다.
              </p>
            </div>
          )}

          {!query.trim() && filteredMembers.length > INITIAL_VISIBLE && (
            <div className="text-center no-print">
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 border border-alak-navy bg-white text-alak-navy hover:bg-alak-navy hover:text-white text-sm font-bold transition-colors"
              >
                {expanded ? (
                  <>
                    <span>간략히 보기</span>
                    <ChevronUp className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    <span>
                      신입회원 전체 {NEW_MEMBERS_2026.length}명 모두 보기
                    </span>
                    <ChevronDown className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Calm Editorial Membership & Annual Dues Callout */}
        <div className="bg-white border-t-4 border-t-alak-navy border border-stone-300 p-6 sm:p-8">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-alak-purple">
                MEMBERSHIP &amp; ANNUAL DUES
              </p>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-alak-navy">
                회원가입 및 연회비 납부 안내
              </h3>
              <p className="text-sm sm:text-base text-stone-600 leading-[1.85]">
                {MEMBERSHIP_INFO.description}
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-1.5 pt-2 text-sm">
                {MEMBERSHIP_INFO.annualFees.map((item) => (
                  <span key={item.label} className="text-stone-600">
                    {item.label}{' '}
                    <strong className="text-alak-navy">{item.fee}</strong>
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-stone-200 lg:pl-8 space-y-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
                  연회비 납부 계좌
                </p>
                <div className="mt-2 flex items-center justify-between gap-2 pb-3 border-b border-stone-200">
                  <div>
                    <p className="text-base sm:text-lg font-extrabold text-alak-navy tracking-wide">
                      {MEMBERSHIP_INFO.bankName} {MEMBERSHIP_INFO.accountNumber}
                    </p>
                    <p className="text-sm text-stone-500 mt-0.5">
                      예금주: {MEMBERSHIP_INFO.accountHolder}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyAccount}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-stone-300 hover:border-alak-purple text-alak-navy hover:text-alak-purple text-xs sm:text-sm font-bold transition-colors shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-alak-emerald" />
                        <span>복사됨</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>복사</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-sm font-bold">
                <a
                  href={MEMBERSHIP_INFO.joinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-alak-navy hover:bg-alak-purple text-white transition-colors"
                >
                  <span>회원가입 바로가기</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${MEMBERSHIP_INFO.email}`}
                  className="inline-flex items-center gap-1.5 text-alak-navy hover:text-alak-purple underline underline-offset-4"
                >
                  <Mail className="w-4 h-4" />
                  <span>{MEMBERSHIP_INFO.email}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
