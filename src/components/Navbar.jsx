import React, { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';

const NAV_LINKS = [
  { href: '#men', label: 'عطور الرجال' },
  { href: '#women', label: 'عطور النساء' },
  { href: '#about', label: 'من نحن' },
  { href: '#delivery', label: 'التوصيل' },
  { href: '#reviews', label: 'آراء العملاء' },
  { href: '#faq', label: 'الأسئلة الشائعة' },
];

export default function Navbar({ cartCount, onOpenCart }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* شريط إعلاني علوي رقيق بالذهب */}
      <div className="bg-gold-400 text-obsidian-950 text-center text-xs font-bold py-2 px-4 tracking-wide">
        توصيل سريع لجميع مدن المغرب (24–48 ساعة) • الدفع عند الاستلام • توصيل مجاني ابتداءً من{' '}
        {STORE_CONFIG.freeShippingThreshold} د.م
      </div>

      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled ? 'glass-nav shadow-luxury' : 'bg-obsidian-950/95 border-b border-gold-400/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* زر القائمة للموبايل */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 rounded-sm border border-gold-400/25 text-gold-200 hover:bg-gold-400/10 transition"
            aria-label="فتح القائمة"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* شعار YORU الرسمي */}
          <a href="#top" className="flex items-center gap-3 shrink-0 group">
            <img
              src={STORE_CONFIG.logos.silver}
              alt="YORU Logo"
              className="h-9 sm:h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <span className="hidden sm:inline-block h-6 w-px bg-gold-400/30" />
            <span className="hidden sm:inline-block text-[11px] text-gold-300/90 font-semibold tracking-wider">
              للعطور الفاخرة
            </span>
          </a>

          {/* روابط سطح المكتب */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="التنقل الرئيسي">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-ivory/80 hover:text-gold-300 transition-colors relative py-1 after:content-[''] after:absolute after:right-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-gold-400 after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* زر السلة */}
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2.5 rounded-sm border border-gold-400/40 bg-obsidian-900 px-3.5 sm:px-4 py-2.5 text-sm font-semibold text-ivory hover:border-gold-300 hover:bg-gold-400/10 transition-all"
            aria-label="فتح سلة التسوق"
          >
            <ShoppingBag className="w-4 h-4 text-gold-300" />
            <span className="hidden sm:inline">السلة</span>
            <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full bg-gold-400 text-obsidian-950 text-xs font-extrabold tabular-nums">
              {cartCount}
            </span>
          </button>
        </div>
      </header>

      {/* قائمة الموبايل الجانبية (RTL) */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
        <aside
          className={`absolute top-0 right-0 h-full w-72 max-w-[82vw] bg-obsidian-900 border-l border-gold-400/20 p-6 flex flex-col transition-transform duration-300 ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between pb-5 border-b border-gold-400/15">
            <img src={STORE_CONFIG.logos.gold} alt="YORU" className="h-8 w-auto" />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="p-2 text-ivory/70 hover:text-gold-300"
              aria-label="إغلاق القائمة"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <nav className="flex flex-col gap-1 py-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 px-2 text-base font-medium text-ivory/90 hover:text-gold-300 border-b border-white/5 transition"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-auto pt-4 border-t border-gold-400/15 text-xs text-ivory/60 space-y-1">
            <p className="text-gold-300 font-semibold">{STORE_CONFIG.brandName} Parfums</p>
            <p>{STORE_CONFIG.location}</p>
          </div>
        </aside>
      </div>
    </>
  );
}
