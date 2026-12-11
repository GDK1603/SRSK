import React, { useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  ArrowUpRight,
  BookMarked,
  CheckCircle2,
  Clock,
  ExternalLink,
  Loader2,
  LogIn,
  LogOut,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { STUDIO_CONTACT, STUDIO_SERVICES } from '../data/studioData';
import {
  auth,
  fetchAuthorizedOrders,
  isStudioAdminUser,
  signInWithGoogleDesk,
  signOutDesk,
  submitPrintOrderToFirestore,
  updateOrderStatusAsAdmin,
  type OrderStatus,
  type StoredPrintOrder,
} from '../lib/firebase';
import {
  ORDER_SCHEMA_LIMITS,
  buildWhatsAppOrderUrl,
  createOrderReference,
  validateInquiryForm,
  type InquiryFormData,
} from '../utils/printSpecs';
import { SaikrishnaSeal } from './SaikrishnaSeal';
import { ShubhaDivider, WeddingLeafFrame } from './ShubhaOrnament';

const LOCAL_RECEIPT_KEY = 'saikrishna_last_order_receipt_v3';

interface SavedOrderReceipt extends InquiryFormData {
  orderId: string;
  reference: string;
  normalizedPhone: string;
  submittedAt: string;
  persistedInDb: boolean;
}

const STATUS_OPTIONS: { value: OrderStatus; label: string }[] = [
  { value: 'new', label: 'New' },
  { value: 'in_review', label: 'In Review' },
  { value: 'printing', label: 'Printing' },
  { value: 'ready', label: 'Ready' },
  { value: 'completed', label: 'Completed' },
];

export const BookPageSeven: React.FC<{
  prefill?: { service: string; quantity?: string; notes: string } | null;
}> = ({ prefill }) => {
  const [formData, setFormData] = useState<InquiryFormData>({
    name: '',
    phone: '',
    service: STUDIO_SERVICES[0].title,
    quantity: '',
    notes: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormData, string>>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [savedOrder, setSavedOrder] = useState<SavedOrderReceipt | null>(null);

  // Optional authenticated Studio Desk / My Orders drawer view
  const [authReady, setAuthReady] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<'form' | 'records'>('form');
  const [orders, setOrders] = useState<StoredPrintOrder[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersError, setOrdersError] = useState<string | null>(null);
  const [updatingOrderId, setUpdatingOrderId] = useState<string | null>(null);

  const isAdmin = isStudioAdminUser(currentUser);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(LOCAL_RECEIPT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedOrderReceipt;
        if (parsed?.reference && parsed?.name) {
          setSavedOrder(parsed);
        }
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    if (!prefill) return;
    setActiveTab('form');
    setSavedOrder(null);
    setErrors({});
    setSubmitError(null);
    setFormData((prev) => ({
      ...prev,
      service: prefill.service || prev.service,
      quantity: prefill.quantity ?? prev.quantity,
      notes: prefill.notes || prev.notes,
    }));
  }, [prefill]);

  const loadOrders = async (user: User) => {
    setOrdersLoading(true);
    setOrdersError(null);
    try {
      const list = await fetchAuthorizedOrders(user);
      setOrders(list);
    } catch (err) {
      setOrdersError(
        err instanceof Error && err.message.includes('permission')
          ? 'Access restricted by studio security rules.'
          : 'Unable to load saved orders right now. Please try again.'
      );
    } finally {
      setOrdersLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'records' && authReady && currentUser) {
      void loadOrders(currentUser);
    }
  }, [activeTab, authReady, currentUser?.uid]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const validation = validateInquiryForm(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const reference = createOrderReference();
    try {
      const stored = await submitPrintOrderToFirestore({
        reference,
        name: formData.name.trim(),
        phone: validation.normalizedPhone,
        serviceName: formData.service.trim(),
        quantity: formData.quantity.trim(),
        notes: formData.notes.trim(),
      });

      const receipt: SavedOrderReceipt = {
        orderId: stored.orderId,
        reference: stored.reference,
        name: formData.name.trim(),
        phone: validation.normalizedPhone,
        service: formData.service.trim(),
        quantity: formData.quantity.trim(),
        notes: formData.notes.trim(),
        normalizedPhone: validation.normalizedPhone,
        submittedAt: new Date().toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
        persistedInDb: true,
      };

      setSavedOrder(receipt);
      try {
        localStorage.setItem(LOCAL_RECEIPT_KEY, JSON.stringify(receipt));
      } catch {
        // Ignore storage access errors
      }
    } catch {
      setSubmitError(
        'Could not save your order right now. Please check your connection and try again, or message us directly on WhatsApp.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSignIn = async () => {
    setOrdersError(null);
    try {
      const user = await signInWithGoogleDesk();
      setCurrentUser(user);
      setActiveTab('records');
    } catch {
      setOrdersError('Sign-in was cancelled or blocked by your browser popup settings.');
    }
  };

  const handleSignOut = async () => {
    await signOutDesk();
    setOrders([]);
    setActiveTab('form');
  };

  const handleStatusChange = async (orderId: string, nextStatus: OrderStatus) => {
    if (!isAdmin) return;
    setUpdatingOrderId(orderId);
    setOrdersError(null);
    try {
      await updateOrderStatusAsAdmin(orderId, nextStatus);
      setOrders((prev) =>
        prev.map((item) => (item.id === orderId ? { ...item, status: nextStatus } : item))
      );
    } catch {
      setOrdersError('Status update rejected by security rules. Admin verification required.');
    } finally {
      setUpdatingOrderId(null);
    }
  };

  const handleNewOrder = () => {
    setSavedOrder(null);
    setSubmitError(null);
    setFormData({
      name: '',
      phone: '',
      service: STUDIO_SERVICES[0].title,
      quantity: '',
      notes: '',
    });
  };

  const quickWhatsAppUrl = buildWhatsAppOrderUrl(
    STUDIO_CONTACT.whatsappNumber,
    'Namaskaram Saikrishna Graphics & Digital Offset, Hiramandalam. I would like to place a print order or Meeseva inquiry.'
  );

  const confirmedWhatsAppUrl = savedOrder
    ? buildWhatsAppOrderUrl(
        STUDIO_CONTACT.whatsappNumber,
        `Order ${savedOrder.reference}\nName: ${savedOrder.name}\nPhone: +91 ${savedOrder.normalizedPhone}\nService: ${savedOrder.service}${
          savedOrder.quantity ? `\nQuantity: ${savedOrder.quantity}` : ''
        }\nDetails: ${savedOrder.notes}`
      )
    : quickWhatsAppUrl;

  return (
    <WeddingLeafFrame
      variant="ivory"
      side="single"
      runningHeader="Order & Quote"
      teluguRunningHeader="ఆర్డర్ & కొటేషన్"
      folioNumber="Page 07"
    >
      <div id="order" className="flex h-full flex-col">
        {/* Clean Mode & Studio Desk Bar */}
        <div className="mb-2 flex items-center justify-between gap-2 border-b border-[#D4AF37]/30 pb-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setActiveTab('form')}
              className={`min-h-[30px] rounded-[3px] px-2.5 font-sans-editorial text-[11px] font-medium transition-colors ${
                activeTab === 'form'
                  ? 'border border-[#2B1125] bg-[#2B1125] text-[#F7E3A8]'
                  : 'border border-[#D4AF37]/42 bg-[#FFFBF4] text-[#451C3C] hover:border-[#2B1125]'
              }`}
            >
              Order Form
            </button>
            {currentUser && (
              <button
                type="button"
                data-testid="studio-records-tab"
                onClick={() => setActiveTab('records')}
                className={`min-h-[30px] rounded-[3px] px-2.5 font-sans-editorial text-[11px] font-medium transition-colors ${
                  activeTab === 'records'
                    ? 'border border-[#2B1125] bg-[#2B1125] text-[#F7E3A8]'
                    : 'border border-[#D4AF37]/42 bg-[#FFFBF4] text-[#451C3C] hover:border-[#2B1125]'
                }`}
              >
                {isAdmin ? 'Admin Desk' : 'My Orders'}
              </button>
            )}
          </div>

          {currentUser ? (
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex min-h-[30px] items-center gap-1 rounded-[3px] border border-[#220D1D]/25 bg-[#FFFBF4] px-2.5 font-sans-editorial text-[10.5px] font-medium text-[#451C3C] hover:border-[#220D1D]"
            >
              <LogOut className="h-3 w-3" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          ) : (
            <button
              type="button"
              data-testid="desk-signin-btn"
              onClick={handleSignIn}
              className="inline-flex min-h-[30px] items-center gap-1 rounded-[3px] border border-[#D4AF37]/45 bg-[#FFFBF4] px-2.5 font-sans-editorial text-[10.5px] font-medium text-[#5E234E] hover:border-[#2B1125]"
            >
              <LogIn className="h-3 w-3 text-[#8A5A12]" aria-hidden="true" />
              <span>Studio Desk</span>
            </button>
          )}
        </div>

        {activeTab === 'records' && currentUser ? (
          <div className="flex min-h-0 flex-1 flex-col">
            <div className="flex items-center justify-between gap-2 pb-2">
              <div>
                <h2 className="font-editorial text-base font-semibold text-[#220D1D]">
                  {isAdmin ? 'Studio Order Queue' : 'Your Saved Orders'}
                </h2>
                <p className="font-sans-editorial text-[11px] text-[#5E234E]">
                  {currentUser.email}
                </p>
              </div>
              {isAdmin && (
                <span className="inline-flex items-center gap-1 font-sans-editorial text-[10px] font-semibold tracking-[0.08em] uppercase text-[#8A5A12]">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Admin</span>
                </span>
              )}
            </div>

            {ordersError && (
              <p
                role="alert"
                className="mb-2 rounded-[4px] border border-red-300 bg-red-50 px-3 py-1.5 font-sans-editorial text-xs text-red-800"
              >
                {ordersError}
              </p>
            )}

            {ordersLoading ? (
              <div className="flex flex-1 items-center justify-center gap-2 font-sans-editorial text-xs text-[#451C3C]">
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Loading saved orders...</span>
              </div>
            ) : orders.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center rounded-[4px] border border-[#D4AF37]/34 bg-[#FFFBF4] p-4 text-center">
                <p className="font-sans-editorial text-xs text-[#220D1D]/82">
                  No orders saved under this account yet.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('form')}
                  className="mt-3 min-h-[38px] rounded-[4px] bg-[#2B1125] px-4 font-sans-editorial text-xs font-medium text-[#F7E3A8]"
                >
                  Place New Order
                </button>
              </div>
            ) : (
              <div className="flex-1 space-y-2 overflow-y-auto pr-0.5">
                {orders.map((ord) => (
                  <div
                    key={ord.id}
                    className="rounded-[4px] border border-[#D4AF37]/38 bg-[#FFFBF4] p-3 font-sans-editorial text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold tracking-[0.06em] text-[#220D1D] tabular-nums">
                        {ord.reference}
                      </span>
                      {isAdmin ? (
                        <select
                          aria-label={`Update status for ${ord.reference}`}
                          value={ord.status}
                          disabled={updatingOrderId === ord.id}
                          onChange={(e) =>
                            void handleStatusChange(ord.id, e.target.value as OrderStatus)
                          }
                          className="rounded-[3px] border border-[#D4AF37]/55 bg-white px-2 py-0.5 text-[10.5px] font-medium text-[#220D1D]"
                        >
                          {STATUS_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#5E234E]">
                          {ord.status.replace('_', ' ')}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 font-medium text-[#220D1D]">
                      {ord.name} &middot; +91 {ord.phone}
                    </p>
                    <p className="text-[#451C3C]">
                      {ord.serviceName}
                      {ord.quantity ? ` (${ord.quantity})` : ''}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#220D1D]/76 line-clamp-2">
                      {ord.notes}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : savedOrder ? (
          <div data-testid="order-confirmation-slip" className="space-y-3">
            <div className="border-b border-[#D4AF37]/34 pb-2.5 text-center">
              <p className="font-telugu text-xs text-[#7A203E]">ధన్యవాదాలు · శుభమస్తు</p>
              <h2 className="mt-1 flex items-center justify-center gap-1.5 font-editorial text-lg font-semibold text-[#220D1D]">
                <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                <span>Order Received</span>
              </h2>
              <p className="mt-1 font-sans-editorial text-xs text-[#220D1D]/78">
                Saved to our studio register. Mention this reference on WhatsApp or when calling{' '}
                {STUDIO_CONTACT.phoneDisplay}.
              </p>
            </div>

            <dl className="space-y-1.5 rounded-[4px] border border-[#D4AF37]/40 bg-[#FFFBF4] p-3.5 font-sans-editorial text-xs">
              <div className="flex justify-between gap-4 border-b border-[#D4AF37]/24 pb-2 text-[11px] font-semibold tracking-[0.08em] uppercase text-[#5E234E]">
                <span>Reference</span>
                <span data-testid="order-reference-code" className="tabular-nums text-[#220D1D]">
                  {savedOrder.reference}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#220D1D]/68">Name</dt>
                <dd className="font-medium text-[#220D1D]">{savedOrder.name}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#220D1D]/68">Mobile</dt>
                <dd className="font-medium tabular-nums text-[#220D1D]">
                  +91 {savedOrder.normalizedPhone}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#220D1D]/68">Service</dt>
                <dd className="font-medium text-right text-[#220D1D]">{savedOrder.service}</dd>
              </div>
              {savedOrder.quantity && (
                <div className="flex justify-between gap-4">
                  <dt className="text-[#220D1D]/68">Quantity</dt>
                  <dd className="font-medium tabular-nums text-[#220D1D]">
                    {savedOrder.quantity}
                  </dd>
                </div>
              )}
              <div className="border-t border-[#D4AF37]/24 pt-2">
                <dt className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#5E234E]">
                  Details
                </dt>
                <dd className="mt-0.5 whitespace-pre-line text-xs text-[#220D1D]">
                  {savedOrder.notes}
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <a
                href={confirmedWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-[4px] border border-[#F2C84A] bg-gradient-to-r from-[#D4AF37] via-[#F2C84A] to-[#C89B2B] px-4 font-sans-editorial text-xs font-semibold text-[#170714] transition-all hover:brightness-105"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Send on WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleNewOrder}
                className="min-h-[42px] rounded-[4px] border border-[#220D1D]/30 bg-[#FFFBF4] px-4 font-sans-editorial text-xs font-medium text-[#220D1D] hover:border-[#220D1D]"
              >
                New Order
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="text-center">
              <h2 className="font-editorial text-[clamp(1.06rem,2.1vw,1.26rem)] font-semibold text-[#220D1D]">
                Request a Quote or Order
              </h2>
              <p className="mt-0.5 font-telugu text-[11.5px] text-[#5E234E]">
                శుభలేఖలు, ఆఫ్‌సెట్ ప్రింటింగ్ లేదా మీసేవ వివరాల కొరకు
              </p>
            </div>

            <ShubhaDivider tone="plum" className="my-2" />

            {submitError && (
              <p
                role="alert"
                data-testid="order-submit-error"
                className="mb-2 rounded-[4px] border border-red-300 bg-red-50 px-3 py-1.5 font-sans-editorial text-xs text-red-800"
              >
                {submitError}
              </p>
            )}

            <form onSubmit={(e) => void handleSubmit(e)} noValidate className="space-y-2.5">
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inq-name"
                    className="block font-sans-editorial text-[10px] font-semibold tracking-[0.08em] uppercase text-[#451C3C]"
                  >
                    Full Name *
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    required
                    maxLength={ORDER_SCHEMA_LIMITS.nameMax}
                    value={formData.name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g., Srinivas Rao"
                    className="mt-1 w-full min-h-[36px] rounded-[4px] border border-[#D4AF37]/42 bg-[#FFFBF4] px-2.5 py-1 font-sans-editorial text-xs text-[#220D1D] placeholder:text-[#220D1D]/42 focus:border-[#5E234E] focus:outline-none"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-0.5 font-sans-editorial text-[10.5px] text-red-700">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inq-phone"
                    className="block font-sans-editorial text-[10px] font-semibold tracking-[0.08em] uppercase text-[#451C3C]"
                  >
                    Mobile / WhatsApp *
                  </label>
                  <input
                    id="inq-phone"
                    type="tel"
                    required
                    maxLength={16}
                    value={formData.phone}
                    onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                    placeholder="10-digit mobile"
                    className="mt-1 w-full min-h-[36px] rounded-[4px] border border-[#D4AF37]/42 bg-[#FFFBF4] px-2.5 py-1 font-sans-editorial text-xs tabular-nums text-[#220D1D] placeholder:text-[#220D1D]/42 focus:border-[#5E234E] focus:outline-none"
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-0.5 font-sans-editorial text-[10.5px] text-red-700">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inq-service"
                    className="block font-sans-editorial text-[10px] font-semibold tracking-[0.08em] uppercase text-[#451C3C]"
                  >
                    Service *
                  </label>
                  <select
                    id="inq-service"
                    value={formData.service}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, service: e.target.value }))
                    }
                    className="mt-1 w-full min-h-[36px] rounded-[4px] border border-[#D4AF37]/42 bg-[#FFFBF4] px-2.5 py-1 font-sans-editorial text-xs text-[#220D1D] focus:border-[#5E234E] focus:outline-none"
                  >
                    {STUDIO_SERVICES.map((svc) => (
                      <option key={svc.id} value={svc.title}>
                        {svc.title}
                      </option>
                    ))}
                    <option value="Wedding & Shubhalekha Cards">
                      Wedding &amp; Shubhalekha Cards
                    </option>
                    <option value="Visiting / Business Cards">Visiting / Business Cards</option>
                    <option value="Bill Books & Letterheads">Bill Books &amp; Letterheads</option>
                    <option value="Flex Banner & Signage">Flex Banner &amp; Signage</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inq-qty"
                    className="block font-sans-editorial text-[10px] font-semibold tracking-[0.08em] uppercase text-[#451C3C]"
                  >
                    Quantity
                  </label>
                  <input
                    id="inq-qty"
                    type="text"
                    maxLength={ORDER_SCHEMA_LIMITS.quantityMax}
                    value={formData.quantity}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, quantity: e.target.value }))
                    }
                    placeholder="e.g., 500 cards"
                    className="mt-1 w-full min-h-[36px] rounded-[4px] border border-[#D4AF37]/42 bg-[#FFFBF4] px-2.5 py-1 font-sans-editorial text-xs text-[#220D1D] placeholder:text-[#220D1D]/42 focus:border-[#5E234E] focus:outline-none"
                  />
                  {errors.quantity && (
                    <p role="alert" className="mt-0.5 font-sans-editorial text-[10.5px] text-red-700">
                      {errors.quantity}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="inq-notes"
                  className="block font-sans-editorial text-[10px] font-semibold tracking-[0.08em] uppercase text-[#451C3C]"
                >
                  Details or Event Date *
                </label>
                <textarea
                  id="inq-notes"
                  rows={2}
                  required
                  maxLength={ORDER_SCHEMA_LIMITS.notesMax}
                  value={formData.notes}
                  onChange={(e) => setFormData((prev) => ({ ...prev, notes: e.target.value }))}
                  placeholder="Card style, wedding date, print size, or Meeseva service..."
                  className="mt-1 w-full rounded-[4px] border border-[#D4AF37]/42 bg-[#FFFBF4] px-2.5 py-1.5 font-sans-editorial text-xs text-[#220D1D] placeholder:text-[#220D1D]/42 focus:border-[#5E234E] focus:outline-none"
                />
                {errors.notes && (
                  <p role="alert" className="mt-0.5 font-sans-editorial text-[10.5px] text-red-700">
                    {errors.notes}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  data-testid="order-submit-btn"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-[4px] border border-[#2B1125] bg-[#2B1125] px-4 font-sans-editorial text-xs font-medium text-[#F7E3A8] transition-colors hover:bg-[#451C3C] disabled:opacity-60 whitespace-nowrap"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                      <span>Saving Order...</span>
                    </>
                  ) : (
                    <span>Submit Order Brief</span>
                  )}
                </button>

                <a
                  href={quickWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-1 font-sans-editorial text-xs font-medium text-[#5E234E] underline decoration-[#D4AF37] underline-offset-4 hover:text-[#220D1D]"
                >
                  <span>WhatsApp Directly</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </form>
          </>
        )}
      </div>
    </WeddingLeafFrame>
  );
};

export const BookPageEight: React.FC<{ onCloseCover: () => void }> = ({ onCloseCover }) => {
  const quickWhatsAppUrl = buildWhatsAppOrderUrl(
    STUDIO_CONTACT.whatsappNumber,
    'Namaskaram Saikrishna Graphics & Digital Offset, Hiramandalam. I would like to place a print order or Meeseva inquiry.'
  );

  return (
    <WeddingLeafFrame
      variant="plum"
      side="single"
      runningHeader="Visit & Contact"
      teluguRunningHeader="శుభం భూయాత్"
      folioNumber="Page 08"
    >
      <div id="contact" className="flex h-full flex-col items-center justify-between text-center">
        <div className="w-full">
          <h2 className="font-editorial text-[clamp(1.05rem,2.1vw,1.28rem)] font-semibold text-gold-foil">
            Visit Our Shop
          </h2>

          <ShubhaDivider tone="gold" className="my-1.5" />

          {/* Responsive Embedded Google Map + Exact Destination Actions */}
          <div className="mx-auto mb-2.5 max-w-md overflow-hidden rounded-[4px] border border-[#D4AF37]/42 bg-[#160613]">
            <iframe
              data-testid="studio-map-embed"
              title="Saikrishna Graphics & Digital Offset, Hiramandalam Location Map"
              src={STUDIO_CONTACT.mapsEmbedUrl}
              loading="eager"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[104px] sm:h-[188px] w-full border-0"
            />
            <div className="flex items-center justify-between gap-1.5 border-t border-[#D4AF37]/28 bg-[#1B0917] px-2.5 py-1.5">
              <span className="inline-flex min-w-0 items-center gap-1 truncate font-sans-editorial text-[10.5px] sm:text-[11px] font-medium text-[#FAF4EE]/90">
                <MapPin className="h-3 w-3 shrink-0 text-[#F2C84A]" aria-hidden="true" />
                <span className="truncate">{STUDIO_CONTACT.addressLine1}, 532459</span>
              </span>
              <div className="flex shrink-0 items-center gap-1.5">
                <a
                  href={STUDIO_CONTACT.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="studio-maps-link"
                  className="inline-flex min-h-[26px] sm:min-h-[28px] items-center gap-1 rounded-[3px] border border-[#D4AF37]/50 bg-[#2B1125] px-2 font-sans-editorial text-[9.5px] font-medium text-[#F7E3A8] hover:border-[#F2C84A] hover:bg-[#451C3C]"
                >
                  <ExternalLink className="h-2.5 w-2.5 text-[#F2C84A]" aria-hidden="true" />
                  <span>Open in Maps</span>
                </a>
                <a
                  href={STUDIO_CONTACT.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="studio-directions-link"
                  className="inline-flex min-h-[26px] sm:min-h-[28px] items-center gap-1 rounded-[3px] bg-gradient-to-r from-[#D4AF37] to-[#C89B2B] px-2 font-sans-editorial text-[9.5px] font-semibold text-[#170714] hover:brightness-105"
                >
                  <Navigation className="h-2.5 w-2.5" aria-hidden="true" />
                  <span>Directions</span>
                </a>
              </div>
            </div>
          </div>

          <div className="mx-auto max-w-md space-y-1 sm:space-y-1.5 rounded-[4px] border border-[#D4AF37]/34 bg-[#1B0917]/68 px-3 py-2 text-left">
            <div className="hidden sm:flex items-start gap-2">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F2C84A]" aria-hidden="true" />
              <p className="font-sans-editorial text-[11.5px] leading-snug text-[#FAF4EE]/90">
                {STUDIO_CONTACT.addressLine1}, {STUDIO_CONTACT.addressLine2}
              </p>
            </div>

            <div className="flex items-center gap-2 sm:border-t sm:border-[#D4AF37]/20 sm:pt-1.5">
              <Phone className="h-3.5 w-3.5 shrink-0 text-[#F2C84A]" aria-hidden="true" />
              <div className="flex flex-wrap gap-x-3 gap-y-0.5 font-sans-editorial text-[12px] sm:text-[13px] font-semibold tabular-nums text-white">
                {STUDIO_CONTACT.phones.map((phone) => (
                  <a
                    key={phone.raw}
                    href={`tel:+91${phone.raw}`}
                    className="underline decoration-[#D4AF37]/75 underline-offset-4 hover:text-[#F7E3A8]"
                  >
                    {phone.display}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 border-t border-[#D4AF37]/20 pt-1 sm:pt-1.5">
              <Mail className="h-3.5 w-3.5 shrink-0 text-[#F2C84A]" aria-hidden="true" />
              <div className="flex flex-wrap gap-x-2.5 gap-y-0.5 font-sans-editorial text-[10.5px] sm:text-[11.5px] text-[#FAF4EE]/90">
                {STUDIO_CONTACT.emails.map((email) => (
                  <a
                    key={email}
                    href={`mailto:${email}`}
                    className="underline decoration-[#D4AF37]/60 underline-offset-4 hover:text-[#F7E3A8]"
                  >
                    {email}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 border-t border-[#D4AF37]/20 pt-1 sm:pt-1.5">
              <Clock className="h-3.5 w-3.5 shrink-0 text-[#F2C84A]" aria-hidden="true" />
              <p className="font-sans-editorial text-[10.5px] sm:text-[11.5px] leading-tight text-[#FAF4EE]/88">
                {STUDIO_CONTACT.hoursWeekday} &middot; {STUDIO_CONTACT.hoursSunday}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-1.5 flex flex-col items-center">
          <div className="flex items-center gap-2">
            <SaikrishnaSeal size={32} />
            <p className="text-left font-sans-editorial text-[10.5px] leading-tight text-[#FAF4EE]/78">
              &copy; 2004 {STUDIO_CONTACT.sealName}
            </p>
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] sm:min-h-[40px] items-center gap-1.5 rounded-[4px] border border-[#F2C84A] bg-gradient-to-r from-[#D4AF37] via-[#F2C84A] to-[#C89B2B] px-3.5 font-sans-editorial text-[11px] font-semibold text-[#170714] transition-all hover:brightness-105"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>WhatsApp Shop</span>
            </a>
            <button
              type="button"
              onClick={onCloseCover}
              className="inline-flex min-h-[38px] sm:min-h-[40px] items-center gap-1.5 rounded-[4px] border border-[#D4AF37]/55 bg-[#1B0917]/75 px-3.5 font-sans-editorial text-[11px] font-medium text-[#F7E3A8] transition-colors hover:border-[#F2C84A] hover:bg-[#2E1128]"
            >
              <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Close Cover</span>
            </button>
          </div>
        </div>
      </div>
    </WeddingLeafFrame>
  );
};
