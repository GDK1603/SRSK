import type { MeesevaCategory, MeesevaServiceItem } from '../data/studioData';

export interface PrintSpecInput {
  jobType: string;
  quantity: number;
  finish: string;
}

export interface PrintSpecRecommendation {
  pressMethod: 'High-DPI Digital Press' | 'Multi-Color Offset Press' | 'Eco-Solvent Large Format' | 'Studio Finishing & Framing';
  recommendedGsm: string;
  finishSummary: string;
  turnaround: string;
  efficiencyNote: string;
}

export interface InquiryFormData {
  name: string;
  phone: string;
  service: string;
  quantity: string;
  notes: string;
}

export interface InquiryValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof InquiryFormData, string>>;
  normalizedPhone: string;
}

export function calculatePrintSpecRecommendation(input: PrintSpecInput): PrintSpecRecommendation {
  const qty = Math.max(1, Math.floor(Number.isFinite(input.quantity) ? input.quantity : 1));
  const job = input.jobType.toLowerCase();
  const finish = input.finish || 'Standard Clean Trim';

  if (job.includes('flex') || job.includes('banner') || job.includes('sign')) {
    return {
      pressMethod: 'Eco-Solvent Large Format',
      recommendedGsm: '340–440 GSM Star Flex / Blackout Vinyl',
      finishSummary: `${finish} with reinforced corner eyelets & hem folding`,
      turnaround: qty <= 5 ? 'Same Day (4–6 Hours)' : '1–2 Working Days',
      efficiencyNote:
        'Outdoor UV-stable inks maintain vivid colour sharpness across Hiramandalam heat and monsoon weather.',
    };
  }

  if (job.includes('frame') || job.includes('lamination') || job.includes('photo')) {
    return {
      pressMethod: 'Studio Finishing & Framing',
      recommendedGsm: '260 GSM Archival Gloss/Matte Photo Paper',
      finishSummary: `${finish} with moisture-sealed backing board`,
      turnaround: qty <= 3 ? 'Same Day Pickup' : '1–2 Working Days',
      efficiencyNote:
        'Colour-calibrated portrait printing paired with heavy-gauge lamination or custom bevelled framing.',
    };
  }

  if (job.includes('wedding') || job.includes('shubhalekha') || job.includes('card')) {
    const isOffset = qty >= 300;
    return {
      pressMethod: isOffset ? 'Multi-Color Offset Press' : 'High-DPI Digital Press',
      recommendedGsm: '300–380 GSM Ivory Cotton or Matte Velvet Card',
      finishSummary: `${finish} with custom die-cut styling and matching envelopes`,
      turnaround: isOffset ? '2–3 Days (Premium Cards)' : '1 Day (Standard Cards)',
      efficiencyNote: isOffset
        ? `At ${qty} cards, multi-colour offset delivers crisp modern & custom die-cut cards at the best per-card value.`
        : `For ${qty} cards, digital press saves plate charges with 1-day standard delivery.`,
    };
  }

  if (job.includes('visiting') || job.includes('business card')) {
    const isOffset = qty >= 500;
    return {
      pressMethod: isOffset ? 'Multi-Color Offset Press' : 'High-DPI Digital Press',
      recommendedGsm: '350–400 GSM Art Card',
      finishSummary: `${finish} (double-sided matte or velvet lamination recommended)`,
      turnaround: isOffset ? '2–3 Working Days' : 'Same Day / Next Morning',
      efficiencyNote: isOffset
        ? 'Bulk 500+ offset runs give crisp hairline detail and superior cost efficiency per box.'
        : 'Short-run digital cards are ready quickly for urgent business meetings and shop openings.',
    };
  }

  if (job.includes('xerox') || job.includes('binding') || job.includes('document')) {
    return {
      pressMethod: 'High-DPI Digital Press',
      recommendedGsm: '75–100 GSM Bright Copier Bond + 250 GSM Cover',
      finishSummary: `${finish} with clean trimmed spine`,
      turnaround: qty <= 250 ? 'While You Wait (15–45 Mins)' : 'Same Day',
      efficiencyNote:
        'High-speed duplex copiers keep multi-page documents, study sets, and legal bundles razor sharp.',
    };
  }

  // Default: brochures, pamphlets, bill books, letterheads
  const isOffset = qty >= 500;
  return {
    pressMethod: isOffset ? 'Multi-Color Offset Press' : 'High-DPI Digital Press',
    recommendedGsm: job.includes('bill') ? '60–70 GSM Maplitho / Carbonless Sets' : '130–170 GSM Gloss or Matte Art Paper',
    finishSummary: finish,
    turnaround: isOffset ? '2–3 Working Days' : 'Same Day / 24 Hours',
    efficiencyNote: isOffset
      ? `At ${qty.toLocaleString('en-IN')} copies, offset press printing offers sharp multi-colour value per sheet.`
      : `Under 500 copies, digital offset avoids plate setup fees and lets you pick up the same day.`,
  };
}

export function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export const ORDER_SCHEMA_LIMITS = {
  referenceMin: 12,
  referenceMax: 16,
  referencePattern: /^SK-2004-[0-9]{4}$/,
  nameMin: 2,
  nameMax: 80,
  phonePattern: /^[6-9][0-9]{9}$/,
  serviceMin: 2,
  serviceMax: 100,
  quantityMax: 40,
  notesMin: 5,
  notesMax: 500,
} as const;

export function validateInquiryForm(data: InquiryFormData): InquiryValidationResult {
  const errors: Partial<Record<keyof InquiryFormData, string>> = {};
  const trimmedName = data.name.trim();
  const normalizedPhone = normalizeIndianPhone(data.phone);
  const trimmedService = data.service.trim();
  const trimmedQuantity = data.quantity.trim();
  const trimmedNotes = data.notes.trim();

  if (trimmedName.length < ORDER_SCHEMA_LIMITS.nameMin) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  } else if (trimmedName.length > ORDER_SCHEMA_LIMITS.nameMax) {
    errors.name = `Name must be ${ORDER_SCHEMA_LIMITS.nameMax} characters or fewer.`;
  }

  if (!ORDER_SCHEMA_LIMITS.phonePattern.test(normalizedPhone)) {
    errors.phone = 'Please enter a valid 10-digit Indian mobile number.';
  }

  if (trimmedService.length < ORDER_SCHEMA_LIMITS.serviceMin) {
    errors.service = 'Please select a service for your order or inquiry.';
  } else if (trimmedService.length > ORDER_SCHEMA_LIMITS.serviceMax) {
    errors.service = `Service name must be ${ORDER_SCHEMA_LIMITS.serviceMax} characters or fewer.`;
  }

  if (trimmedQuantity.length > ORDER_SCHEMA_LIMITS.quantityMax) {
    errors.quantity = `Quantity must be ${ORDER_SCHEMA_LIMITS.quantityMax} characters or fewer.`;
  }

  if (trimmedNotes.length < 6) {
    errors.notes = 'Please share brief details (quantity, card style, or document needed).';
  } else if (trimmedNotes.length > ORDER_SCHEMA_LIMITS.notesMax) {
    errors.notes = `Details must be ${ORDER_SCHEMA_LIMITS.notesMax} characters or fewer.`;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    normalizedPhone,
  };
}

export function buildWhatsAppOrderUrl(whatsappNumber: string, message: string): string {
  const cleanNumber = whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message.trim())}`;
}

export function filterMeesevaServices(
  services: MeesevaServiceItem[],
  query: string,
  category: MeesevaCategory
): MeesevaServiceItem[] {
  const q = query.trim().toLowerCase();
  return services.filter((item) => {
    if (category !== 'all' && item.category !== category) {
      return false;
    }
    if (!q) return true;
    const haystack = [
      item.title,
      item.teluguTitle,
      item.categoryLabel,
      item.note,
      ...item.documents,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

export function createOrderReference(seedNumber?: number): string {
  const suffix = String(seedNumber ?? (Date.now() % 10000)).padStart(4, '0');
  return `SK-2004-${suffix}`;
}
