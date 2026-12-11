import React, { useState } from 'react';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/studioData';
import {
  BOOK_CHAPTERS,
  getChapterForPage,
  type BookPageId,
} from '../utils/bookNavigation';
import { buildWhatsAppOrderUrl } from '../utils/printSpecs';

interface NavbarProps {
  currentPage: BookPageId;
  onSelectPage: (page: BookPageId) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onSelectPage }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeChapter = getChapterForPage(currentPage);

  const whatsappUrl = buildWhatsAppOrderUrl(
    STUDIO_CONTACT.whatsappNumber,
    'Namaskaram Saikrishna Graphics & Digital Offset, I would like to inquire about a print or Meeseva order.'
  );

  const handleChapterClick = (targetPage: BookPageId) => {
    setMobileOpen(false);
    onSelectPage(targetPage);
  };

  return (
    <header className="relative z-40 shrink-0 border-b border-[#D4AF37]/30 bg-[#170714]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-[1360px] items-center justify-between gap-4 px-3.5 sm:px-6">
        {/* Zone 1: Official Logo + Editorial Wordmark */}
        <button
          type="button"
          onClick={() => handleChapterClick(0)}
          className="flex min-h-[44px] items-center gap-2.5 whitespace-nowrap shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7E3A8]"
          aria-label="Return to Saikrishna Invitation Book Cover"
        >
          <img
            src={STUDIO_CONTACT.logoPath}
            alt="Saikrishna Graphics Logo"
            width={32}
            height={32}
            referrerPolicy="no-referrer"
            className="h-8 w-8 shrink-0 rounded-full border border-[#D4AF37]/40 object-contain"
          />
          <span className="font-editorial text-[16px] sm:text-[17px] font-semibold tracking-[0.06em] text-[#FAF4EE]">
            {STUDIO_CONTACT.shortName}
          </span>
        </button>

        {/* Zone 2: 5 Clean Single-Line Editorial Chapter Links */}
        <nav aria-label="Book Chapters" className="hidden lg:flex items-center gap-7">
          {BOOK_CHAPTERS.map((chapter) => {
            const isActive = activeChapter.id === chapter.id;
            return (
              <button
                key={chapter.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleChapterClick(chapter.targetPage)}
                className={`relative inline-flex min-h-[44px] items-center font-sans-editorial text-[13.5px] font-medium tracking-[0.01em] transition-colors whitespace-nowrap shrink-0 after:absolute after:bottom-2.5 after:left-0 after:h-[1.5px] after:bg-[#F2C84A] after:transition-all after:duration-150 ${
                  isActive
                    ? 'text-[#F7E3A8] after:w-full'
                    : 'text-[#FAF4EE]/76 hover:text-[#F7E3A8] after:w-0 hover:after:w-full'
                }`}
              >
                {chapter.navLabel}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary WhatsApp Action + Mobile/Tablet Drawer Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex min-h-[38px] items-center gap-1.5 rounded-[4px] border border-[#F2C84A] bg-gradient-to-r from-[#D4AF37] to-[#C89B2B] px-4 font-sans-editorial text-xs font-semibold tracking-[0.02em] text-[#170714] transition-all duration-150 hover:brightness-105 whitespace-nowrap shrink-0"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-[4px] border border-[#D4AF37]/42 bg-[#240D1F]/85 text-[#F7E3A8] transition-colors hover:bg-[#3A1632]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Imperial Plum Overlay Drawer for Mobile & Tablet */}
      {mobileOpen && (
        <div className="lg:hidden absolute inset-x-0 top-full z-50 border-b border-[#D4AF37]/35 bg-[#170714]/98 px-5 pb-5 pt-2 shadow-[0_24px_48px_rgba(6,1,6,0.82)] backdrop-blur-md">
          <nav aria-label="Mobile Book Chapters" className="flex flex-col divide-y divide-[#D4AF37]/16">
            {BOOK_CHAPTERS.map((chapter) => {
              const isActive = activeChapter.id === chapter.id;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => handleChapterClick(chapter.targetPage)}
                  className={`flex min-h-[48px] items-center justify-between gap-3 text-left transition-colors ${
                    isActive
                      ? 'font-semibold text-[#F7E3A8]'
                      : 'text-[#FAF4EE]/84 hover:text-[#F7E3A8]'
                  }`}
                >
                  <span className="font-editorial text-base">{chapter.navLabel}</span>
                  <span className="font-telugu text-xs text-[#F7E3A8]/72">{chapter.teluguTitle}</span>
                </button>
              );
            })}
          </nav>

          <div className="mt-3.5 flex flex-col gap-2.5 border-t border-[#D4AF37]/20 pt-3.5">
            <div className="grid grid-cols-2 gap-2">
              {STUDIO_CONTACT.phones.map((phone) => (
                <a
                  key={phone.raw}
                  href={`tel:+91${phone.raw}`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[4px] border border-[#D4AF37]/45 bg-[#240D1F]/80 font-sans-editorial text-xs font-medium tabular-nums text-[#F7E3A8] hover:bg-[#3A1632]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#F2C84A]" aria-hidden="true" />
                  <span>{phone.raw}</span>
                </a>
              ))}
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[4px] border border-[#F2C84A] bg-gradient-to-r from-[#D4AF37] to-[#C89B2B] font-sans-editorial text-xs font-semibold tracking-[0.04em] text-[#170714] hover:brightness-105"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Message on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
