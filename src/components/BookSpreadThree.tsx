import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, Mail, MapPin, MessageCircle, Phone, X } from 'lucide-react';
import {
  GALLERY_SPECIMENS,
  PROPRIETOR_PROFILE,
  STUDIO_CONTACT,
  type GallerySpecimen,
} from '../data/studioData';
import { buildWhatsAppOrderUrl } from '../utils/printSpecs';
import { SaikrishnaSeal } from './SaikrishnaSeal';
import { ShubhaDivider, WeddingLeafFrame } from './ShubhaOrnament';

const SpecimenPhotoPlate: React.FC<{ specimen: GallerySpecimen; large?: boolean }> = ({
  specimen,
  large = false,
}) => {
  const heightClass = large ? 'h-52 sm:h-64' : 'h-[78px] sm:h-[106px]';

  return (
    <div className={`relative ${heightClass} w-full overflow-hidden bg-[#1B0917]`}>
      <img
        src={specimen.imagePath}
        alt={specimen.imageAlt}
        referrerPolicy="no-referrer"
        loading="eager"
        className={`h-full w-full object-cover object-center transition-transform duration-200 ${
          large ? '' : 'group-hover:scale-[1.03]'
        }`}
      />
    </div>
  );
};

export const BookPageFive: React.FC = () => {
  const [portraitAvailable, setPortraitAvailable] = useState(
    Boolean(PROPRIETOR_PROFILE.portraitPath)
  );

  const directCallHref = `tel:+91${PROPRIETOR_PROFILE.directPhoneRaw}`;
  const directWhatsAppUrl = buildWhatsAppOrderUrl(
    PROPRIETOR_PROFILE.directPhoneDisplay,
    'Namaskaram Uma Maheshwara Rao garu, I would like to inquire about printing services at Sai Krishna Graphics, Hiramandalam.'
  );

  return (
    <WeddingLeafFrame
      variant="plum"
      side="single"
      runningHeader="Proprietor"
      teluguRunningHeader="వ్యవస్థాపకుల పరిచయం"
      folioNumber="Page 05"
    >
      <div id="proprietor" className="flex h-full flex-col items-center justify-between py-1 text-center">
        <div className="flex flex-col items-center">
          <h2 className="font-editorial text-[clamp(1.1rem,2.3vw,1.4rem)] font-semibold leading-tight">
            <span className="text-gold-foil">{PROPRIETOR_PROFILE.headingPrefix}</span>{' '}
            <em className="font-editorial-italic font-normal text-[#F7E3A8]">
              {PROPRIETOR_PROFILE.headingAccent}
            </em>
          </h2>

          <ShubhaDivider tone="gold" className="my-2" />

          {/* Circular Gold-Framed Portrait */}
          <div className="relative flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-full border-2 border-[#F2C84A]/80 bg-[#1B0917] p-1 shadow-[0_10px_24px_rgba(8,2,8,0.5)]">
            <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full border border-[#D4AF37]/42 bg-[#2B1125]">
              {portraitAvailable ? (
                <img
                  src={PROPRIETOR_PROFILE.portraitPath}
                  alt={`${PROPRIETOR_PROFILE.name}, ${PROPRIETOR_PROFILE.roleTitle}`}
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitAvailable(false)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <SaikrishnaSeal size={84} />
              )}
            </div>
          </div>

          <h3 className="mt-2.5 font-editorial text-lg sm:text-xl font-semibold text-white">
            {PROPRIETOR_PROFILE.name}
          </h3>

          <p className="mt-0.5 font-sans-editorial text-[10px] font-medium tracking-[0.12em] uppercase text-[#F7E3A8]">
            {PROPRIETOR_PROFILE.roleTitle}
          </p>

          <p className="mx-auto mt-2.5 max-w-sm font-sans-editorial text-[12px] sm:text-[13px] leading-relaxed text-[#FAF4EE]/88">
            {PROPRIETOR_PROFILE.bioLead}
            <strong className="font-semibold text-[#F7E3A8]">
              {PROPRIETOR_PROFILE.bioHighlight}
            </strong>
            {PROPRIETOR_PROFILE.bioBody}
          </p>
        </div>

        <div className="w-full">
          <dl className="mx-auto grid w-full max-w-md grid-cols-3 divide-x divide-[#D4AF37]/28 border-y border-[#D4AF37]/34 py-2.5">
            {PROPRIETOR_PROFILE.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center px-1">
                <dt className="order-2 mt-0.5 font-sans-editorial text-[9.5px] font-medium tracking-[0.06em] uppercase text-[#FAF4EE]/80">
                  {stat.label}
                </dt>
                <dd className="order-1 font-editorial text-sm sm:text-base font-semibold tabular-nums text-gold-foil">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-3 flex items-center justify-center gap-2.5">
            <a
              href={directCallHref}
              className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-[4px] border border-[#F2C84A] bg-gradient-to-r from-[#D4AF37] via-[#F2C84A] to-[#C89B2B] px-4 font-sans-editorial text-xs font-semibold text-[#170714] whitespace-nowrap transition-all hover:brightness-105"
            >
              <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Call Directly</span>
            </a>

            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-[4px] border border-[#D4AF37]/55 bg-[#1B0917]/75 px-4 font-sans-editorial text-xs font-medium text-[#F7E3A8] whitespace-nowrap transition-colors hover:border-[#F2C84A] hover:bg-[#2E1128] hover:text-white"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[#F2C84A]" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>

          <div className="mt-3 border-t border-[#D4AF37]/22 pt-2 font-sans-editorial text-[10.5px] sm:text-[11px] text-[#FAF4EE]/80">
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5 tabular-nums">
              <a
                href={`tel:+91${STUDIO_CONTACT.phoneRaw}`}
                className="inline-flex items-center gap-1 hover:text-[#F7E3A8]"
              >
                <Phone className="h-3 w-3 text-[#D4AF37]" aria-hidden="true" />
                <span>{STUDIO_CONTACT.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${STUDIO_CONTACT.emailPrimary}`}
                className="inline-flex items-center gap-1 hover:text-[#F7E3A8]"
              >
                <Mail className="h-3 w-3 text-[#D4AF37]" aria-hidden="true" />
                <span>{STUDIO_CONTACT.emailPrimary}</span>
              </a>
            </div>
            <p className="mt-1 inline-flex items-center justify-center gap-1 text-[10.5px] text-[#FAF4EE]/70">
              <MapPin className="h-3 w-3 shrink-0 text-[#D4AF37]" aria-hidden="true" />
              <span>{STUDIO_CONTACT.addressLine1}, Srikakulam Dist., AP</span>
            </p>
          </div>
        </div>
      </div>
    </WeddingLeafFrame>
  );
};

export const BookPageSix: React.FC<{
  onInquireSpecimen: (specimen: GallerySpecimen) => void;
}> = ({ onInquireSpecimen }) => {
  const [selectedSpecimen, setSelectedSpecimen] = useState<GallerySpecimen | null>(null);

  useEffect(() => {
    if (!selectedSpecimen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedSpecimen(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedSpecimen]);

  return (
    <WeddingLeafFrame
      variant="ivory"
      side="single"
      runningHeader="Print Gallery"
      teluguRunningHeader="మా ముద్రణ నమూనాలు"
      folioNumber="Page 06"
    >
      <div id="gallery">
        <div className="text-center">
          <h2 className="font-editorial text-[clamp(1.08rem,2.2vw,1.3rem)] font-semibold text-[#220D1D]">
            Print &amp; Craft Gallery
          </h2>
          <p className="mt-0.5 font-sans-editorial text-[11px] text-[#5E234E]/85">
            Select any sample below for paper stock and finish details
          </p>
        </div>

        <ShubhaDivider tone="plum" className="my-2" />

        {/* 2x3 Clean Museum-Catalog Gallery Grid — Zero Floating Pill Clutter */}
        <div className="grid grid-cols-2 gap-2">
          {GALLERY_SPECIMENS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedSpecimen(item)}
              data-testid={`gallery-plate-${item.id}`}
              className="group flex flex-col overflow-hidden rounded-[4px] border border-[#D4AF37]/40 bg-[#FFFBF4] text-left transition-colors hover:border-[#8A5A12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E234E]"
            >
              <div className="w-full overflow-hidden border-b border-[#D4AF37]/26">
                <SpecimenPhotoPlate specimen={item} />
              </div>

              <div className="flex flex-1 flex-col justify-between px-2.5 py-1.5">
                <p className="font-sans-editorial text-[9px] font-medium tracking-[0.08em] uppercase text-[#8A5A12]">
                  {item.plateNumber} &middot; {item.category}
                </p>
                <h3 className="mt-0.5 line-clamp-1 font-editorial text-[12px] sm:text-[12.5px] font-semibold leading-snug text-[#220D1D] group-hover:text-[#5E234E]">
                  {item.title}
                </h3>
                <p className="truncate font-telugu text-[9.5px] text-[#7A203E]">
                  {item.teluguSubtitle}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Crisp Ivory & Plum Lightbox Modal (portaled to document.body) */}
      {selectedSpecimen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedSpecimen.title}
            data-testid="gallery-modal"
            onClick={() => setSelectedSpecimen(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#140611]/82 p-4 backdrop-blur-xs"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg overflow-hidden rounded-[6px] border border-[#D4AF37]/55 bg-[#FBF6EE] shadow-[0_28px_70px_rgba(10,2,10,0.68)]"
            >
              <button
                type="button"
                onClick={() => setSelectedSpecimen(null)}
                aria-label="Close sample detail"
                className="absolute right-3 top-3 z-20 inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#D4AF37]/50 bg-[#1B0917]/90 text-[#F7E3A8] transition-colors hover:bg-[#451C3C]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <SpecimenPhotoPlate specimen={selectedSpecimen} large />

              <div className="relative z-10 p-5 sm:p-6 text-[#220D1D]">
                <p className="font-sans-editorial text-[10px] font-semibold tracking-[0.12em] uppercase text-[#8A5A12]">
                  {selectedSpecimen.plateNumber} &middot; {selectedSpecimen.category}
                </p>

                <h3 className="mt-1 font-editorial text-xl font-semibold text-[#220D1D]">
                  {selectedSpecimen.title}
                </h3>

                <p className="mt-2 font-sans-editorial text-xs sm:text-[13px] leading-relaxed text-[#220D1D]/84">
                  {selectedSpecimen.description}
                </p>

                <dl className="mt-4 grid grid-cols-1 gap-3 border-y border-[#D4AF37]/32 py-3 sm:grid-cols-3 font-sans-editorial text-xs">
                  <div>
                    <dt className="text-[9.5px] font-semibold tracking-[0.1em] uppercase text-[#5E234E]">
                      Material
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#220D1D]">{selectedSpecimen.medium}</dd>
                  </div>
                  <div>
                    <dt className="text-[9.5px] font-semibold tracking-[0.1em] uppercase text-[#5E234E]">
                      Finish
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#220D1D]">{selectedSpecimen.finish}</dd>
                  </div>
                  <div>
                    <dt className="text-[9.5px] font-semibold tracking-[0.1em] uppercase text-[#5E234E]">
                      Delivery
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#220D1D]">
                      {selectedSpecimen.turnaround}
                    </dd>
                  </div>
                </dl>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const item = selectedSpecimen;
                      setSelectedSpecimen(null);
                      onInquireSpecimen(item);
                    }}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-[#2B1125] bg-[#2B1125] px-5 font-sans-editorial text-xs font-medium text-[#F7E3A8] transition-colors hover:bg-[#451C3C]"
                  >
                    <span>Ask for a Quote</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedSpecimen(null)}
                    className="min-h-[44px] px-2 font-sans-editorial text-xs font-medium text-[#5E234E] hover:text-[#220D1D]"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </WeddingLeafFrame>
  );
};
