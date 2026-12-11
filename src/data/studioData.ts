export type ServiceCategory = 'all' | 'press' | 'ceremonial' | 'citizen';

export interface StudioService {
  id: string;
  number: string;
  title: string;
  teluguLabel: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  deliverables: string[];
  specHighlight: string;
  turnaround: string;
  defaultJobType: string;
}

export interface WeddingFolio {
  id: string;
  label: string;
  stockName: string;
  gsm: string;
  finish: string;
  surfaceClass: string;
  borderClass: string;
  accentClass: string;
  textClass: string;
  auspiciousLine: string;
  teluguTitle: string;
  englishTitle: string;
  coupleLine: string;
  ceremonyDate: string;
  venueLine: string;
  craftNote: string;
}

export type MeesevaCategory = 'all' | 'revenue' | 'land' | 'utility';

export interface MeesevaServiceItem {
  id: string;
  title: string;
  teluguTitle: string;
  category: Exclude<MeesevaCategory, 'all'>;
  categoryLabel: string;
  turnaround: string;
  documents: string[];
  note: string;
}

export interface PressMilestone {
  step: string;
  title: string;
  timing: string;
  detail: string;
}

export interface GallerySpecimen {
  id: string;
  plateNumber: string;
  title: string;
  teluguSubtitle: string;
  category: string;
  medium: string;
  finish: string;
  turnaround: string;
  description: string;
  serviceMatch: string;
  variant: 'shubhalekha' | 'offset' | 'signage' | 'frame' | 'visiting' | 'folio';
  imagePath: string;
  imageAlt: string;
}

export const STUDIO_CONTACT = {
  brandName: 'Saikrishna Graphics & Digital Offset',
  sealName: 'Saikrishna Graphics & Offset Printers, Hiramandalam',
  shortName: 'SAIKRISHNA',
  logoPath: '/assets/aistudio/Circular_gold_SK_printer_logo_95aaf9ab.png',
  teluguBrand: 'సాయికృష్ణ గ్రాఫిక్స్ & డిజిటల్ ఆఫ్‌సెట్',
  teluguWelcome: 'హిరమండలం · 2004 నుండి నమ్మకమైన ముద్రణ & మీసేవ సేవలు',
  established: 'EST. 2004',
  phoneDisplay: '+91 9490655562',
  phoneRaw: '9490655562',
  phoneSecondaryDisplay: '+91 9533455562',
  phoneSecondaryRaw: '9533455562',
  phones: [
    { display: '+91 9490655562', raw: '9490655562', label: 'Primary Desk' },
    { display: '+91 9533455562', raw: '9533455562', label: 'Orders & Proofing' },
  ],
  emailPrimary: 'gollaskg@gmail.com',
  emailSecondary: 'srskumr@gmail.com',
  emails: ['gollaskg@gmail.com', 'srskumr@gmail.com'],
  whatsappNumber: '919490655562',
  addressLine1: 'Main Road, Hiramandalam',
  addressLine2: 'Srikakulam District, Andhra Pradesh — 532459',
  mapsUrl: 'https://maps.app.goo.gl/ktuPnjJYLsmemy6MA',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Saikrishna+Graphics+and+Digital+Offset,+Hiramandalam,+Andhra+Pradesh+532459&t=&z=16&ie=UTF8&iwloc=&output=embed',
  hoursWeekday: 'Mon – Sat · 9:00 AM – 8:30 PM',
  hoursSunday: 'Sun · 10:00 AM – 2:00 PM',
} as const;

export const PROPRIETOR_PROFILE = {
  eyebrow: 'Est. 2004 · Main Road, Hiramandalam',
  headingPrefix: 'Meet the',
  headingAccent: 'Proprietor',
  name: 'Uma Maheshwara Rao',
  roleTitle: 'Proprietor · Saikrishna Graphics',
  teluguSubtitle: 'వ్యవస్థాపకులు · సాయికృష్ణ గ్రాఫిక్స్ & డిజిటల్ ఆఫ్‌సెట్, హిరమండలం',
  portraitPath: '/assets/aistudio/WhatsApp_Image_2026-03-24_at_12.50.25_PM_f4d6b1e5.jpeg' as string,
  directPhoneDisplay: '+91 9533455562',
  directPhoneRaw: '9533455562',
  bioLead: 'Running the print shop in Hiramandalam for over ',
  bioHighlight: '22 years since 2004',
  bioBody:
    ', Uma Maheshwara Rao reviews every job personally — from family wedding invitations and offset bill books to shop boards and framed portraits.',
  stats: [
    { value: 'Est. 2004', label: 'In Business' },
    { value: '6 Desks', label: 'Print & Civic' },
    { value: '1–3 Days', label: 'Card Delivery' },
  ],
  mottoTelugu: 'నాణ్యత · నిజాయితీ · సమయపాలన',
} as const;

export const HERITAGE_METRICS = [
  { value: 'Since 2004', label: 'Serving families and shops across Hiramandalam for 22+ years' },
  { value: 'In-House Press', label: 'Offset, digital print, binding, and framing done on site' },
  { value: 'Same-Day Desk', label: 'Quick digital prints, banners, lamination, and Xerox' },
  { value: 'Meeseva Counter', label: 'Authorized Andhra Pradesh citizen services on Main Road' },
] as const;

export const STUDIO_SERVICES: StudioService[] = [
  {
    id: 'digital-offset',
    number: '01',
    title: 'Digital & Offset Printing',
    teluguLabel: 'డిజిటల్ & ఆఫ్‌సెట్ ప్రింటింగ్',
    category: 'press',
    categoryLabel: 'Offset & Digital',
    summary:
      'Clean colour offset runs and short-run digital printing for local shops, schools, clinics, and traders.',
    deliverables: [
      'Multi-colour pamphlets, brochures & handbills',
      'Numbered GST bill books, receipt books & letterheads',
      'Matte & velvet-laminated visiting cards (300–400 GSM)',
    ],
    specHighlight: '80 GSM bond to 400 GSM art card · Sharp colour register',
    turnaround: 'Same-day digital · 2–3 days offset',
    defaultJobType: 'Offset Pamphlets & Brochures',
  },
  {
    id: 'wedding-cards',
    number: '02',
    title: 'Custom Wedding & Event Cards',
    teluguLabel: 'శుభలేఖలు & వేడుక ఆహ్వాన పత్రికలు',
    category: 'ceremonial',
    categoryLabel: 'Wedding Cards',
    summary:
      'Modern cards and custom die-cut cards designed and printed to order with Telugu & English typesetting.',
    deliverables: [
      'Modern wedding & family event invitations designed to order',
      'Custom die-cut cards, patterned sleeves & matching envelopes',
      'Housewarming (గృహప్రవేశం) and naming ceremony cards',
    ],
    specHighlight: '250–380 GSM cotton, silk & velvet boards · Custom die-cut shapes',
    turnaround: 'Standard Cards: 1 Day · Premium Cards: 2–3 Days',
    defaultJobType: 'Wedding & Shubhalekha Cards',
  },
  {
    id: 'flex-signage',
    number: '03',
    title: 'Flex Banners & Signage',
    teluguLabel: 'ఫ్లెక్స్ బ్యానర్లు & షాప్ బోర్డులు',
    category: 'press',
    categoryLabel: 'Large Format',
    summary:
      'Weather-ready vinyl flex banners, illuminated shop signboards, standees, and event stage backdrops.',
    deliverables: [
      'Heavy star flex & blackout banners with eyelets',
      'Backlit and front-lit shop signboards and clinic displays',
      'Wedding mandapam backdrops, stage banners & standees',
    ],
    specHighlight: 'Outdoor eco-solvent print · Crisp lettering from a distance',
    turnaround: 'Same-day express for standard banners',
    defaultJobType: 'Flex Banner & Signage',
  },
  {
    id: 'photo-frames',
    number: '04',
    title: 'Custom Photo Frames & Lamination',
    teluguLabel: 'ఫోటో ఫ్రేమ్స్ & లామినేషన్',
    category: 'ceremonial',
    categoryLabel: 'Framing & Finish',
    summary:
      'Portrait enlargements, wooden and matte synthetic frames, photo restoration, and heavy thermal lamination.',
    deliverables: [
      'Wooden, bevel-edge & matte synthetic photo frames',
      'Family portrait enlargements, collages & photo retouching',
      'Heavy thermal lamination for certificates & land records',
    ],
    specHighlight: 'A4 to 24×36 in prints · Gloss and matte framing finishes',
    turnaround: 'Lamination in 10 mins · Frames same day',
    defaultJobType: 'Custom Photo Frame & Lamination',
  },
  {
    id: 'xerox-documents',
    number: '05',
    title: 'High-Speed Xerox & Document Center',
    teluguLabel: 'హై-స్పీడ్ జిరాక్స్ & బైండింగ్',
    category: 'citizen',
    categoryLabel: 'Document Desk',
    summary:
      'Fast black-and-white and colour copying, project book binding, clear PDF scanning, and laser prints.',
    deliverables: [
      'Bulk study notes, tender copies & legal document Xerox',
      'Spiral, wiro, soft-glue & hardbound project binding',
      'Clear PDF scanning, email & WhatsApp print counter',
    ],
    specHighlight: 'Duplex production copiers · Clean, crisp text output',
    turnaround: 'While you wait · Bulk sets same day',
    defaultJobType: 'High-Speed Xerox & Book Binding',
  },
  {
    id: 'meeseva-center',
    number: '06',
    title: 'Authorized Meeseva Center',
    teluguLabel: 'అధికారిక మీసేవ కేంద్రం',
    category: 'citizen',
    categoryLabel: 'Citizen Portal',
    summary:
      'Official Andhra Pradesh Meeseva desk for revenue certificates, land extracts, utility bills, and online forms.',
    deliverables: [
      'Income, Caste, Residence & Integrated Revenue certificates',
      'Adangal (Pahani), 1B ROR land records & EC copies',
      'Electricity bills, PAN services, exam & scholarship forms',
    ],
    specHighlight: 'Official AP Meeseva receipts · Careful form verification',
    turnaround: 'Instant receipt · Standard Govt SLA',
    defaultJobType: 'Authorized Meeseva Center',
  },
];

export const WEDDING_FOLIOS: WeddingFolio[] = [
  {
    id: 'ivory-gold-foil',
    label: 'Ivory Cotton',
    stockName: 'Warm Ivory Cotton Rag',
    gsm: '350 GSM',
    finish: 'Modern Embossed & Die-Cut Finish',
    surfaceClass: 'bg-[#FDF8F3]',
    borderClass: 'border-[#D4AF37]/65',
    accentClass: 'text-[#7A203E]',
    textClass: 'text-[#220D1D]',
    auspiciousLine: 'శ్రీ గణేశాయ నమః · శ్రీరస్తు · శుభమస్తు',
    teluguTitle: 'శుభలేఖ',
    englishTitle: 'Modern Heritage Edition',
    coupleLine: '',
    ceremonyDate: '',
    venueLine: '',
    craftNote:
      'Modern cards and custom die-cut cards designed and printed to order on 350 GSM warm ivory cotton stock with matching envelopes.',
  },
  {
    id: 'imperial-plum-foil',
    label: 'Imperial Plum',
    stockName: 'Velvet Plum Suede Board',
    gsm: '380 GSM',
    finish: 'Custom Die-Cut & Velvet Finish',
    surfaceClass: 'bg-[#2B1125]',
    borderClass: 'border-[#F2C84A]/70',
    accentClass: 'text-[#F7E3A8]',
    textClass: 'text-[#FAF4EE]',
    auspiciousLine: 'శ్రీరస్తు · శుభమస్తు',
    teluguTitle: 'శుభలేఖ',
    englishTitle: 'Imperial Plum Die-Cut Suite',
    coupleLine: '',
    ceremonyDate: '',
    venueLine: '',
    craftNote:
      'Modern cards and custom die-cut sleeves crafted on deep imperial plum velvet board, tailored and printed to order with matched envelopes.',
  },
  {
    id: 'classic-letterpress',
    label: 'Warm Linen',
    stockName: 'Natural Textured Linen Card',
    gsm: '320 GSM',
    finish: 'Blind Deboss & Die-Cut Corners',
    surfaceClass: 'bg-[#F5ECE5]',
    borderClass: 'border-[#2B1125]/35',
    accentClass: 'text-[#5E234E]',
    textClass: 'text-[#220D1D]',
    auspiciousLine: 'శ్రీరస్తు · శుభమస్తు',
    teluguTitle: 'శుభలేఖ',
    englishTitle: 'Classic Linen Folio',
    coupleLine: '',
    ceremonyDate: '',
    venueLine: '',
    craftNote:
      'Tactile 320 GSM natural linen card finished with blind debossing, deep plum ink, and custom die-cut shaping printed to order.',
  },
];

export const PRESS_CHRONOLOGY: PressMilestone[] = [
  {
    step: '01',
    title: 'Typesetting & Digital Proof',
    timing: 'Within 2 Hours',
    detail:
      'Share your ceremony details at our counter or on WhatsApp. We prepare a clean Telugu and English proof for your family to check before printing.',
  },
  {
    step: '02',
    title: 'Modern & Custom Die-Cut Printing',
    timing: '1 Day (Standard)',
    detail:
      'Once approved, your modern cards and custom die-cut cards go straight onto our offset or digital press with clean creasing and envelope matching.',
  },
  {
    step: '03',
    title: 'Final Check & Counter Pickup',
    timing: 'Standard: 1 Day · Premium: 2–3 Days',
    detail:
      'Standard Cards are ready in 1 day, and Premium Cards take 2 to 3 days. Every bundle is checked and neatly packed for pickup on Main Road, Hiramandalam.',
  },
];

export const MEESEVA_SERVICES: MeesevaServiceItem[] = [
  {
    id: 'income-cert',
    title: 'Income Certificate',
    teluguTitle: 'ఆదాయ ధృవీకరణ పత్రం',
    category: 'revenue',
    categoryLabel: 'Revenue Certificate',
    turnaround: '7–15 Working Days (Govt SLA)',
    documents: [
      'Aadhaar Card of applicant & parent or guardian',
      'Ration Card / Rice Card copy',
      'Self-declaration form (provided at our counter)',
      'Recent passport-size photograph',
    ],
    note: 'Used for scholarships, fee reimbursement, and state welfare schemes.',
  },
  {
    id: 'caste-cert',
    title: 'Integrated Community / Caste Certificate',
    teluguTitle: 'కుల & నివాస ధృవీకరణ పత్రం',
    category: 'revenue',
    categoryLabel: 'Revenue Certificate',
    turnaround: '15–30 Working Days (Govt SLA)',
    documents: [
      'Aadhaar Card & Study Certificate or SSC Marks Memo',
      'Ration Card / Rice Card copy',
      'Existing family caste certificate (if available)',
      'Signed application form prepared at our counter',
    ],
    note: 'Covers SC, ST, BC, and EWS integrated community filings.',
  },
  {
    id: 'residence-cert',
    title: 'Residence & Nativity Certificate',
    teluguTitle: 'నివాస ధృవీకరణ పత్రం',
    category: 'revenue',
    categoryLabel: 'Revenue Certificate',
    turnaround: '7 Working Days (Govt SLA)',
    documents: [
      'Aadhaar Card with Hiramandalam / Mandal address',
      'House tax receipt, electricity bill, or Ration Card',
      'Passport-size photograph & signed form',
    ],
    note: 'Issued for school admissions, job verification, and bank KYC.',
  },
  {
    id: 'adangal-1b',
    title: 'Adangal (Pahani) & 1B ROR Land Records',
    teluguTitle: 'అడంగల్ (పహాణీ) & 1B భూమి రికార్డులు',
    category: 'land',
    categoryLabel: 'Land Records',
    turnaround: 'Instant Certified Print',
    documents: [
      'Survey Number or Khata Number',
      'Village & Mandal name (Hiramandalam / Srikakulam)',
      'Aadhaar Card for certified Meeseva printout',
    ],
    note: 'Accepted for agricultural loans, crop insurance, and land registration.',
  },
  {
    id: 'ec-land',
    title: 'Encumbrance Certificate (EC) & Mutation',
    teluguTitle: 'ఈసీ (EC) & భూమి మ్యుటేషన్ దరఖాస్తు',
    category: 'land',
    categoryLabel: 'Land Records',
    turnaround: 'Same-Day EC · 15–30 Days Mutation',
    documents: [
      'Registered Document Number & Year / SRO details',
      'Pattadar Passbook & Sale Deed copy (for mutation)',
      'Applicant Aadhaar Card & active mobile number',
    ],
    note: 'Includes clear scanning and optional thermal lamination of extracts.',
  },
  {
    id: 'bills-online',
    title: 'Utility Bills, PAN & Exam Applications',
    teluguTitle: 'కరెంట్ బిల్లులు, పాన్ కార్డ్ & ఆన్‌లైన్ దరఖాస్తులు',
    category: 'utility',
    categoryLabel: 'Bills & Portal',
    turnaround: 'Instant Receipt & Printout',
    documents: [
      'APEPSDCL service number for electricity bill payment',
      'Aadhaar + 2 passport photos for PAN card filing or correction',
      'Mark sheets & photo scan for APPSC / CET / College admissions',
    ],
    note: 'Printed confirmation receipt given immediately at the desk.',
  },
];

export const GALLERY_SPECIMENS: GallerySpecimen[] = [
  {
    id: 'spec-shubhalekha',
    plateNumber: 'Fig. 01',
    title: 'Modern & Die-Cut Wedding Suite',
    teluguSubtitle: 'ఆధునిక & డై-కట్ శుభలేఖలు',
    category: 'Wedding Cards',
    medium: '380 GSM Velvet Board & Die-Cut Sleeve',
    finish: 'Custom Die-Cut Borders & Typesetting',
    turnaround: 'Standard: 1 Day · Premium: 2–3 Days',
    description:
      'Modern cards and custom die-cut cards designed and printed to order with clean Telugu calligraphy and matching envelopes.',
    serviceMatch: 'Custom Wedding & Event Cards',
    variant: 'shubhalekha',
    imagePath: '/assets/aistudio/Gemini_Generated_Image_uggpuduggpuduggp__1__69f67aea.png',
    imageAlt: 'Ivory and gold die-cut Telugu Shubhalekha wedding invitation suite with wax-sealed envelope',
  },
  {
    id: 'spec-offset',
    plateNumber: 'Fig. 02',
    title: 'Brochures & GST Bill Books',
    teluguSubtitle: 'ఆఫ్‌సెట్ కరపత్రాలు & బిల్లు పుస్తకాలు',
    category: 'Offset Press',
    medium: '130 GSM Art Paper & 80 GSM Carbonless Bond',
    finish: '4-Colour Offset & Serial Numbering',
    turnaround: '2–3 Days',
    description:
      'Clean tri-fold brochures, school booklets, and perforated numbered GST bill books printed for Hiramandalam businesses.',
    serviceMatch: 'Digital & Offset Printing',
    variant: 'offset',
    imagePath: '/assets/aistudio/Gemini_Generated_Image_uggpuduggpuduggp__2__b76beada.png',
    imageAlt: 'Stacked multi-colour offset printed brochures and numbered carbonless GST bill books on press table',
  },
  {
    id: 'spec-signage',
    plateNumber: 'Fig. 03',
    title: 'Shop Fascia & Stage Backdrops',
    teluguSubtitle: 'ఫ్లెక్స్ బ్యానర్లు & షాప్ బోర్డులు',
    category: 'Large Format',
    medium: '340 GSM Heavy Star Flex & Backlit Vinyl',
    finish: 'Weather-Ready Eco-Solvent Print & Eyelets',
    turnaround: 'Same-Day Express',
    description:
      'High-visibility shop boards, clinic signage, and wedding stage backdrops printed to hold their colour outdoors.',
    serviceMatch: 'Flex Banners & Signage',
    variant: 'signage',
    imagePath: '/assets/aistudio/Gemini_Generated_Image_uggpuduggpuduggp__3__ce7c7a28.png',
    imageAlt: 'Large-format flex printer producing a vibrant traditional Telugu wedding backdrop banner',
  },
  {
    id: 'spec-frame',
    plateNumber: 'Fig. 04',
    title: 'Teak & Bevel Portrait Framing',
    teluguSubtitle: 'ఫోటో ఫ్రేమ్స్ & లామినేషన్',
    category: 'Framing Studio',
    medium: 'Lustre Photo Print & Mitered Teak Moulding',
    finish: 'Gold Inner Lip & Anti-Glare Acrylic',
    turnaround: 'Same Day',
    description:
      'Family portrait enlargements and restored keepsake photographs neatly mounted in wooden and gold-bevel frames.',
    serviceMatch: 'Custom Photo Frames & Lamination',
    variant: 'frame',
    imagePath: '/assets/aistudio/Gemini_Generated_Image_uggpuduggpuduggp__4__3102a9a6.png',
    imageAlt: 'Custom teak wood and gold-bevel framed family portrait on a framing workshop bench',
  },
  {
    id: 'spec-visiting',
    plateNumber: 'Fig. 05',
    title: 'Velvet-Matte Visiting Cards',
    teluguSubtitle: 'విజిటింగ్ కార్డులు & లెటర్‌హెడ్స్',
    category: 'Identity Print',
    medium: '400 GSM Silk-Matte Art Card',
    finish: 'Soft-Touch Lamination & Metallic Accent',
    turnaround: '1–2 Days',
    description:
      'Thick matte business cards and matching letterheads printed for doctors, advocates, shops, and local firms.',
    serviceMatch: 'Digital & Offset Printing',
    variant: 'visiting',
    imagePath: '/assets/aistudio/Gemini_Generated_Image_uggpuduggpuduggp__5__bb93ac78.png',
    imageAlt: 'Stack of maroon velvet-matte SK Spot Gold Foil visiting cards with gilded edges',
  },
  {
    id: 'spec-folio',
    plateNumber: 'Fig. 06',
    title: 'Hardbound Books & Meeseva Prints',
    teluguSubtitle: 'బైండింగ్ & మీసేవ ధృవపత్రాలు',
    category: 'Document Desk',
    medium: 'Hardbound Linen & 125-Micron Thermal Pouch',
    finish: 'Spine Stamping & Waterproof Lamination',
    turnaround: 'While You Wait / Same Day',
    description:
      'Student thesis hard-binding alongside thermal lamination for certified Meeseva certificates, Adangal copies, and deeds.',
    serviceMatch: 'High-Speed Xerox & Document Center',
    variant: 'folio',
    imagePath: '/assets/aistudio/Gemini_Generated_Image_uggpuduggpuduggp_cf87a3d8.png',
    imageAlt: 'Maroon hardbound gold-spine book and thermal laminated official certificate on studio counter',
  },
];
