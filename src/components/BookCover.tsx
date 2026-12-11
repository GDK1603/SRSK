import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, BookOpen, Phone } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/studioData';
import { COVER_TURN_DURATION_MS } from '../utils/bookNavigation';
import { SaikrishnaSeal } from './SaikrishnaSeal';
import { ShubhaDivider, WeddingCornerFlourish } from './ShubhaOrnament';

interface BookCoverProps {
  onOpenBook: () => void;
  showWelcomeLeafOnce: boolean;
  onWelcomeLeafShown: () => void;
}

export const BookCover: React.FC<BookCoverProps> = ({
  onOpenBook,
  showWelcomeLeafOnce,
  onWelcomeLeafShown,
}) => {
  const [phase, setPhase] = useState<'entering' | 'resting' | 'opening' | 'welcome'>('entering');
  const openingRef = useRef(false);
  const coverTurnSettledRef = useRef(false);
  const enteredBookRef = useRef(false);
  const timerRef = useRef<number | null>(null);
  const welcomeTimerRef = useRef<number | null>(null);

  const finishIntoBook = useCallback(() => {
    if (enteredBookRef.current) return;
    enteredBookRef.current = true;
    if (welcomeTimerRef.current) window.clearTimeout(welcomeTimerRef.current);
    onOpenBook();
  }, [onOpenBook]);

  const settleCoverTurn = useCallback(() => {
    if (coverTurnSettledRef.current) return;
    coverTurnSettledRef.current = true;
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (showWelcomeLeafOnce) {
      onWelcomeLeafShown();
      setPhase('welcome');
    } else {
      finishIntoBook();
    }
  }, [finishIntoBook, onWelcomeLeafShown, showWelcomeLeafOnce]);

  const triggerCoverTurn = useCallback(() => {
    if (openingRef.current) return;
    openingRef.current = true;
    coverTurnSettledRef.current = false;
    setPhase('opening');

    timerRef.current = window.setTimeout(() => {
      settleCoverTurn();
    }, COVER_TURN_DURATION_MS + 120);
  }, [settleCoverTurn]);

  useEffect(() => {
    if (phase !== 'welcome') return;
    welcomeTimerRef.current = window.setTimeout(() => {
      finishIntoBook();
    }, 3600);

    return () => {
      if (welcomeTimerRef.current) window.clearTimeout(welcomeTimerRef.current);
    };
  }, [phase, finishIntoBook]);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setPhase('resting');
    });
    return () => {
      cancelAnimationFrame(raf);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      if (welcomeTimerRef.current) window.clearTimeout(welcomeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === ' ') {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === 'BUTTON' || tag === 'A') return;
        e.preventDefault();
        if (phase === 'welcome') {
          finishIntoBook();
        } else {
          triggerCoverTurn();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [finishIntoBook, phase, triggerCoverTurn]);

  const isOpening = phase === 'opening';
  const isWelcome = phase === 'welcome';

  return (
    <section
      data-testid="wedding-book-cover"
      data-phase={phase}
      aria-label="Saikrishna Graphics Wedding Card Book Cover"
      className="card-stage-3d relative isolate h-full w-full overflow-hidden"
    >
      <div
        className={`folio-book-wrap relative h-full w-full ${
          phase === 'entering'
            ? 'is-entering'
            : isOpening
              ? 'is-opening'
              : 'is-resting'
        }`}
      >
        {/* Inside Warm Ivory Welcome Leaf */}
        <div
          data-testid="welcome-leaf"
          aria-hidden={!isWelcome}
          onClick={isWelcome ? finishIntoBook : undefined}
          className={`editorial-paper absolute inset-0 overflow-hidden transition-opacity duration-300 ${
            isWelcome
              ? 'z-30 cursor-pointer opacity-100'
              : isOpening
                ? 'z-10 opacity-100'
                : 'z-10 pointer-events-none opacity-0'
          }`}
        >
          <div className="pointer-events-none absolute inset-3 sm:inset-4 rounded-[2px] border border-[#D4AF37]/42" />
          <WeddingCornerFlourish position="tl" tone="plum" className="!left-2.5 !top-2.5" />
          <WeddingCornerFlourish position="tr" tone="plum" className="!right-2.5 !top-2.5" />
          <WeddingCornerFlourish position="bl" tone="plum" className="!left-2.5 !bottom-2.5" />
          <WeddingCornerFlourish position="br" tone="plum" className="!right-2.5 !bottom-2.5" />
          {!isWelcome && <div className="folio-inside-shadow pointer-events-none absolute inset-0 z-20" />}

          <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 py-8 text-center text-[#220D1D]">
            <p className="font-telugu-display text-sm sm:text-base text-[#7A203E]">
              శ్రీ గణేశాయ నమః &middot; శ్రీరస్తు &middot; శుభమస్తు
            </p>
            <ShubhaDivider tone="plum" className="my-4" />
            <p className="font-telugu-display text-2xl sm:text-3xl font-medium text-[#451C3C]">
              సుస్వాగతం
            </p>
            <p className="mt-3 font-editorial text-2xl sm:text-3xl font-semibold tracking-[0.05em] text-[#220D1D]">
              Saikrishna
            </p>
            <p className="mt-1 font-editorial-italic text-base sm:text-lg text-[#5E234E]">
              Graphics &amp; Digital Offset
            </p>
            <p className="mt-3 max-w-xs font-telugu text-sm text-[#220D1D]/84">
              {STUDIO_CONTACT.teluguWelcome}
            </p>

            {isWelcome && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  finishIntoBook();
                }}
                className="mt-7 inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-[#2B1125] bg-[#2B1125] px-6 font-sans-editorial text-xs font-medium tracking-[0.06em] uppercase text-[#F7E3A8] transition-colors hover:bg-[#451C3C] whitespace-nowrap"
              >
                <span>Open Page 01</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Hinged Imperial Plum Velvet Cover */}
        <div
          onClick={triggerCoverTurn}
          onTransitionEnd={(e) => {
            if (!isOpening) return;
            if (e.target !== e.currentTarget || e.propertyName !== 'transform') return;
            settleCoverTurn();
          }}
          className={`folio-cover-leaf relative z-20 h-full w-full cursor-pointer ${
            isWelcome ? 'pointer-events-none opacity-0' : ''
          }`}
        >
          <div className="folio-cover-front relative h-full w-full editorial-cover-plum overflow-hidden shadow-[12px_0_32px_rgba(10,2,10,0.45)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 sm:inset-4 rounded-[2px] border border-[#D4AF37]/42"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4.5 sm:inset-5.5 rounded-[1px] border border-[#F7E3A8]/16"
            />

            <WeddingCornerFlourish position="tl" tone="gold" className="!left-2.5 !top-2.5" />
            <WeddingCornerFlourish position="tr" tone="gold" className="!right-2.5 !top-2.5" />
            <WeddingCornerFlourish position="bl" tone="gold" className="!left-2.5 !bottom-2.5" />
            <WeddingCornerFlourish position="br" tone="gold" className="!right-2.5 !bottom-2.5" />

            <div className="relative z-10 flex h-full flex-col items-center justify-between px-6 py-7 sm:px-9 sm:py-9 text-center text-[#FAF4EE]">
              <div>
                <p className="font-telugu text-xs sm:text-[13px] tracking-wide text-[#F7E3A8]">
                  శ్రీ గణేశాయ నమః &middot; శ్రీరస్తు &middot; శుభమస్తు
                </p>
                <p className="mt-1.5 font-sans-editorial text-[10px] font-medium tracking-[0.18em] uppercase text-[#FAF4EE]/76">
                  {STUDIO_CONTACT.established} &middot; Main Road, Hiramandalam
                </p>
              </div>

              <div className="flex flex-col items-center">
                <div className="sm:hidden">
                  <SaikrishnaSeal size={102} showOrbit tone="dark" />
                </div>
                <div className="hidden sm:block">
                  <SaikrishnaSeal size={136} showOrbit tone="dark" />
                </div>

                <h1 className="mt-4 sm:mt-5 text-center [text-wrap:balance]">
                  <span className="block font-editorial text-[clamp(1.6rem,3.4vw,2.25rem)] font-semibold leading-[1.1] tracking-[0.04em] text-gold-foil">
                    Saikrishna
                  </span>
                  <span className="mt-1 block font-editorial-italic text-[clamp(1rem,2.1vw,1.3rem)] font-normal text-white">
                    Graphics &amp; Digital Offset
                  </span>
                </h1>

                <p className="mt-1.5 font-telugu text-xs sm:text-sm text-[#F7E3A8]">
                  {STUDIO_CONTACT.teluguBrand}
                </p>

                <ShubhaDivider tone="gold" className="my-3.5 sm:my-4" />

                <p className="max-w-[340px] font-sans-editorial text-[11.5px] sm:text-xs leading-relaxed text-[#FAF4EE]/82 [text-wrap:balance]">
                  Wedding Cards &middot; Offset Print &middot; Signage &middot; Framing &middot; Meeseva
                </p>
              </div>

              <div className="flex flex-col items-center gap-3.5">
                <div className="flex flex-wrap items-center justify-center gap-x-2.5 font-sans-editorial text-xs tabular-nums text-[#F7E3A8]">
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5 text-[#F2C84A]" aria-hidden="true" />
                    <span>{STUDIO_CONTACT.phoneDisplay}</span>
                  </span>
                  <span aria-hidden="true" className="text-[#D4AF37]/65">&middot;</span>
                  <span>{STUDIO_CONTACT.phoneSecondaryDisplay}</span>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    triggerCoverTurn();
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-[#F2C84A] bg-gradient-to-r from-[#D4AF37] via-[#F2C84A] to-[#C89B2B] px-6 sm:px-7 font-sans-editorial text-xs font-semibold tracking-[0.06em] uppercase text-[#170714] shadow-[0_8px_22px_rgba(212,175,55,0.22)] transition-all duration-150 hover:brightness-105 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F7E3A8] whitespace-nowrap"
                >
                  <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Open Invitation Book</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
