import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Mail, Phone } from 'lucide-react';
import {
  HERITAGE_METRICS,
  STUDIO_CONTACT,
  STUDIO_SERVICES,
  type ServiceCategory,
  type StudioService,
} from '../data/studioData';
import type { BookPageId } from '../utils/bookNavigation';
import { buildWhatsAppOrderUrl } from '../utils/printSpecs';
import { SaikrishnaSeal } from './SaikrishnaSeal';
import { ShubhaDivider, WeddingLeafFrame } from './ShubhaOrnament';

const CATEGORY_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'press', label: 'Print & Flex' },
  { id: 'ceremonial', label: 'Cards & Frames' },
  { id: 'citizen', label: 'Meeseva & Docs' },
];

export const BookPageOne: React.FC<{ onTurnToPage: (page: BookPageId) => void }> = ({
  onTurnToPage,
}) => {
  return (
    <WeddingLeafFrame
      variant="ivory"
      side="single"
      runningHeader="About · Est. 2004"
      teluguRunningHeader="శ్రీరస్తు · శుభమస్తు"
      folioNumber="Page 01"
    >
      <div className="flex h-full flex-col items-center justify-between py-1 text-center">
        <div className="flex flex-col items-center">
          <p className="font-telugu text-xs sm:text-[13px] text-[#7A203E]">
            శ్రీ గణేశాయ నమః &middot; సుస్వాగతం
          </p>

          <h1 className="mt-1.5 font-editorial text-[clamp(1.15rem,2.4vw,1.55rem)] font-semibold leading-tight text-[#220D1D] [text-wrap:balance]">
            Saikrishna Graphics &amp; Digital Offset
          </h1>

          <p className="mt-1 font-telugu text-xs sm:text-[13.5px] text-[#5E234E]">
            {STUDIO_CONTACT.teluguBrand}
          </p>

          <ShubhaDivider tone="plum" className="my-2.5" />

          <div className="sm:hidden">
            <SaikrishnaSeal size={60} />
          </div>
          <div className="hidden sm:block">
            <SaikrishnaSeal size={84} />
          </div>

          <p className="mt-2.5 max-w-sm font-sans-editorial text-[12px] sm:text-[13px] leading-relaxed text-[#220D1D]/84">
            A family-run printing studio and authorized Meeseva counter on Main Road, Hiramandalam —
            trusted for wedding cards, offset print, signage, and framing since 2004.
          </p>
        </div>

        {/* 4 Concise Studio Facts */}
        <dl className="my-2 grid w-full grid-cols-2 divide-x divide-y divide-[#D4AF37]/30 rounded-[4px] border border-[#D4AF37]/40 bg-[#FFFBF4] text-left">
          {HERITAGE_METRICS.map((metric) => (
            <div key={metric.value} className="px-2.5 py-2 sm:px-3 sm:py-2.5">
              <dt className="sr-only">{metric.label}</dt>
              <dd className="font-editorial text-[12.5px] sm:text-[13.5px] font-semibold tabular-nums text-[#451C3C]">
                {metric.value}
              </dd>
              <p className="mt-0.5 font-sans-editorial text-[10px] sm:text-[11px] leading-snug text-[#220D1D]/80">
                {metric.label}
              </p>
            </div>
          ))}
        </dl>

        {/* Actions & Direct Contact */}
        <div className="flex w-full flex-col items-center gap-2">
          <div className="flex w-full flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => onTurnToPage(3)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[4px] border border-[#2B1125] bg-[#2B1125] px-4 font-sans-editorial text-[11px] font-medium tracking-[0.04em] text-[#F7E3A8] transition-colors hover:bg-[#451C3C] whitespace-nowrap"
            >
              <span>Wedding Cards</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onTurnToPage(7)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[4px] border border-[#D4AF37]/65 bg-[#FFFBF4] px-4 font-sans-editorial text-[11px] font-medium tracking-[0.04em] text-[#451C3C] transition-colors hover:border-[#451C3C] hover:bg-[#F5ECE0] whitespace-nowrap"
            >
              <span>Order or Quote</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-2 font-sans-editorial text-[10.5px] sm:text-[11px] tabular-nums text-[#220D1D]/78">
            <a
              href={`tel:+91${STUDIO_CONTACT.phoneRaw}`}
              className="inline-flex items-center gap-1 hover:text-[#5E234E]"
            >
              <Phone className="h-3 w-3 text-[#8A5A12]" aria-hidden="true" />
              <span>{STUDIO_CONTACT.phoneDisplay}</span>
            </a>
            <span aria-hidden="true" className="text-[#D4AF37]">&middot;</span>
            <a
              href={`tel:+91${STUDIO_CONTACT.phoneSecondaryRaw}`}
              className="hover:text-[#5E234E]"
            >
              {STUDIO_CONTACT.phoneSecondaryDisplay}
            </a>
            <span aria-hidden="true" className="hidden sm:inline text-[#D4AF37]">&middot;</span>
            <a
              href={`mailto:${STUDIO_CONTACT.emailPrimary}`}
              className="hidden sm:inline-flex items-center gap-1 hover:text-[#5E234E]"
            >
              <Mail className="h-3 w-3 text-[#8A5A12]" aria-hidden="true" />
              <span>{STUDIO_CONTACT.emailPrimary}</span>
            </a>
          </div>
        </div>
      </div>
    </WeddingLeafFrame>
  );
};

export const BookPageTwo: React.FC<{
  onSelectServiceForQuote: (service: StudioService) => void;
}> = ({ onSelectServiceForQuote }) => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');

  const visibleServices =
    activeCategory === 'all'
      ? STUDIO_SERVICES
      : STUDIO_SERVICES.filter((s) => s.category === activeCategory);

  return (
    <WeddingLeafFrame
      variant="ivory"
      side="single"
      runningHeader="Services"
      teluguRunningHeader="మా ముద్రణ సేవలు"
      folioNumber="Page 02"
    >
      <div>
        <div className="text-center">
          <h2 className="font-editorial text-[clamp(1.08rem,2.2vw,1.3rem)] font-semibold text-[#220D1D]">
            Printing &amp; Citizen Services
          </h2>
        </div>

        {/* Clean Editorial Segmented Filter Bar */}
        <div className="mt-2 flex items-center justify-center border-y border-[#D4AF37]/34 py-1.5">
          <div
            role="tablist"
            aria-label="Filter studio services"
            className="flex flex-wrap items-center justify-center gap-1"
          >
            {CATEGORY_TABS.map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`min-h-[30px] rounded-[3px] px-2.5 font-sans-editorial text-[11px] font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#2B1125] text-[#F7E3A8]'
                      : 'text-[#220D1D]/80 hover:bg-[#EFE3D7] hover:text-[#220D1D]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Crisp 2-Column Services Grid */}
        <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {visibleServices.map((service) => {
            const waHref = buildWhatsAppOrderUrl(
              STUDIO_CONTACT.whatsappNumber,
              `Namaskaram Saikrishna Graphics, I would like a quote for ${service.title} (${service.teluguLabel}).`
            );

            return (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-[4px] border border-[#D4AF37]/38 bg-[#FFFBF4] px-3 py-2.5 transition-colors hover:border-[#8A5A12]"
              >
                <div>
                  <p className="font-sans-editorial text-[9.5px] font-medium tracking-[0.08em] uppercase text-[#7D4F0C]">
                    {service.number} &middot; {service.categoryLabel}
                  </p>

                  <h3 className="mt-0.5 truncate font-editorial text-[13.5px] font-semibold leading-snug text-[#220D1D]">
                    {service.title}
                  </h3>
                  <p className="truncate font-telugu text-[10.5px] leading-tight text-[#7A203E]">
                    {service.teluguLabel}
                  </p>
                  <p className="mt-1 line-clamp-2 font-sans-editorial text-[10.5px] leading-relaxed text-[#220D1D]/80">
                    {service.summary}
                  </p>
                </div>

                <div className="mt-2 border-t border-[#D4AF37]/24 pt-1.5">
                  <p className="truncate font-sans-editorial text-[10px] font-medium text-[#220D1D]">
                    {service.turnaround}
                  </p>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectServiceForQuote(service)}
                      className="font-sans-editorial text-[10.5px] font-semibold text-[#451C3C] underline decoration-[#D4AF37] underline-offset-4 hover:text-[#7D4F0C]"
                    >
                      Request Quote
                    </button>
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 font-sans-editorial text-[10.5px] font-medium text-[#5E234E] hover:text-[#220D1D]"
                    >
                      <span>WhatsApp</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </WeddingLeafFrame>
  );
};
