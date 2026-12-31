import React, { useMemo, useState } from 'react';
import { Image as ImageIcon, Search } from 'lucide-react';
import { FAMILY_LABELS } from '../data/products';
import ProductCard from './ProductCard';

export default function ProductSection({
  id,
  eyebrow,
  title,
  subtitle,
  products,
  families,
  onAddToCart,
  onQuickView,
  onOpenPoster,
  posterKey,
  altBg = false,
}) {
  const [activeFamily, setActiveFamily] = useState('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const matchFam = activeFamily === 'all' || p.family === activeFamily;
      if (!matchFam) return false;
      if (!q) return true;
      return (
        p.nameAr.toLowerCase().includes(q) ||
        p.nameEn.toLowerCase().includes(q) ||
        p.inspiredBy.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    });
  }, [products, activeFamily, query]);

  return (
    <section
      id={id}
      className={`py-16 sm:py-24 border-b border-gold-400/15 ${
        altBg ? 'bg-obsidian-900/50' : 'bg-obsidian-950'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* رأس القسم */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="inline-flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-gold-400 uppercase mb-3">
              <span className="h-px w-8 bg-gold-400/70" />
              <span className="font-serif" dir="ltr">
                {eyebrow}
              </span>
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">{title}</h2>
            <p className="text-sm sm:text-base text-ivory/70 mt-2.5 max-w-2xl">{subtitle}</p>
          </div>

          <button
            type="button"
            onClick={() => onOpenPoster(posterKey)}
            className="btn-outline-gold self-start md:self-auto py-2.5 px-4 text-xs"
          >
            <ImageIcon className="w-4 h-4" />
            <span>عرض الكتالوج الكامل</span>
          </button>
        </div>

        {/* شريط التصفية والبحث */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-8 border-b border-white/10">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {families.map((fam) => {
              const active = activeFamily === fam;
              return (
                <button
                  key={fam}
                  type="button"
                  onClick={() => setActiveFamily(fam)}
                  className={`whitespace-nowrap rounded-sm border px-4 py-2 text-xs font-semibold transition-all ${
                    active
                      ? 'border-gold-400 bg-gold-400 text-obsidian-950'
                      : 'border-white/10 bg-obsidian-900 text-ivory/75 hover:border-gold-400/50 hover:text-gold-200'
                  }`}
                >
                  {FAMILY_LABELS[fam] || fam}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-gold-400/75 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث باسم العطر أو الإلهام..."
              className="w-full rounded-sm border border-gold-400/20 bg-obsidian-900 pr-10 pl-4 py-2.5 text-sm text-white placeholder:text-ivory/40 focus:border-gold-400 focus:outline-none transition"
            />
          </div>
        </div>

        {/* شبكة البطاقات */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-gold-400/25 rounded-sm bg-obsidian-900/40">
            <p className="text-ivory/75 mb-3">لم يتم العثور على عطر يطابق بحثك.</p>
            <button
              type="button"
              onClick={() => {
                setActiveFamily('all');
                setQuery('');
              }}
              className="text-sm font-semibold text-gold-300 underline underline-offset-4"
            >
              إعادة عرض جميع العطور
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 min-[440px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
