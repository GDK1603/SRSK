export type BookPageId = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
export type BookSpreadId = 0 | 1 | 2 | 3 | 4;

export interface BookPageMeta {
  id: BookPageId;
  chapterId: BookSpreadId;
  slug: string;
  folioRoman: string;
  pageLabel: string;
  title: string;
  teluguTitle: string;
}

export interface BookChapterMeta {
  id: BookSpreadId;
  slug: string;
  navLabel: string;
  teluguTitle: string;
  targetPage: BookPageId;
  pages: readonly BookPageId[];
}

export const BOOK_PAGES: readonly BookPageMeta[] = [
  {
    id: 0,
    chapterId: 0,
    slug: 'cover',
    folioRoman: 'Front Cover',
    pageLabel: 'Cover',
    title: 'Invitation Book Cover',
    teluguTitle: 'శుభలేఖ ముఖచిత్రం',
  },
  {
    id: 1,
    chapterId: 1,
    slug: 'heritage',
    folioRoman: 'Folio I',
    pageLabel: 'Page 01',
    title: 'About the Shop',
    teluguTitle: 'స్వాగతం & వారసత్వం',
  },
  {
    id: 2,
    chapterId: 1,
    slug: 'services',
    folioRoman: 'Folio I',
    pageLabel: 'Page 02',
    title: 'Printing Services',
    teluguTitle: 'మా ముద్రణ సేవలు',
  },
  {
    id: 3,
    chapterId: 2,
    slug: 'wedding-cards',
    folioRoman: 'Folio II',
    pageLabel: 'Page 03',
    title: 'Wedding & Event Cards',
    teluguTitle: 'శుభలేఖల ప్రదర్శన',
  },
  {
    id: 4,
    chapterId: 2,
    slug: 'meeseva',
    folioRoman: 'Folio II',
    pageLabel: 'Page 04',
    title: 'Authorized Meeseva Center',
    teluguTitle: 'అధికారిక మీసేవ కేంద్రం',
  },
  {
    id: 5,
    chapterId: 3,
    slug: 'proprietor',
    folioRoman: 'Folio III',
    pageLabel: 'Page 05',
    title: 'Meet the Proprietor',
    teluguTitle: 'వ్యవస్థాపకుల పరిచయం',
  },
  {
    id: 6,
    chapterId: 3,
    slug: 'gallery',
    folioRoman: 'Folio III',
    pageLabel: 'Page 06',
    title: 'Print Gallery',
    teluguTitle: 'మా ముద్రణ నమూనాలు',
  },
  {
    id: 7,
    chapterId: 4,
    slug: 'order',
    folioRoman: 'Folio IV',
    pageLabel: 'Page 07',
    title: 'Order & Quote Form',
    teluguTitle: 'ఆర్డర్ & కొటేషన్ పత్రిక',
  },
  {
    id: 8,
    chapterId: 4,
    slug: 'contact',
    folioRoman: 'Folio IV',
    pageLabel: 'Page 08',
    title: 'Visit & Contact',
    teluguTitle: 'శుభం భూయాత్ · సంప్రదింపులు',
  },
] as const;

export const BOOK_CHAPTERS: readonly BookChapterMeta[] = [
  {
    id: 0,
    slug: 'cover',
    navLabel: 'Cover',
    teluguTitle: 'శుభలేఖ ముఖచిత్రం',
    targetPage: 0,
    pages: [0],
  },
  {
    id: 1,
    slug: 'services',
    navLabel: 'Press & Services',
    teluguTitle: 'స్వాగతం & ముద్రణ సేవలు',
    targetPage: 1,
    pages: [1, 2],
  },
  {
    id: 2,
    slug: 'ceremonial',
    navLabel: 'Wedding & Meeseva',
    teluguTitle: 'శుభలేఖలు & మీసేవ కేంద్రం',
    targetPage: 3,
    pages: [3, 4],
  },
  {
    id: 3,
    slug: 'proprietor',
    navLabel: 'Founder & Gallery',
    teluguTitle: 'వ్యవస్థాపకులు & మా నమూనాలు',
    targetPage: 5,
    pages: [5, 6],
  },
  {
    id: 4,
    slug: 'contact',
    navLabel: 'Order Desk',
    teluguTitle: 'ఆర్డర్ పత్రిక & సంప్రదింపులు',
    targetPage: 7,
    pages: [7, 8],
  },
] as const;

export const MAX_BOOK_PAGE: BookPageId = 8;
export const A4_ASPECT_RATIO = 210 / 297;
export const AUTO_TURN_INTERVAL_MS = 35_000;
export const AUTO_TURN_SECONDS = 35;
export const COVER_TURN_DURATION_MS = 1500;
export const PAGE_TURN_DURATION_MS = 1350;

export function getNextAutoPage(current: BookPageId): BookPageId | null {
  if (current === 0 || current >= MAX_BOOK_PAGE) return null;
  return (current + 1) as BookPageId;
}

export function clampPage(index: number): BookPageId {
  if (index <= 0) return 0;
  if (index >= MAX_BOOK_PAGE) return MAX_BOOK_PAGE;
  return index as BookPageId;
}

export function getFlipDirection(
  current: BookPageId,
  target: BookPageId
): 'next' | 'prev' | 'none' {
  if (target > current) return 'next';
  if (target < current) return 'prev';
  return 'none';
}

export function resolvePageFromLocation(search: string, hash: string): BookPageId {
  const cleanHash = hash.replace(/^#/, '').trim().toLowerCase();
  if (cleanHash === 'proprietor' || cleanHash === 'founder') return 5;
  if (cleanHash === 'gallery') return 6;
  if (cleanHash === 'wedding-cards' || cleanHash === 'ceremonial') return 3;
  if (cleanHash === 'meeseva') return 4;
  if (cleanHash === 'order') return 7;
  if (cleanHash === 'contact') return 8;
  if (cleanHash === 'services' || cleanHash === 'core-disciplines') return 2;
  if (cleanHash === 'top' || cleanHash === 'heritage') return 1;

  const params = new URLSearchParams(search);
  const pageParam = params.get('page');
  if (pageParam !== null) {
    const parsed = Number.parseInt(pageParam, 10);
    if (!Number.isNaN(parsed)) {
      return clampPage(parsed);
    }
  }

  const spreadParam = params.get('spread');
  if (spreadParam !== null) {
    const parsed = Number.parseInt(spreadParam, 10);
    if (!Number.isNaN(parsed)) {
      if (parsed <= 0) return 0;
      if (parsed === 1) return 1;
      if (parsed === 2) return 3;
      if (parsed === 3) return 5;
      return 7;
    }
  }

  if (params.get('autostart') === '1' || params.get('skipintro') === '1') {
    return 1;
  }

  return 0;
}

export function getBookPageMeta(id: BookPageId): BookPageMeta {
  return BOOK_PAGES[id] ?? BOOK_PAGES[0];
}

export function getChapterForPage(id: BookPageId): BookChapterMeta {
  const meta = getBookPageMeta(id);
  return BOOK_CHAPTERS[meta.chapterId] ?? BOOK_CHAPTERS[0];
}
