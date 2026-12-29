import { useState } from 'react';
import {
  Archive,
  BookOpen,
  ChevronDown,
  ExternalLink,
  Menu,
  Printer,
  Share2,
  X,
} from 'lucide-react';
import { ISSUE_META, NAV_ITEMS } from '../data/issue2026';

interface HeaderProps {
  activePage: string;
  pageIndex: number;
  totalPages: number;
  onNavigate: (pageId: string) => void;
  onSwitchToEbookMode: () => void;
  onShare: () => void;
}

export function Header({
  activePage,
  pageIndex,
  totalPages,
  onNavigate,
  onSwitchToEbookMode,
  onShare,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [archiveOpen, setArchiveOpen] = useState(false);

  const progress = ((pageIndex + 1) / totalPages) * 100;

  const handleNavClick = (pageId: string) => {
    setMobileOpen(false);
    onNavigate(pageId);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#faf9f5]/95 backdrop-blur-md border-b border-stone-300/90 no-print">
      {/* Page Progress Indicator Line */}
      <div className="h-[2px] w-full bg-stone-200">
        <div
          className="h-full bg-gradient-to-r from-alak-navy via-alak-purple to-alak-blue transition-[width] duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 gap-2">
          {/* Editorial Folio Brand Mark */}
          <button
            type="button"
            onClick={() => handleNavClick('cover')}
            className="flex items-center gap-2 shrink-0 text-left"
          >
            <img
              src={ISSUE_META.logoUrl}
              alt="ALAK"
              className="h-6 sm:h-7 w-auto object-contain"
            />
            <span className="hidden sm:inline-flex items-baseline gap-1 pl-2 border-l border-stone-300">
              <span className="font-sans font-bold text-xs 2xl:text-sm text-alak-navy tracking-tight whitespace-nowrap">
                2026 ALAK NEWS LETTER
              </span>
            </span>
          </button>

          {/* Desktop Page Navigation (10 Chapters — Compact fit at 1440px) */}
          <nav
            className="hidden xl:flex items-center gap-2 2xl:gap-3 min-w-0"
            aria-label="웹진 페이지 이동"
          >
            <button
              type="button"
              onClick={() => handleNavClick('cover')}
              className={`relative py-5 text-[12px] 2xl:text-[12.5px] whitespace-nowrap shrink-0 transition-colors ${
                activePage === 'cover'
                  ? 'text-alak-navy font-bold'
                  : 'text-stone-500 hover:text-alak-navy font-medium'
              }`}
            >
              표지
              {activePage === 'cover' && (
                <span className="absolute bottom-0 inset-x-0 h-[2px] bg-alak-purple" />
              )}
            </button>

            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-5 text-[12px] 2xl:text-[12.5px] whitespace-nowrap shrink-0 transition-colors flex items-baseline gap-0.5 ${
                    isActive
                      ? 'text-alak-navy font-bold'
                      : 'text-stone-500 hover:text-alak-navy font-medium'
                  }`}
                >
                  <span
                    className={`font-display text-[11px] ${
                      isActive
                        ? 'text-alak-purple font-semibold'
                        : 'text-stone-400'
                    }`}
                  >
                    {item.chapter}
                  </span>
                  <span>{item.shortLabel}</span>
                  {isActive && (
                    <span className="absolute bottom-0 inset-x-0 h-[2px] bg-alak-purple" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Utility Controls */}
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onSwitchToEbookMode}
              className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-1.5 border border-alak-purple bg-alak-purple-soft text-alak-purple hover:bg-alak-purple hover:text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0"
              title="책 넘김 이북 모드로 전환"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>이북 모드</span>
            </button>

            <span className="hidden md:inline-block xl:hidden text-xs font-semibold text-stone-500 pr-1">
              {pageIndex + 1} / {totalPages}
            </span>

            {/* Archive Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setArchiveOpen((v) => !v)}
                className="inline-flex items-center gap-0.5 px-1.5 py-1.5 text-xs font-semibold text-alak-navy hover:text-alak-purple transition-colors"
                title="지난 호 보기"
              >
                <Archive className="w-3.5 h-3.5" />
                <span className="hidden 2xl:inline">2026.12</span>
                <ChevronDown className="w-3 h-3" />
              </button>

              {archiveOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setArchiveOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 w-64 bg-white border border-stone-300 shadow-editorial py-1.5 z-20">
                    <div className="px-4 py-2 border-b border-stone-200">
                      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-stone-400">
                        ISSUE ARCHIVE
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setArchiveOpen(false);
                        handleNavClick('cover');
                      }}
                      className="w-full flex items-center justify-between px-4 py-2.5 text-left text-[13px] font-bold text-alak-purple bg-alak-purple-soft/50"
                    >
                      <span>2026년 12월호 (현재 웹진)</span>
                      <span>●</span>
                    </button>
                    <a
                      href={ISSUE_META.newsletterBoardUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setArchiveOpen(false)}
                      className="w-full flex items-center justify-between px-4 py-2.5 text-left text-[13px] font-medium text-stone-600 hover:bg-stone-50 hover:text-alak-navy"
                    >
                      <span>2025년 뉴스레터 보기</span>
                      <ExternalLink className="w-3.5 h-3.5 text-stone-400" />
                    </a>
                    <a
                      href={ISSUE_META.officialSite}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setArchiveOpen(false)}
                      className="w-full flex items-center justify-between px-4 py-2.5 text-left text-[13px] font-medium text-stone-600 hover:bg-stone-50 hover:text-alak-navy border-t border-stone-100"
                    >
                      <span>ALAK 공식 홈페이지</span>
                      <ExternalLink className="w-3.5 h-3.5 text-stone-400" />
                    </a>
                  </div>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={onShare}
              className="p-2 text-stone-600 hover:text-alak-purple transition-colors"
              title="현재 페이지 링크 복사"
              aria-label="현재 페이지 링크 복사"
            >
              <Share2 className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold border border-alak-navy text-alak-navy hover:bg-alak-navy hover:text-white transition-colors whitespace-nowrap shrink-0"
              title="전체 호 PDF 저장 / 인쇄"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>전체 인쇄</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="xl:hidden p-2 text-alak-navy hover:text-alak-purple transition-colors"
              aria-label="목차 열기"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Table of Contents Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-stone-300 bg-[#faf9f5] shadow-lg">
          <div className="folio-container py-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-stone-400 mb-3">
              TABLE OF CONTENTS · 페이지 이동
            </p>
            <div className="divide-y divide-stone-200 border-y border-stone-200">
              <button
                type="button"
                onClick={() => handleNavClick('cover')}
                className={`w-full flex items-baseline justify-between py-3 text-left text-[15px] ${
                  activePage === 'cover'
                    ? 'text-alak-purple font-bold'
                    : 'text-alak-navy font-medium hover:text-alak-purple'
                }`}
              >
                <span className="flex items-baseline gap-3">
                  <span className="font-display text-xs text-alak-purple font-semibold w-5">
                    00
                  </span>
                  <span className="font-serif font-bold">표지 · 전체 목차</span>
                </span>
                <span className="text-xs text-stone-400">→</span>
              </button>

              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-baseline justify-between py-3 text-left text-[15px] ${
                    activePage === item.id
                      ? 'text-alak-purple font-bold'
                      : 'text-alak-navy font-medium hover:text-alak-purple'
                  }`}
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-display text-xs text-alak-purple font-semibold w-5">
                      {item.chapter}
                    </span>
                    <span className="font-serif font-bold">{item.label}</span>
                  </span>
                  <span className="text-xs text-stone-400">→</span>
                </button>
              ))}
            </div>
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  window.print();
                }}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 text-sm font-bold bg-alak-navy text-white"
              >
                <Printer className="w-4 h-4" />
                <span>전체 PDF 인쇄</span>
              </button>
              <a
                href={ISSUE_META.officialSite}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 text-sm font-bold border border-stone-300 bg-white text-alak-navy"
              >
                <span>학회 홈페이지</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
