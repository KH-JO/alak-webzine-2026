import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { BOARD_20TH } from '../data/board2026';
import { ChapterHeader } from './ChapterHeader';

export function BoardSection() {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [query, setQuery] = useState('');

  const filterTabs = [
    { id: 'all', label: '전체' },
    { id: 'leadership', label: '회장단·총무·재무·감사' },
    { id: 'editorial', label: '편집출판' },
    { id: 'research', label: '학술연구' },
    { id: 'planning', label: '기획조정' },
    { id: 'international', label: '국제협력' },
    { id: 'pr', label: '섭외홍보' },
    { id: 'it', label: '정보기술' },
    { id: 'education', label: '교육연수' },
    { id: 'operations', label: '운영이사' },
  ];

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BOARD_20TH.filter((group) => {
      if (selectedFilter === 'all') return true;
      if (selectedFilter === 'leadership') return group.category === 'leadership';
      return group.id === selectedFilter;
    })
      .map((group) => ({
        ...group,
        members: q
          ? group.members.filter(
              (m) =>
                m.name.toLowerCase().includes(q) ||
                m.affiliation.toLowerCase().includes(q) ||
                (m.subRole?.toLowerCase().includes(q) ?? false) ||
                group.role.toLowerCase().includes(q)
            )
          : group.members,
      }))
      .filter((group) => group.members.length > 0);
  }, [selectedFilter, query]);

  return (
    <section id="board" className="py-12 sm:py-16 bg-white">
      <div className="folio-container space-y-8">
        <ChapterHeader
          chapter="07"
          eyebrow="20TH EXECUTIVE BOARD"
          title="한국응용언어학회 제20대 임원진"
          subtitle="분과별 임원 명단 · 성명 또는 소속으로 빠르게 검색하실 수 있습니다."
          rightSlot={
            <div className="relative w-64 sm:w-72">
              <Search className="w-4 h-4 text-stone-400 absolute left-0 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="임원 성명 · 소속 · 직책 검색"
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
          }
        />

        {/* Minimal Underlined Editorial Filter Bar */}
        <div className="flex flex-wrap gap-x-5 gap-y-2 border-b border-stone-200 pb-2.5 text-sm">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedFilter(tab.id)}
              className={`pb-2 -mb-[11px] border-b-2 transition-colors ${
                selectedFilter === tab.id
                  ? 'border-alak-purple text-alak-purple font-bold'
                  : 'border-transparent text-stone-500 hover:text-alak-navy font-medium'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Classic Academic Directory Table — Generous Readable Inline Typography */}
        <div className="border-t-2 border-b-2 border-alak-navy divide-y divide-stone-200">
          {filteredGroups.map((group) => (
            <div
              key={group.id}
              className="grid md:grid-cols-12 gap-y-2.5 md:gap-x-6 py-5 px-2 sm:px-3 items-baseline hover:bg-[#faf9f5] transition-colors"
            >
              <div className="md:col-span-3 flex items-baseline gap-2">
                <h3 className="font-serif text-base sm:text-[17px] font-bold text-alak-navy">
                  {group.role}
                </h3>
                <span className="text-xs text-stone-400">
                  {group.members.length}명
                </span>
              </div>

              <div className="md:col-span-9 text-[15px] sm:text-base leading-[1.95] text-stone-700">
                {group.members.map((member, idx) => (
                  <span key={`${member.name}-${idx}`} className="inline">
                    {member.subRole && (
                      <span className="font-bold text-alak-purple mr-1 text-sm">
                        [{member.subRole}]
                      </span>
                    )}
                    <span className="font-bold text-alak-navy">{member.name}</span>
                    <span className="text-stone-500 text-sm">
                      ({member.affiliation})
                    </span>
                    {idx < group.members.length - 1 && (
                      <span className="mx-2.5 text-stone-300 select-none">·</span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          ))}

          {filteredGroups.length === 0 && (
            <div className="py-12 text-center text-base text-stone-500">
              검색 조건과 일치하는 임원 정보가 없습니다.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
