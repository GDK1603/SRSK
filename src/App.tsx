import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { BookCover } from './components/BookCover';
import { BookPageEight, BookPageSeven } from './components/BookSpreadFour';
import { BookPageOne, BookPageTwo } from './components/BookSpreadOne';
import { BookPageFive, BookPageSix } from './components/BookSpreadThree';
import { BookPageFour, BookPageThree } from './components/BookSpreadTwo';
import { Navbar } from './components/Navbar';
import { STUDIO_CONTACT, type GallerySpecimen, type StudioService } from './data/studioData';
import {
  AUTO_TURN_SECONDS,
  BOOK_PAGES,
  MAX_BOOK_PAGE,
  PAGE_TURN_DURATION_MS,
  clampPage,
  getBookPageMeta,
  getFlipDirection,
  getNextAutoPage,
  resolvePageFromLocation,
  type BookPageId,
} from './utils/bookNavigation';

interface TurningTransition {
  fromPage: BookPageId;
  toPage: BookPageId;
  direction: 'next' | 'prev';
  seq: number;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<BookPageId>(() => {
    if (typeof window === 'undefined') return 0;
    return resolvePageFromLocation(window.location.search, window.location.hash);
  });

  const [turningState, setTurningState] = useState<TurningTransition | null>(null);

  const [inquiryPrefill, setInquiryPrefill] = useState<{
    service: string;
    quantity?: string;
    notes: string;
  } | null>(null);

  const [isAutoPaused, setIsAutoPaused] = useState(false);
  const [secondsUntilAutoTurn, setSecondsUntilAutoTurn] = useState<number>(AUTO_TURN_SECONDS);
  const [hasShownWelcome, setHasShownWelcome] = useState(false);

  const turnTimerRef = useRef<number | null>(null);
  const turnSeqRef = useRef(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const clearTurnIfMatching = useCallback((seq: number) => {
    if (turnTimerRef.current) {
      window.clearTimeout(turnTimerRef.current);
      turnTimerRef.current = null;
    }
    setTurningState((current) => (current && current.seq === seq ? null : current));
  }, []);

  const turnToPage = useCallback(
    (target: BookPageId) => {
      const clamped = clampPage(target);
      if (clamped === currentPage) return;

      const direction = getFlipDirection(currentPage, clamped);
      if (direction !== 'none' && currentPage > 0 && clamped > 0) {
        turnSeqRef.current += 1;
        const nextSeq = turnSeqRef.current;

        if (turnTimerRef.current) {
          window.clearTimeout(turnTimerRef.current);
        }

        setTurningState({
          fromPage: currentPage,
          toPage: clamped,
          direction,
          seq: nextSeq,
        });

        turnTimerRef.current = window.setTimeout(() => {
          clearTurnIfMatching(nextSeq);
        }, PAGE_TURN_DURATION_MS + 120);
      } else {
        if (turnTimerRef.current) {
          window.clearTimeout(turnTimerRef.current);
          turnTimerRef.current = null;
        }
        setTurningState(null);
      }

      setCurrentPage(clamped);
      setSecondsUntilAutoTurn(AUTO_TURN_SECONDS);
    },
    [clearTurnIfMatching, currentPage]
  );

  // Sync current page to URL cleanly and reset auto-turn countdown
  useEffect(() => {
    setSecondsUntilAutoTurn(AUTO_TURN_SECONDS);
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    if (currentPage === 0) {
      url.searchParams.delete('page');
    } else {
      url.searchParams.set('page', String(currentPage));
    }
    url.hash = '';
    const nextUrl = `${url.pathname}${url.search}`;
    if (nextUrl !== `${window.location.pathname}${window.location.search}`) {
      window.history.replaceState(null, '', nextUrl);
    }
  }, [currentPage]);

  useEffect(() => {
    const nextPage = getNextAutoPage(currentPage);
    if (isAutoPaused || nextPage === null) return;

    const intervalId = window.setInterval(() => {
      const activeTag = (document.activeElement as HTMLElement | null)?.tagName;
      const isEditingField =
        activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT';
      const hasOpenDialog = Boolean(document.querySelector('[role="dialog"]'));
      if (isEditingField || hasOpenDialog) return;

      setSecondsUntilAutoTurn((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [currentPage, isAutoPaused]);

  useEffect(() => {
    if (isAutoPaused || currentPage === 0 || secondsUntilAutoTurn > 0) return;
    const nextPage = getNextAutoPage(currentPage);
    if (nextPage !== null) {
      turnToPage(nextPage);
    }
  }, [currentPage, isAutoPaused, secondsUntilAutoTurn, turnToPage]);

  // Keyboard arrow navigation when book is open
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (currentPage === 0) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'ArrowRight' && currentPage < MAX_BOOK_PAGE) {
        turnToPage(clampPage(currentPage + 1));
      } else if (e.key === 'ArrowLeft' && currentPage > 0) {
        turnToPage(clampPage(currentPage - 1));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentPage, turnToPage]);

  useEffect(() => {
    return () => {
      if (turnTimerRef.current) window.clearTimeout(turnTimerRef.current);
    };
  }, []);

  const openOrderDeskWithPrefill = useCallback(
    (payload: { service: string; quantity?: string; notes: string }) => {
      setInquiryPrefill(payload);
      turnToPage(7);
    },
    [turnToPage]
  );

  const handleSelectServiceForQuote = useCallback(
    (service: StudioService) => {
      openOrderDeskWithPrefill({
        service: service.title,
        notes: `Quote request for ${service.title} (${service.teluguLabel}).`,
      });
    },
    [openOrderDeskWithPrefill]
  );

  const handleRequestWeddingQuote = useCallback(
    (folioLabel: string, stockName: string) => {
      openOrderDeskWithPrefill({
        service: 'Custom Wedding & Event Cards',
        notes: `Interested in ${folioLabel} on ${stockName}. Please share proof timing and pricing.`,
      });
    },
    [openOrderDeskWithPrefill]
  );

  const handleInquireSpecimen = useCallback(
    (specimen: GallerySpecimen) => {
      openOrderDeskWithPrefill({
        service: specimen.serviceMatch,
        notes: `${specimen.plateNumber}: ${specimen.title} (${specimen.medium}).`,
      });
    },
    [openOrderDeskWithPrefill]
  );

  const renderPageSheet = (pageId: BookPageId) => {
    switch (pageId) {
      case 1:
        return <BookPageOne onTurnToPage={turnToPage} />;
      case 2:
        return <BookPageTwo onSelectServiceForQuote={handleSelectServiceForQuote} />;
      case 3:
        return <BookPageThree onRequestWeddingQuote={handleRequestWeddingQuote} />;
      case 4:
        return <BookPageFour />;
      case 5:
        return <BookPageFive />;
      case 6:
        return <BookPageSix onInquireSpecimen={handleInquireSpecimen} />;
      case 7:
        return <BookPageSeven prefill={inquiryPrefill} />;
      case 8:
        return <BookPageEight onCloseCover={() => turnToPage(0)} />;
      default:
        return null;
    }
  };

  const activeMeta = getBookPageMeta(currentPage);
  const hasNextAutoPage = getNextAutoPage(currentPage) !== null;

  const basePageId: BookPageId = turningState
    ? turningState.direction === 'next'
      ? turningState.toPage
      : turningState.fromPage
    : currentPage;

  const turningSheetPageId: BookPageId | null = turningState
    ? turningState.direction === 'next'
      ? turningState.fromPage
      : turningState.toPage
    : null;

  return (
    <div className="h-[100dvh] w-screen overflow-hidden editorial-stage text-[#FAF4EE] flex flex-col">
      <Navbar currentPage={currentPage} onSelectPage={turnToPage} />

      <main className="relative flex-1 min-h-0 flex flex-col items-center justify-center px-2.5 sm:px-6 py-2 sm:py-3 overflow-hidden">
        {/* Desktop & Laptop Branded Background Watermark (>= 1024px only; subtle plum & gold framing) */}
        <div
          data-testid="desktop-brand-watermark"
          aria-hidden="true"
          className="pointer-events-none select-none hidden lg:flex fixed inset-0 top-14 z-0 items-center justify-between px-8 xl:px-16 overflow-hidden"
        >
          {/* Centered low-opacity watermark behind the A4 book */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative flex h-[min(82vh,760px)] w-[min(82vh,760px)] items-center justify-center rounded-full border border-[#D4AF37]/10 bg-[radial-gradient(circle,rgba(212,175,55,0.06)_0%,rgba(23,7,20,0)_70%)]">
              <img
                src={STUDIO_CONTACT.logoPath}
                alt=""
                width={640}
                height={640}
                referrerPolicy="no-referrer"
                className="h-[86%] w-[86%] rounded-full object-contain opacity-[0.07] saturate-75"
              />
            </div>
          </div>

          {/* Left Desktop Wing: Subtle Framed Brand Seal */}
          <div className="relative z-[1] flex w-[200px] xl:w-[250px] flex-col items-center justify-center text-center opacity-[0.22]">
            <div className="flex h-32 w-32 xl:h-40 xl:w-40 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#1B0917]/35 p-3">
              <img
                src={STUDIO_CONTACT.logoPath}
                alt=""
                width={136}
                height={136}
                referrerPolicy="no-referrer"
                className="h-full w-full rounded-full object-contain opacity-90"
              />
            </div>
            <p className="mt-3 font-sans-editorial text-[10px] font-medium tracking-[0.2em] uppercase text-[#F7E3A8]/85">
              Est. 2004 &middot; Hiramandalam
            </p>
          </div>

          {/* Right Desktop Wing: Subtle Framed Brand Seal */}
          <div className="relative z-[1] flex w-[200px] xl:w-[250px] flex-col items-center justify-center text-center opacity-[0.22]">
            <div className="flex h-32 w-32 xl:h-40 xl:w-40 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#1B0917]/35 p-3">
              <img
                src={STUDIO_CONTACT.logoPath}
                alt=""
                width={136}
                height={136}
                referrerPolicy="no-referrer"
                className="h-full w-full rounded-full object-contain opacity-90"
              />
            </div>
            <p className="mt-3 font-sans-editorial text-[10px] font-medium tracking-[0.2em] uppercase text-[#F7E3A8]/85">
              Graphics &amp; Digital Offset
            </p>
          </div>
        </div>

        {/* Exact Standard A4 Portrait Book Container (210:297) Scaled Fluidly to Viewport */}
        <div
          data-testid="book-frame"
          data-page={currentPage}
          data-turning={turningState ? turningState.direction : 'idle'}
          onTouchStart={(e) => {
            if (currentPage === 0 || e.touches.length !== 1) return;
            touchStartRef.current = {
              x: e.touches[0].clientX,
              y: e.touches[0].clientY,
            };
          }}
          onTouchEnd={(e) => {
            if (!touchStartRef.current || currentPage === 0 || e.changedTouches.length !== 1) {
              touchStartRef.current = null;
              return;
            }
            const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
            const dy = Math.abs(e.changedTouches[0].clientY - touchStartRef.current.y);
            touchStartRef.current = null;
            if (dy > 44 || Math.abs(dx) < 48) return;
            if (dx < 0 && currentPage < MAX_BOOK_PAGE) {
              turnToPage(clampPage(currentPage + 1));
            } else if (dx > 0 && currentPage > 0) {
              turnToPage(clampPage(currentPage - 1));
            }
          }}
          className="relative z-10 w-[min(calc(100vw-20px),calc((100dvh-144px)*210/297))] sm:w-[min(calc(100vw-48px),calc((100dvh-146px)*210/297))] aspect-[210/297] shrink-0 overflow-hidden rounded-[4px] border border-[#D4AF37]/48 bg-[#2B1125] shadow-[0_24px_64px_rgba(6,1,6,0.72)]"
        >
          {currentPage === 0 ? (
            <BookCover
              onOpenBook={() => turnToPage(1)}
              showWelcomeLeafOnce={!hasShownWelcome}
              onWelcomeLeafShown={() => setHasShownWelcome(true)}
            />
          ) : (
            <div
              data-testid="wedding-book-page"
              data-page={currentPage}
              className="card-stage-3d relative isolate h-full w-full overflow-hidden bg-[#FBF6EE]"
            >
              {/* z-10: Stationary Base A4 Page Layer */}
              <div className="relative z-10 h-full w-full">
                {renderPageSheet(basePageId)}
              </div>

              {/* z-20: Synchronized Cast Shadow Over Base Sheet */}
              {turningState && (
                <div
                  key={`shadow-${turningState.seq}`}
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 z-20 ${
                    turningState.direction === 'next'
                      ? 'book-underpage-shadow-next'
                      : 'book-underpage-shadow-prev'
                  }`}
                />
              )}

              {/* z-30: GPU-Accelerated 3D Turning A4 Paper Sheet (Fixed Left-Center Hinge) */}
              {turningState && turningSheetPageId !== null && (
                <div
                  key={turningState.seq}
                  data-testid="turning-page-sheet"
                  aria-hidden="true"
                  onAnimationEnd={(e) => {
                    if (e.target !== e.currentTarget) return;
                    clearTurnIfMatching(turningState.seq);
                  }}
                  className={`book-sheet-3d pointer-events-none absolute inset-0 z-30 ${
                    turningState.direction === 'next'
                      ? 'book-sheet-turn-next'
                      : 'book-sheet-turn-prev'
                  }`}
                >
                  <div className="book-sheet-face overflow-hidden shadow-[12px_0_32px_rgba(16,4,14,0.34)]">
                    {renderPageSheet(turningSheetPageId)}
                    <div
                      className={`pointer-events-none absolute inset-0 z-10 ${
                        turningState.direction === 'next'
                          ? 'book-curl-light-next'
                          : 'book-curl-light-prev'
                      }`}
                    />
                  </div>
                </div>
              )}

              {/* z-40: Subtle Left Book Spine Crease */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 z-40 w-3 bg-gradient-to-r from-[#170714]/22 via-[#170714]/7 to-transparent"
              />
            </div>
          )}
        </div>

        {/* Fixed-Height Touch-Friendly Bottom Navigation Slot (Zero Layout Shift) */}
        <div className="relative z-10 mt-2 sm:mt-2.5 w-full max-w-[740px] h-[60px] shrink-0 flex items-center">
          {currentPage > 0 ? (
            <nav
              aria-label="Turn book pages"
              className="flex w-full items-center justify-between gap-2 border-t border-[#D4AF37]/25 pt-2"
            >
              <button
                type="button"
                data-testid="prev-page-btn"
                onClick={() => turnToPage(clampPage(currentPage - 1))}
                aria-label={currentPage === 1 ? 'Close cover' : 'Previous page'}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-[4px] border border-[#D4AF37]/45 bg-[#240D1F]/85 px-3 sm:px-4 font-sans-editorial text-xs font-medium text-[#F7E3A8] transition-colors hover:border-[#F2C84A] hover:bg-[#3A1632] whitespace-nowrap"
              >
                <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">
                  {currentPage === 1 ? 'Cover' : 'Previous'}
                </span>
              </button>

              {/* Minimal Center Page Indicator & Controls */}
              <div className="flex min-w-0 flex-col items-center text-center">
                <p className="truncate font-sans-editorial text-[11px] font-semibold tracking-[0.06em] uppercase text-[#F7E3A8]">
                  {activeMeta.pageLabel} / 08 &middot;{' '}
                  <span className="font-medium text-[#FAF4EE]/80">{activeMeta.title}</span>
                </p>

                <div className="mt-0.5 flex items-center justify-center gap-2">
                  <div className="hidden sm:flex items-center gap-2">
                    {BOOK_PAGES.slice(1).map((page) => {
                      const isCurrent = page.id === currentPage;
                      return (
                        <button
                          key={page.id}
                          type="button"
                          onClick={() => turnToPage(page.id)}
                          aria-label={`Jump to ${page.pageLabel}: ${page.title}`}
                          aria-current={isCurrent ? 'page' : undefined}
                          className={`inline-flex h-6 min-w-5 items-center justify-center font-sans-editorial text-[11px] font-semibold tabular-nums transition-colors ${
                            isCurrent
                              ? 'text-[#F2C84A] underline decoration-[#F2C84A] decoration-2 underline-offset-4'
                              : 'text-[#FAF4EE]/68 hover:text-[#F7E3A8]'
                          }`}
                        >
                          {page.id}
                        </button>
                      );
                    })}
                    <span aria-hidden="true" className="text-[#D4AF37]/45">&middot;</span>
                  </div>

                  {hasNextAutoPage ? (
                    <button
                      type="button"
                      onClick={() => setIsAutoPaused((prev) => !prev)}
                      data-testid="auto-turn-status"
                      className="inline-flex min-h-[28px] items-center gap-1.5 font-sans-editorial text-[11px] tabular-nums text-[#FAF4EE]/82 hover:text-[#F7E3A8]"
                    >
                      {isAutoPaused ? (
                        <>
                          <Play className="h-3 w-3 text-[#F2C84A]" aria-hidden="true" />
                          <span>Paused</span>
                        </>
                      ) : (
                        <>
                          <Pause className="h-3 w-3 text-[#F2C84A]" aria-hidden="true" />
                          <span>Auto {secondsUntilAutoTurn}s</span>
                        </>
                      )}
                    </button>
                  ) : (
                    <span
                      data-testid="designer-credit"
                      className="font-sans-editorial text-[10.5px] font-medium tracking-[0.12em] uppercase text-[#F7E3A8]/88"
                    >
                      Designed by <strong className="font-semibold text-[#FFE58F]">DK</strong>
                    </span>
                  )}
                </div>
              </div>

              {currentPage < MAX_BOOK_PAGE ? (
                <button
                  type="button"
                  data-testid="next-page-btn"
                  onClick={() => turnToPage(clampPage(currentPage + 1))}
                  aria-label="Next page"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-[4px] border border-[#F2C84A] bg-gradient-to-r from-[#D4AF37] via-[#F2C84A] to-[#C89B2B] px-3 sm:px-4 font-sans-editorial text-xs font-semibold text-[#170714] transition-all hover:brightness-105 active:scale-[0.99] whitespace-nowrap"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => turnToPage(0)}
                  aria-label="Return to cover"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-[4px] border border-[#F2C84A]/70 bg-[#2B1125] px-3 sm:px-4 font-sans-editorial text-xs font-medium text-[#F7E3A8] transition-colors hover:bg-[#451C3C] whitespace-nowrap"
                >
                  <span>Cover</span>
                </button>
              )}
            </nav>
          ) : (
            <p className="w-full text-center font-sans-editorial text-xs text-[#FAF4EE]/68">
              Click cover, tap button, or swipe to browse &middot; Hiramandalam, AP
            </p>
          )}
        </div>
      </main>
    </div>
  );
}
