import React, { useState } from 'react';
import { Eye, ShoppingBag, Sparkles } from 'lucide-react';
import { DEFAULT_SIZE_LABELS } from '../data/products';
import { formatMAD } from '../config/storeConfig';

export default function ProductCard({ product, onAddToCart, onQuickView }) {
  const [selectedSize, setSelectedSize] = useState('50ml');
  const currentPrice = product.prices[selectedSize] ?? product.prices['50ml'];

  return (
    <article className="group flex flex-col rounded-sm border border-gold-400/20 bg-obsidian-900/90 overflow-hidden transition-all duration-300 hover:border-gold-400/60 hover:-translate-y-1 hover:shadow-luxury">
      {/* صورة العطر الحقيقية (قابلة للاستبدال من src/data/products.js) */}
      <div
        onClick={() => onQuickView(product, selectedSize)}
        className="relative aspect-[3/4] w-full overflow-hidden bg-ivory cursor-pointer"
      >
        <img
          src={product.image}
          alt={product.nameAr}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />

        {/* شارة المنتج */}
        {product.badge && (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-sm bg-obsidian-950/90 border border-gold-400/50 px-2.5 py-1 text-[11px] font-bold text-gold-300 backdrop-blur-sm">
            <Sparkles className="w-3 h-3" />
            {product.badge}
          </span>
        )}

        {/* زر المعاينة السريعة عند التمرير */}
        <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-obsidian-950/85 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-gold-400/70 bg-obsidian-950/90 py-2 text-xs font-semibold text-gold-200">
            <Eye className="w-3.5 h-3.5" />
            عرض التفاصيل والنوتات
          </span>
        </div>
      </div>

      {/* تفاصيل المنتج */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
            {product.nameAr}
          </h3>
          <span className="font-serif text-[11px] tracking-wider text-gold-400/90 shrink-0 pt-1" dir="ltr">
            {product.code}
          </span>
        </div>

        <p className="font-serif text-xs tracking-[0.14em] text-gold-300/85 uppercase mb-1.5" dir="ltr">
          {product.nameEn}
        </p>

        <p className="text-[11px] font-medium text-ivory/65 mb-2.5 border-r-2 border-gold-400/45 pr-2 leading-snug">
          <bdi>{product.inspiredBy}</bdi>
        </p>

        <p className="text-xs sm:text-[13px] text-ivory/75 leading-relaxed line-clamp-2 mb-4">
          {product.description}
        </p>

        {/* اختيار الحجم */}
        <div className="grid grid-cols-2 gap-2 mb-4 mt-auto">
          {['20ml', '50ml'].map((sz) => {
            const active = selectedSize === sz;
            return (
              <button
                key={sz}
                type="button"
                onClick={() => setSelectedSize(sz)}
                className={`rounded-sm border py-1.5 px-2 text-xs font-semibold transition-all ${
                  active
                    ? 'border-gold-400 bg-gold-400/15 text-gold-200'
                    : 'border-white/10 bg-obsidian-850 text-ivory/65 hover:border-gold-400/40 hover:text-white'
                }`}
              >
                {DEFAULT_SIZE_LABELS[sz]} — {product.prices[sz]} د.م
              </button>
            );
          })}
        </div>

        {/* السعر وزر الإضافة للسلة */}
        <div className="flex items-center justify-between gap-2 pt-3 border-t border-white/10">
          <div>
            <span className="block text-[10px] text-ivory/50">الثمن</span>
            <span className="text-base sm:text-lg font-extrabold text-gold-300 tabular-nums">
              {formatMAD(currentPrice)}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onAddToCart(product, selectedSize)}
            className="inline-flex items-center gap-1.5 rounded-sm bg-gold-400 px-3.5 py-2.5 text-xs font-bold text-obsidian-950 transition-all hover:bg-gold-300 hover:shadow-gold active:scale-95 shrink-0"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>أضف للسلة</span>
          </button>
        </div>
      </div>
    </article>
  );
}
