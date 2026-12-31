import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { DEFAULT_SIZE_LABELS } from '../data/products';
import { MOROCCAN_CITIES } from '../data/content';
import {
  STORE_CONFIG,
  buildWhatsAppUrl,
  formatMAD,
  getCleanWhatsAppNumber,
} from '../config/storeConfig';
import { WhatsAppIcon } from './Icons';

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) {
  // 'cart' | 'checkout' | 'success'
  const [step, setStep] = useState('cart');
  const [form, setForm] = useState({
    name: '',
    phone: '',
    city: MOROCCAN_CITIES[0],
    address: '',
    note: '',
  });
  const [errors, setErrors] = useState({});
  const [lastOrder, setLastOrder] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (cart.length === 0 && step === 'checkout') {
      setStep('cart');
    }
  }, [cart.length, step]);

  const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const isFreeShipping = subtotal >= STORE_CONFIG.freeShippingThreshold && subtotal > 0;
  const shipping = cart.length === 0 ? 0 : isFreeShipping ? 0 : STORE_CONFIG.shippingFee;
  const total = subtotal + shipping;
  const remainingForFree = Math.max(0, STORE_CONFIG.freeShippingThreshold - subtotal);
  const progressPct = Math.min(100, (subtotal / STORE_CONFIG.freeShippingThreshold) * 100);

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 3) {
      next.name = 'المرجو إدخال الاسم الكامل';
    }
    const cleanPhone = form.phone.replace(/[\s\-+]/g, '');
    if (!/^\d{9,15}$/.test(cleanPhone)) {
      next.phone = 'المرجو إدخال رقم هاتف مغربي صحيح (مثال: 0612345678)';
    }
    if (!form.city.trim()) {
      next.city = 'المرجو اختيار المدينة';
    }
    if (!form.address.trim() || form.address.trim().length < 5) {
      next.address = 'المرجو إدخال عنوان التوصيل بالتفصيل';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildOrderMessage = (orderId) => {
    const lines = [
      `السلام عليكم فريق *YORU PARFUMS* ✨`,
      `طلب جديد من الموقع (#${orderId})`,
      ``,
      `━━━━━━━━━━━━━━━━━━`,
      `🛍️ *المنتجات المطلوبة:*`,
    ];
    cart.forEach((item, idx) => {
      lines.push(
        `${idx + 1}. *${item.nameAr}* (${item.nameEn})\n   الحجم: ${
          DEFAULT_SIZE_LABELS[item.size] || item.size
        } | الكمية: ${item.qty} | الثمن: ${formatMAD(item.unitPrice * item.qty)}`
      );
    });
    lines.push(
      `━━━━━━━━━━━━━━━━━━`,
      `💵 المجموع الفرعي: ${formatMAD(subtotal)}`,
      `🚚 التوصيل: ${shipping === 0 ? 'مجاني' : formatMAD(shipping)}`,
      `💰 *الإجمالي عند الاستلام: ${formatMAD(total)}*`,
      ``,
      `👤 *معلومات الزبون:*`,
      `• الاسم: ${form.name.trim()}`,
      `• الهاتف: ${form.phone.trim()}`,
      `• المدينة: ${form.city}`,
      `• العنوان: ${form.address.trim()}`
    );
    if (form.note.trim()) {
      lines.push(`• ملاحظة: ${form.note.trim()}`);
    }
    lines.push(``, `طريقة الدفع: الدفع عند الاستلام (Cash on Delivery)`);
    return lines.join('\n');
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const orderId = `YR-${Math.floor(1000 + Math.random() * 9000)}`;
    const message = buildOrderMessage(orderId);
    const waUrl = buildWhatsAppUrl(message);

    setLastOrder({
      orderId,
      total,
      message,
      waUrl,
      customerName: form.name.trim(),
      city: form.city,
    });

    // فتح رابط واتساب مباشرة في نافذة جديدة
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    onClearCart();
    setStep('success');
  };

  const handleCopyMessage = async () => {
    if (!lastOrder?.message) return;
    try {
      await navigator.clipboard.writeText(lastOrder.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleClose = () => {
    if (step === 'success') {
      setStep('cart');
      setForm({ name: '', phone: '', city: MOROCCAN_CITIES[0], address: '', note: '' });
    }
    onClose();
  };

  const hasValidWhatsApp = Boolean(getCleanWhatsAppNumber());

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-300 ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      {/* الخلفية المعتمة */}
      <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={handleClose} />

      {/* الدرج الجانبي من اليسار (مناسب لواجهة RTL) */}
      <aside
        className={`absolute top-0 left-0 h-full w-full max-w-md bg-obsidian-900 border-r border-gold-400/25 shadow-luxury flex flex-col transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="سلة التسوق وإتمام الطلب"
      >
        {/* الرأس */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gold-400/15 bg-obsidian-950/60">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                className="p-1.5 rounded-sm border border-white/10 text-ivory/80 hover:border-gold-400 hover:text-gold-300"
                aria-label="الرجوع للسلة"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
            <ShoppingBag className="w-5 h-5 text-gold-400" />
            <h2 className="text-lg font-bold text-white">
              {step === 'cart' && 'سلة التسوق'}
              {step === 'checkout' && 'معلومات التوصيل'}
              {step === 'success' && 'تم تجهيز طلبك!'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="p-2 text-ivory/70 hover:text-gold-300 transition"
            aria-label="إغلاق السلة"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* شريط التوصيل المجاني */}
        {step !== 'success' && cart.length > 0 && (
          <div className="px-5 py-3 bg-obsidian-850 border-b border-white/10">
            <div className="flex items-center gap-2 text-xs text-ivory/80">
              <Truck className="w-4 h-4 text-gold-400 shrink-0" />
              {isFreeShipping ? (
                <span className="text-gold-300 font-semibold">
                  مبروك! حصلت على توصيل مجاني لجميع المدن 🎉
                </span>
              ) : (
                <span>
                  أضف <strong className="text-gold-300">{formatMAD(remainingForFree)}</strong>{' '}
                  للحصول على توصيل مجاني
                </span>
              )}
            </div>
            <div className="mt-2 h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-gradient-to-l from-gold-300 to-gold-500 transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* المحتوى حسب الخطوة */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {step === 'cart' && (
            <>
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center text-center py-20 gap-4">
                  <div className="h-16 w-16 rounded-full border border-gold-400/25 bg-obsidian-850 flex items-center justify-center">
                    <ShoppingBag className="w-7 h-7 text-gold-400/70" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-white">سلتك فارغة حالياً</p>
                    <p className="text-sm text-ivory/60 mt-1">
                      تصفّح عطور الرجال والنساء وأضف عطرك المفضّل.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="btn-outline-gold py-2.5 px-6 text-xs mt-2"
                  >
                    تصفّح العطور
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div
                      key={item.key}
                      className="flex gap-3.5 p-3 rounded-sm border border-white/10 bg-obsidian-850/80"
                    >
                      <img
                        src={item.image}
                        alt={item.nameAr}
                        className="w-16 h-20 object-cover rounded-sm bg-ivory shrink-0"
                      />
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-white truncate">{item.nameAr}</p>
                            <p className="text-[11px] text-gold-300/90 mt-0.5">
                              {DEFAULT_SIZE_LABELS[item.size] || item.size}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            className="p-1 text-ivory/45 hover:text-red-400 transition"
                            aria-label="حذف المنتج"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-2">
                          <div className="inline-flex items-center rounded-sm border border-white/15 bg-obsidian-950">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, item.qty - 1)}
                              className="px-2 py-1 text-ivory/75 hover:text-gold-300"
                              aria-label="إنقاص الكمية"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-7 text-center text-xs font-bold tabular-nums">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, item.qty + 1)}
                              className="px-2 py-1 text-ivory/75 hover:text-gold-300"
                              aria-label="زيادة الكمية"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <span className="text-sm font-bold text-gold-300 tabular-nums">
                            {formatMAD(item.unitPrice * item.qty)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {step === 'checkout' && (
            <form id="checkout-form" onSubmit={handleSubmitOrder} className="space-y-4">
              {!hasValidWhatsApp && (
                <div className="rounded-sm border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-200 leading-relaxed">
                  <strong>تنبيه للمالك:</strong> لاستقبال الطلبات مباشرة على رقمك، ضع رقم الواتساب
                  في الملف <code className="font-mono text-amber-100">src/config/storeConfig.js</code>.
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-ivory/80 mb-1.5" htmlFor="cust-name">
                  الاسم الكامل *
                </label>
                <input
                  id="cust-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => {
                    setForm({ ...form, name: e.target.value });
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="مثال: كريم بنعلي"
                  className={`w-full rounded-sm border bg-obsidian-950 px-3.5 py-2.5 text-sm text-white placeholder:text-ivory/35 focus:outline-none ${
                    errors.name ? 'border-red-400' : 'border-gold-400/25 focus:border-gold-400'
                  }`}
                />
                {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-ivory/80 mb-1.5" htmlFor="cust-phone">
                  رقم الهاتف (واتساب) *
                </label>
                <input
                  id="cust-phone"
                  type="tel"
                  dir="ltr"
                  value={form.phone}
                  onChange={(e) => {
                    setForm({ ...form, phone: e.target.value });
                    if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                  }}
                  placeholder="06 12 34 56 78"
                  className={`w-full rounded-sm border bg-obsidian-950 px-3.5 py-2.5 text-sm text-right text-white placeholder:text-ivory/35 focus:outline-none ${
                    errors.phone ? 'border-red-400' : 'border-gold-400/25 focus:border-gold-400'
                  }`}
                />
                {errors.phone && <p className="text-xs text-red-400 mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-ivory/80 mb-1.5" htmlFor="cust-city">
                  المدينة *
                </label>
                <select
                  id="cust-city"
                  value={form.city}
                  onChange={(e) => {
                    setForm({ ...form, city: e.target.value });
                    if (errors.city) setErrors((prev) => ({ ...prev, city: undefined }));
                  }}
                  className="w-full rounded-sm border border-gold-400/25 bg-obsidian-950 px-3.5 py-2.5 text-sm text-white focus:border-gold-400 focus:outline-none"
                >
                  {MOROCCAN_CITIES.map((city) => (
                    <option key={city} value={city} className="bg-obsidian-950">
                      {city}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-ivory/80 mb-1.5" htmlFor="cust-address">
                  عنوان التوصيل *
                </label>
                <textarea
                  id="cust-address"
                  rows={2}
                  value={form.address}
                  onChange={(e) => {
                    setForm({ ...form, address: e.target.value });
                    if (errors.address) setErrors((prev) => ({ ...prev, address: undefined }));
                  }}
                  placeholder="الحي، الشارع، رقم العمارة أو الشقة..."
                  className={`w-full rounded-sm border bg-obsidian-950 px-3.5 py-2.5 text-sm text-white placeholder:text-ivory/35 focus:outline-none resize-none ${
                    errors.address ? 'border-red-400' : 'border-gold-400/25 focus:border-gold-400'
                  }`}
                />
                {errors.address && <p className="text-xs text-red-400 mt-1">{errors.address}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-ivory/80 mb-1.5" htmlFor="cust-note">
                  ملاحظة إضافية (اختياري)
                </label>
                <input
                  id="cust-note"
                  type="text"
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                  placeholder="مثال: التوصيل بعد الساعة 5 مساءً"
                  className="w-full rounded-sm border border-white/15 bg-obsidian-950 px-3.5 py-2.5 text-sm text-white placeholder:text-ivory/35 focus:border-gold-400 focus:outline-none"
                />
              </div>

              <div className="rounded-sm border border-gold-400/20 bg-obsidian-850/90 p-3.5 space-y-1.5 text-xs">
                <p className="font-bold text-gold-300 mb-2">ملخّص الطلب ({cart.length} منتج):</p>
                {cart.map((item) => (
                  <div key={item.key} className="flex justify-between text-ivory/80 gap-2">
                    <span className="truncate">
                      {item.nameAr} × {item.qty} ({DEFAULT_SIZE_LABELS[item.size]})
                    </span>
                    <span className="shrink-0 tabular-nums">
                      {formatMAD(item.unitPrice * item.qty)}
                    </span>
                  </div>
                ))}
                <div className="border-t border-white/10 pt-2 mt-2 flex justify-between text-sm font-bold text-white">
                  <span>المبلغ عند الاستلام</span>
                  <span className="text-gold-300 tabular-nums">{formatMAD(total)}</span>
                </div>
              </div>
            </form>
          )}

          {step === 'success' && lastOrder && (
            <div className="text-center py-6 space-y-4">
              <div className="mx-auto h-16 w-16 rounded-full border border-gold-400 bg-gold-400/15 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-gold-300" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-white">
                  شكراً لك {lastOrder.customerName}!
                </h3>
                <p className="text-xs text-gold-300 font-semibold mt-1" dir="ltr">
                  #{lastOrder.orderId}
                </p>
                <p className="text-sm text-ivory/75 mt-3 leading-relaxed">
                  تم تجهيز رسالة طلبك لتوصيلها إلى <strong>{lastOrder.city}</strong> بمبلغ{' '}
                  <strong className="text-gold-300">{formatMAD(lastOrder.total)}</strong> عند
                  الاستلام.
                </p>
              </div>

              <a
                href={lastOrder.waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-sm bg-[#25D366] px-5 py-3.5 text-sm font-bold text-obsidian-950 hover:bg-[#2ee071] transition"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>فتح واتساب وإرسال الطلب الآن</span>
              </a>

              <button
                type="button"
                onClick={handleCopyMessage}
                className="btn-outline-gold w-full py-2.5 text-xs"
              >
                {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'تم نسخ رسالة الطلب بنجاح' : 'نسخ نص الطلب'}</span>
              </button>

              <pre className="text-right text-[11px] text-ivory/70 bg-obsidian-950 border border-white/10 rounded-sm p-3 whitespace-pre-wrap leading-relaxed font-arabic max-h-52 overflow-y-auto">
                {lastOrder.message}
              </pre>

              <button
                type="button"
                onClick={handleClose}
                className="text-xs text-gold-300 underline underline-offset-4 pt-2"
              >
                العودة لمتابعة التسوق
              </button>
            </div>
          )}
        </div>

        {/* التذييل والأزرار */}
        {cart.length > 0 && step !== 'success' && (
          <div className="border-t border-gold-400/20 bg-obsidian-950 px-5 py-4 space-y-3">
            <div className="space-y-1.5 text-xs sm:text-sm">
              <div className="flex justify-between text-ivory/70">
                <span>المجموع الفرعي</span>
                <span className="tabular-nums">{formatMAD(subtotal)}</span>
              </div>
              <div className="flex justify-between text-ivory/70">
                <span>التوصيل</span>
                <span className={shipping === 0 ? 'text-green-400 font-semibold' : 'tabular-nums'}>
                  {shipping === 0 ? 'مجاني' : formatMAD(shipping)}
                </span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-white pt-2 border-t border-white/10">
                <span>الإجمالي</span>
                <span className="text-gold-300 tabular-nums">{formatMAD(total)}</span>
              </div>
            </div>

            {step === 'cart' ? (
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="btn-gold w-full"
                >
                  <span>متابعة لإتمام الطلب</span>
                </button>
                <button
                  type="button"
                  onClick={onClearCart}
                  className="w-full py-1.5 text-xs text-ivory/45 hover:text-red-400 transition"
                >
                  إفراغ السلة
                </button>
              </div>
            ) : (
              <button
                type="submit"
                form="checkout-form"
                className="w-full inline-flex items-center justify-center gap-2 rounded-sm bg-[#25D366] px-5 py-3.5 text-sm font-bold text-obsidian-950 transition hover:bg-[#2ee071] active:scale-[0.98]"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>تأكيد وإرسال الطلب عبر واتساب</span>
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
