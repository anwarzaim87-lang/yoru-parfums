import React from 'react';
import { ArrowLeft, CheckCircle2, Sparkles, Truck, ShieldCheck } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';

export default function Hero({ onOpenPoster }) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-gold-400/15 bg-gradient-to-b from-obsidian-950 via-obsidian-900 to-obsidian-950"
    >
      {/* إضاءة ذهبية خفيفة في الخلفية */}
      <div
        className="pointer-events-none absolute -top-32 right-1/4 h-[460px] w-[460px] rounded-full bg-gold-400/10 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-[360px] w-[360px] rounded-full bg-white/[0.04] blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* العمود النصي (يمين في RTL) */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-right">
            <div className="flex justify-center lg:justify-start">
              <div className="inline-flex items-center gap-2 rounded-sm border border-gold-400/35 bg-obsidian-850/80 px-4 py-1.5 text-xs font-semibold text-gold-300">
                <Sparkles className="w-3.5 h-3.5" />
                <span>مجموعة Extrait de Parfum الفاخرة</span>
              </div>
            </div>

            {/* شعار YORU الكبير */}
            <div className="flex justify-center lg:justify-start pt-1">
              <img
                src={STORE_CONFIG.logos.gold}
                alt="YORU Luxury Perfumes"
                className="h-16 sm:h-20 lg:h-24 w-auto object-contain drop-shadow-[0_12px_30px_rgba(212,175,100,0.2)]"
              />
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold leading-[1.25] text-white">
              فخامة العطر التي{' '}
              <span className="gold-text-gradient">تترك بصمتك</span> في كل مكان
            </h1>

            <p className="text-base sm:text-lg text-ivory/75 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              اكتشف تشكيلتنا الحصرية من العطور الرجالية والنسائية المستوحاة من أرقى الدور العالمية،
              بتركيز عالٍ وثبات يدوم طويلاً — مع توصيل سريع لجميع مدن المغرب والدفع عند الاستلام.
            </p>

            {/* أزرار التسوق */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <a href="#men" className="btn-gold w-full sm:w-auto">
                <span>تسوق عطور الرجال</span>
                <ArrowLeft className="w-4 h-4" />
              </a>
              <a href="#women" className="btn-outline-gold w-full sm:w-auto">
                <span>تسوق عطور النساء</span>
                <ArrowLeft className="w-4 h-4" />
              </a>
            </div>

            {/* عناصر الثقة للمشتري المغربي */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-gold-400/15">
              <div className="flex items-center justify-center lg:justify-start gap-2 text-xs sm:text-sm text-ivory/80">
                <ShieldCheck className="w-4 h-4 text-gold-400 shrink-0" />
                <span>الدفع عند الاستلام</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-2 text-xs sm:text-sm text-ivory/80">
                <Truck className="w-4 h-4 text-gold-400 shrink-0" />
                <span>توصيل 24–48 ساعة</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-2 text-xs sm:text-sm text-ivory/80">
                <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0" />
                <span>20 مل (30 د.م) • 50 مل (60 د.م)</span>
              </div>
            </div>
          </div>

          {/* معرض الكتالوج المزدوج (الصور الحقيقية التي أرسلها المستخدم!) */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4 sm:gap-5 items-end">
              <button
                type="button"
                onClick={() => onOpenPoster('men')}
                className="group relative rounded-sm overflow-hidden border border-gold-400/30 bg-obsidian-900 shadow-luxury text-right transition-all duration-500 hover:border-gold-300 hover:-translate-y-1.5"
              >
                <div className="aspect-[4/5] overflow-hidden bg-ivory">
                  <img
                    src={STORE_CONFIG.catalogBanners.men}
                    alt="كتالوج عطور الرجال YORU"
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/90 to-transparent p-3.5 sm:p-4">
                  <p className="font-serif text-[11px] tracking-[0.2em] text-gold-300 uppercase">
                    Men&apos;s Collection
                  </p>
                  <p className="text-sm sm:text-base font-bold text-white mt-0.5">
                    كوليكشن الرجال (10 عطور)
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onOpenPoster('women')}
                className="group relative rounded-sm overflow-hidden border border-gold-400/30 bg-obsidian-900 shadow-luxury text-right transition-all duration-500 hover:border-gold-300 hover:-translate-y-1.5 translate-y-4 sm:translate-y-6"
              >
                <div className="aspect-[4/5] overflow-hidden bg-ivory">
                  <img
                    src={STORE_CONFIG.catalogBanners.women}
                    alt="كتالوج عطور النساء YORU"
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/90 to-transparent p-3.5 sm:p-4">
                  <p className="font-serif text-[11px] tracking-[0.2em] text-gold-300 uppercase">
                    Collection Privée
                  </p>
                  <p className="text-sm sm:text-base font-bold text-white mt-0.5">
                    كوليكشن النساء (10 عطور)
                  </p>
                </div>
              </button>
            </div>
            <p className="text-center text-xs text-ivory/50 mt-8 sm:mt-10">
              اضغط على أي كتالوج لمشاهدته بالحجم الكامل
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
