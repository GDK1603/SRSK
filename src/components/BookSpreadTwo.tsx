import React, { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, Search } from 'lucide-react';
import {
  MEESEVA_SERVICES,
  PRESS_CHRONOLOGY,
  STUDIO_CONTACT,
  WEDDING_FOLIOS,
  type MeesevaCategory,
} from '../data/studioData';
import { buildWhatsAppOrderUrl, filterMeesevaServices } from '../utils/printSpecs';
import {
  ShubhaDivider,
  WeddingCardMotif,
  WeddingCornerFlourish,
  WeddingLeafFrame,
} from './ShubhaOrnament';

const MEESEVA_TABS: { id: MeesevaCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'revenue', label: 'Revenue' },
  { id: 'land', label: 'Land' },
  { id: 'utility', label: 'Bills & PAN' },
];

export const BookPageThree: React.FC<{
  onRequestWeddingQuote: (folioLabel: string, stockName: string) => void;
}> = ({ onRequestWeddingQuote }) => {
  const [selectedFolioId, setSelectedFolioId] = useState(WEDDING_FOLIOS[0].id);
  const [openStep, setOpenStep] = useState<string>('');

  const folio =
    WEDDING_FOLIOS.find((item) => item.id === selectedFolioId) ?? WEDDING_FOLIOS[0];

  const isDarkFolio = folio.id === 'imperial-plum-foil';

  return (
    <WeddingLeafFrame
      variant="ivory"
      side="single"
      runningHeader="Wedding Cards"
      teluguRunningHeader="శుభలేఖల ప్రదర్శన"
      folioNumber="Page 03"
    >
      <div className="flex h-full flex-col justify-between">
        <div>
          <div className="text-center">
            <h2 className="font-editorial text-[clamp(1.08rem,2.2vw,1.3rem)] font-semibold text-[#220D1D]">
              Wedding &amp; Event Cards
            </h2>
            <p className="mt-0.5 font-sans-editorial text-[11px] text-[#5E234E]/85">
              Modern and custom die-cut cards designed and printed to order
            </p>
          </div>

          {/* Paper Stock Selector */}
          <div
            role="tablist"
            aria-label="Preview wedding card paper stocks"
            className="mt-2 flex flex-wrap items-center justify-center gap-1 border-y border-[#D4AF37]/34 py-1.5"
          >
            {WEDDING_FOLIOS.map((item) => {
              const isSelected = item.id === folio.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedFolioId(item.id)}
                  className={`min-h-[30px] rounded-[3px] border px-2.5 font-sans-editorial text-[11px] font-medium transition-colors whitespace-nowrap ${
                    isSelected
                      ? 'border-[#2B1125] bg-[#2B1125] text-[#F7E3A8]'
                      : 'border-[#D4AF37]/42 bg-[#FFFBF4] text-[#220D1D] hover:border-[#8A5A12]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Tactile Stationery Specimen Preview */}
          <div className="mt-2 rounded-[4px] border border-[#D4AF37]/38 bg-[#EFE3D7]/80 p-2.5">
            <div
              data-testid="wedding-card-preview"
              className={`relative mx-auto max-w-sm rounded-[3px] border ${folio.borderClass} ${folio.surfaceClass} ${folio.textClass} px-4 py-3 text-center shadow-[0_8px_20px_rgba(34,13,29,0.16)] transition-colors duration-200`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 rounded-[1px] border border-[#D4AF37]/45"
              />
              <WeddingCornerFlourish
                position="tl"
                tone={isDarkFolio ? 'gold' : 'plum'}
                className="!h-4 !w-4 !left-1.5 !top-1.5"
              />
              <WeddingCornerFlourish
                position="tr"
                tone={isDarkFolio ? 'gold' : 'plum'}
                className="!h-4 !w-4 !right-1.5 !top-1.5"
              />
              <WeddingCornerFlourish
                position="bl"
                tone={isDarkFolio ? 'gold' : 'plum'}
                className="!h-4 !w-4 !left-1.5 !bottom-1.5"
              />
              <WeddingCornerFlourish
                position="br"
                tone={isDarkFolio ? 'gold' : 'plum'}
                className="!h-4 !w-4 !right-1.5 !bottom-1.5"
              />

              <div className="relative z-10 flex flex-col items-center">
                <WeddingCardMotif
                  tone={isDarkFolio ? 'gold' : 'plum'}
                  className="!h-11 !w-11 sm:!h-12 sm:!w-12"
                />

                <ShubhaDivider
                  tone={isDarkFolio ? 'gold' : 'plum'}
                  className="my-1.5"
                />

                <p className="font-editorial text-[14px] sm:text-[15px] font-semibold tracking-[0.02em]">
                  {folio.englishTitle}
                </p>

                <p className={`mt-0.5 font-editorial-italic text-xs ${folio.accentClass}`}>
                  {folio.finish}
                </p>

                <p className="mt-1 font-sans-editorial text-[9.5px] font-medium tracking-[0.1em] uppercase tabular-nums opacity-78">
                  {folio.stockName} &middot; {folio.gsm}
                </p>
              </div>
            </div>

            {/* Clean Delivery Turnaround Strip */}
            <dl
              data-testid="card-delivery-timelines"
              className="mx-auto mt-2 grid max-w-sm grid-cols-2 divide-x divide-[#D4AF37]/38 rounded-[3px] border border-[#D4AF37]/42 bg-[#FFFBF4] text-center"
            >
              <div className="px-2 py-1.5">
                <dt className="font-sans-editorial text-[9px] font-semibold tracking-[0.1em] uppercase text-[#5E234E]">
                  Standard Cards
                </dt>
                <dd className="mt-0.5 font-editorial text-[13px] font-semibold text-[#220D1D]">
                  1 Day Delivery
                </dd>
              </div>
              <div className="px-2 py-1.5">
                <dt className="font-sans-editorial text-[9px] font-semibold tracking-[0.1em] uppercase text-[#5E234E]">
                  Premium Cards
                </dt>
                <dd className="mt-0.5 font-editorial text-[13px] font-semibold text-[#220D1D]">
                  2–3 Days Delivery
                </dd>
              </div>
            </dl>
          </div>

          {/* 3-Step Order Flow */}
          <div className="mt-2 border-t border-[#D4AF37]/30">
            {PRESS_CHRONOLOGY.map((milestone) => {
              const isExpanded = openStep === milestone.step;
              return (
                <div key={milestone.step} className="border-b border-[#D4AF37]/24">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => setOpenStep(isExpanded ? '' : milestone.step)}
                    className="flex min-h-[34px] w-full items-center justify-between gap-2 py-1 text-left transition-colors hover:text-[#5E234E]"
                  >
                    <div className="flex items-baseline gap-2 min-w-0">
                      <span className="font-sans-editorial text-[10px] font-semibold tabular-nums text-[#8A5A12]">
                        {milestone.step}
                      </span>
                      <span className="truncate font-editorial text-[13px] font-semibold text-[#220D1D]">
                        {milestone.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="hidden sm:inline font-sans-editorial text-[10px] text-[#5E234E]/75">
                        {milestone.timing}
                      </span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 text-[#5E234E] transition-transform duration-150 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                  {isExpanded && (
                    <p className="pb-2 pl-6 pr-2 font-sans-editorial text-[11px] leading-relaxed text-[#220D1D]/82">
                      {milestone.detail}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="pt-2 text-center">
          <button
            type="button"
            onClick={() => onRequestWeddingQuote(folio.label, `${folio.stockName} (${folio.gsm})`)}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-[4px] border border-[#2B1125] bg-[#2B1125] px-4 font-sans-editorial text-[11px] font-medium tracking-[0.04em] text-[#F7E3A8] transition-colors hover:bg-[#451C3C] whitespace-nowrap"
          >
            <span>Request Card Quote</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </WeddingLeafFrame>
  );
};

export const BookPageFour: React.FC = () => {
  const [category, setCategory] = useState<MeesevaCategory>('all');
  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string>('');

  const filteredMeeseva = useMemo(
    () => filterMeesevaServices(MEESEVA_SERVICES, query, category),
    [query, category]
  );

  return (
    <WeddingLeafFrame
      variant="ivory"
      side="single"
      runningHeader="Meeseva Center"
      teluguRunningHeader="అధికారిక మీసేవ కేంద్రం"
      folioNumber="Page 04"
    >
      <div>
        <div className="text-center">
          <h2 className="font-editorial text-[clamp(1.08rem,2.2vw,1.3rem)] font-semibold text-[#220D1D]">
            Authorized Meeseva Center
          </h2>
          <p className="mt-0.5 font-telugu text-xs text-[#7A203E]">
            ఆదాయ, కుల, నివాస, అడంగల్ &amp; 1B సేవలు · హిరమండలం
          </p>
        </div>

        {/* Category Filter + Search */}
        <div className="mt-2 space-y-2 border-y border-[#D4AF37]/32 py-2">
          <div
            role="tablist"
            aria-label="Filter Meeseva services"
            className="flex flex-wrap items-center justify-center gap-1"
          >
            {MEESEVA_TABS.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(tab.id)}
                  className={`min-h-[30px] rounded-[3px] px-2.5 font-sans-editorial text-[11px] font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#2B1125] text-[#F7E3A8]'
                      : 'text-[#220D1D]/78 hover:bg-[#EFE3D7] hover:text-[#220D1D]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative">
            <label htmlFor="meeseva-search" className="sr-only">
              Search Meeseva services in English or Telugu
            </label>
            <Search
              className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#5E234E]/60"
              aria-hidden="true"
            />
            <input
              id="meeseva-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Adangal, Income, PAN, ఆదాయ..."
              className="w-full min-h-[36px] rounded-[4px] border border-[#D4AF37]/42 bg-[#FFFBF4] py-1 pl-8 pr-3 font-sans-editorial text-xs text-[#220D1D] placeholder:text-[#220D1D]/46 focus:border-[#5E234E] focus:outline-none"
            />
          </div>
        </div>

        {/* Expandable Document Checklist */}
        <div className="mt-2.5 rounded-[4px] border border-[#D4AF37]/38 bg-[#FFFBF4]">
          {filteredMeeseva.length === 0 ? (
            <div className="px-4 py-6 text-center">
              <p className="font-editorial text-base font-semibold text-[#220D1D]">
                No service matching &ldquo;{query}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('all');
                }}
                className="mt-2.5 min-h-[36px] rounded-[4px] border border-[#2B1125] px-3.5 font-sans-editorial text-[11px] font-medium text-[#2B1125] hover:bg-[#2B1125] hover:text-[#F7E3A8]"
              >
                Reset Search
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#D4AF37]/24">
              {filteredMeeseva.map((item) => {
                const isOpen = expandedId === item.id;
                const waLink = buildWhatsAppOrderUrl(
                  STUDIO_CONTACT.whatsappNumber,
                  `Namaskaram Saikrishna Meeseva Center, I need assistance with ${item.title} (${item.teluguTitle}).`
                );

                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setExpandedId(isOpen ? '' : item.id)}
                      className="flex min-h-[46px] w-full items-center justify-between gap-2 px-3 py-1.5 text-left transition-colors hover:bg-[#F5ECE0]/70"
                    >
                      <div className="min-w-0">
                        <span className="block truncate font-editorial text-[13.5px] font-semibold leading-snug text-[#220D1D]">
                          {item.title}
                        </span>
                        <span className="block truncate font-telugu text-[10.5px] leading-tight text-[#7A203E]">
                          {item.teluguTitle} &middot;{' '}
                          <span className="font-sans-editorial text-[10px] text-[#220D1D]/68">
                            {item.turnaround}
                          </span>
                        </span>
                      </div>
                      <ChevronDown
                        className={`h-3.5 w-3.5 shrink-0 text-[#5E234E] transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div className="border-t border-[#D4AF37]/24 bg-[#F5ECE0]/85 px-3 py-2.5">
                        <h4 className="font-sans-editorial text-[9.5px] font-semibold tracking-[0.12em] uppercase text-[#451C3C]">
                          Documents to Bring
                        </h4>
                        <ul className="mt-1.5 space-y-1 font-sans-editorial text-[11px] text-[#220D1D]">
                          {item.documents.map((doc) => (
                            <li key={doc} className="flex items-start gap-2">
                              <span
                                aria-hidden="true"
                                className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#8A5A12]"
                              />
                              <span>{doc}</span>
                            </li>
                          ))}
                        </ul>
                        <a
                          href={waLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2.5 inline-flex min-h-[34px] items-center gap-1.5 rounded-[4px] border border-[#2B1125] bg-[#2B1125] px-3 font-sans-editorial text-[10.5px] font-medium text-[#F7E3A8] transition-colors hover:bg-[#451C3C]"
                        >
                          <span>Ask on WhatsApp</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </WeddingLeafFrame>
  );
};
