import React, { useEffect, useState } from 'react';
import { Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { DEFAULT_SIZE_LABELS } from '../data/products';
import { buildWhatsAppUrl, formatMAD } from '../config/storeConfig';
import { WhatsAppIcon } from './Icons';

export default function ProductModal({ product, initialSize = '50ml', onClose, onAddToCart }) {
  const [size, setSize] = useState(initialSize);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setSize(initialSize || '50ml');
    setQty(1);
  }, [product, initialSize]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  if (!product) return null;

  const unitPrice = product.prices[size] ?? product.prices['50ml'];
  const totalPrice = unitPrice * qty;

  const handleDirectWhatsApp = () => {
    const msg = [
      `السلام عليكم فريق *YORU* 👋`,
      `أرغب في طلب العطر التالي مباشرة:`,
      ``,
      `• *${product.nameAr}* (${product.nameEn})`,
      `• الحجم: ${DEFAULT_SIZE_LABELS[size]}`,
      `• الكمية: ${qty}`,
      `• المجموع: ${formatMAD(totalPrice)}`,
      ``,
      `المرجو تأكيد التوصيل والدفع عند الاستلام. شكراً!`,
    ].join('\n');
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-sm border border-gold-400/35 bg-obsidian-900 shadow-luxury grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 left-3 z-10 flex h-9 w-9 items-center justify-center rounded-sm border border-gold-400/30 bg-obsidian-950/90 text-ivory hover:border-gold-300 hover:text-gold-300 transition"
          aria-label="إغلاق"
        >
          <X className="w-5 h-5" />
        </button>

        {/* صورة العطر */}
        <div className="md:col-span-5 bg-ivory min-h-[280px]">
          <img
            src={product.image}
            alt={product.nameAr}
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* التفاصيل */}
        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col gap-5">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xs font-semibold text-gold-300 border border-gold-400/35 bg-gold-400/10 px-2.5 py-0.5 rounded-sm">
                {product.gender === 'men' ? 'عطر رجالي' : 'عطر نسائي'}
              </span>
              <span className="font-serif text-xs text-ivory/50" dir="ltr">
                {product.code}
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">{product.nameAr}</h3>
            <p className="font-serif text-sm tracking-[0.16em] text-gold-300 uppercase mt-0.5" dir="ltr">
              {product.nameEn}
            </p>
            <p className="text-xs text-ivory/65 mt-2">{product.inspiredBy}</p>
          </div>

          <p className="text-sm text-ivory/80 leading-relaxed">{product.description}</p>

          {/* الهرم العطري */}
          <div className="space-y-2.5 py-4 border-y border-white/10 text-xs sm:text-sm">
            <div className="flex gap-3">
              <span className="w-20 shrink-0 font-bold text-gold-300">المقدمة:</span>
              <span className="text-ivory/85">{product.notes.top}</span>
            </div>
            <div className="flex gap-3">
              <span className="w-20 shrink-0 font-bold text-gold-300">القلب:</span>
              <span className="text-ivory/85">{product.notes.heart}</span>
            </div>
            <div className="flex gap-3">
              <span className="w-20 shrink-0 font-bold text-gold-300">القاعدة:</span>
              <span className="text-ivory/85">{product.notes.base}</span>
            </div>
          </div>

          {/* مؤشرات الثبات والفوحان */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-ivory/70">الثبات</span>
                <span className="text-gold-300 font-bold tabular-nums">{product.longevity}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-l from-gold-300 to-gold-500 rounded-full"
                  style={{ width: `${product.longevity}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-ivory/70">الفوحان والقوة</span>
                <span className="text-gold-300 font-bold tabular-nums">{product.intensity}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-l from-gold-300 to-gold-500 rounded-full"
                  style={{ width: `${product.intensity}%` }}
                />
              </div>
            </div>
          </div>

          {/* اختيار الحجم */}
          <div>
            <p className="text-xs font-semibold text-ivory/75 mb-2">اختر الحجم المناسب:</p>
            <div className="grid grid-cols-2 gap-3">
              {['20ml', '50ml'].map((sz) => {
                const active = size === sz;
                return (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSize(sz)}
                    className={`rounded-sm border p-3 text-center transition ${
                      active
                        ? 'border-gold-400 bg-gold-400/15 text-gold-200'
                        : 'border-white/10 bg-obsidian-850 text-ivory/75 hover:border-gold-400/40'
                    }`}
                  >
                    <span className="block text-sm font-bold">{DEFAULT_SIZE_LABELS[sz]}</span>
                    <span className="block text-xs mt-0.5 text-gold-300 tabular-nums">
                      {formatMAD(product.prices[sz])}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* الكمية والسعر + الأزرار */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="inline-flex items-center rounded-sm border border-gold-400/30 bg-obsidian-950">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="p-2.5 text-ivory/75 hover:text-gold-300"
                aria-label="إنقاص الكمية"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-10 text-center text-sm font-bold tabular-nums">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                className="p-2.5 text-ivory/75 hover:text-gold-300"
                aria-label="زيادة الكمية"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <div className="text-left">
              <span className="block text-[11px] text-ivory/50">المجموع</span>
              <span className="text-2xl font-extrabold text-gold-300 tabular-nums">
                {formatMAD(totalPrice)}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                onAddToCart(product, size, qty);
                onClose();
              }}
              className="btn-gold w-full"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>أضف إلى السلة</span>
            </button>
            <button
              type="button"
              onClick={handleDirectWhatsApp}
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#25D366] px-5 py-3.5 text-sm font-bold text-obsidian-950 transition hover:bg-[#2ee071] active:scale-[0.98]"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>اطلب عبر واتساب</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
