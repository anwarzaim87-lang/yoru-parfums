import React, { useState } from 'react';
import {
  ChevronDown,
  Gift,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react';
import { DELIVERY_FEATURES, FAQ_ITEMS, REVIEWS } from '../data/content';
import { STORE_CONFIG, buildWhatsAppUrl } from '../config/storeConfig';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './Icons';

const ICON_MAP = {
  truck: Truck,
  shield: ShieldCheck,
  gift: Gift,
  sparkles: Sparkles,
};

export default function InfoSections() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      {/* قسم: من نحن */}
      <section
        id="about"
        className="py-16 sm:py-24 bg-obsidian-950 border-b border-gold-400/15"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <div className="relative rounded-sm border border-gold-400/35 bg-black p-6 sm:p-10 shadow-luxury">
                <img
                  src={STORE_CONFIG.logos.full}
                  alt="YORU Brand Logo"
                  className="w-full h-auto object-contain rounded-sm"
                />
                <div className="gold-divider my-6" />
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-xl sm:text-2xl font-extrabold text-gold-300 tabular-nums">+20</p>
                    <p className="text-[11px] text-ivory/65 mt-0.5">عطر فاخر</p>
                  </div>
                  <div className="border-x border-white/10">
                    <p className="text-xl sm:text-2xl font-extrabold text-gold-300 tabular-nums">24–48h</p>
                    <p className="text-[11px] text-ivory/65 mt-0.5">توصيل سريع</p>
                  </div>
                  <div>
                    <p className="text-xl sm:text-2xl font-extrabold text-gold-300 tabular-nums">100%</p>
                    <p className="text-[11px] text-ivory/65 mt-0.5">دفع آمن</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="inline-flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-gold-400 uppercase">
                <span className="h-px w-8 bg-gold-400/70" />
                <span className="font-serif" dir="ltr">
                  ABOUT YORU
                </span>
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-snug">
                من نحن — قصة <span className="gold-text-gradient">YORU</span>
              </h2>
              <p className="text-ivory/80 text-base leading-relaxed">
                انطلقت علامة <strong className="text-gold-300">YORU</strong> في المغرب بشغف واضح:
                تقديم عطور فاخرة مستوحاة من أشهر الدور العالمية، بجودة عالية وثبات استثنائي وبسعر
                مناسب لكل محبي الأناقة.
              </p>
              <p className="text-ivory/75 text-sm sm:text-base leading-relaxed">
                نختار أجود الزيوت العطرية بتركيز <strong className="text-white">Extrait de Parfum</strong>،
                ونقدّم لكم تشكيلة مختارة بعناية تضم 10 عطور رجالية و10 عطور نسائية، بأحجام عملية
                ومناسبة للجميع: <strong className="text-gold-300">20 مل بـ 30 د.م</strong> و{' '}
                <strong className="text-gold-300">50 مل بـ 60 د.م</strong>.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
                <div className="rounded-sm border border-gold-400/20 bg-obsidian-900 p-4">
                  <h3 className="font-bold text-gold-300 text-sm mb-1">ثقة وشفافية</h3>
                  <p className="text-xs text-ivory/70 leading-relaxed">
                    دفع عند الاستلام وخدمة عملاء سريعة ومباشرة عبر واتساب قبل وبعد الشراء.
                  </p>
                </div>
                <div className="rounded-sm border border-gold-400/20 bg-obsidian-900 p-4">
                  <h3 className="font-bold text-gold-300 text-sm mb-1">أناقة التغليف</h3>
                  <p className="text-xs text-ivory/70 leading-relaxed">
                    زجاجات فاخرة بالأسود والذهبي والأبيض تليق بهداياكم ومناسباتكم الخاصة.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* قسم: معلومات التوصيل */}
      <section
        id="delivery"
        className="py-16 sm:py-24 bg-obsidian-900/50 border-b border-gold-400/15"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="inline-flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-gold-400 uppercase mb-3">
              <span className="h-px w-8 bg-gold-400/70" />
              <span className="font-serif" dir="ltr">
                DELIVERY & TRUST
              </span>
              <span className="h-px w-8 bg-gold-400/70" />
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">معلومات التوصيل</h2>
            <p className="text-sm sm:text-base text-ivory/70 mt-2.5">
              تجربة شراء سهلة وسريعة ومضمونة لجميع مدن المغرب.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DELIVERY_FEATURES.map((feat) => {
              const Icon = ICON_MAP[feat.icon] || Sparkles;
              return (
                <div
                  key={feat.title}
                  className="rounded-sm border border-gold-400/20 bg-obsidian-900 p-6 transition-all duration-300 hover:border-gold-400/55 hover:-translate-y-1"
                >
                  <div className="h-12 w-12 rounded-sm border border-gold-400/35 bg-gold-400/10 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-gold-300" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">{feat.title}</h3>
                  <p className="text-xs sm:text-sm text-ivory/70 leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* قسم: آراء العملاء */}
      <section
        id="reviews"
        className="py-16 sm:py-24 bg-obsidian-950 border-b border-gold-400/15"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="inline-flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-gold-400 uppercase mb-3">
              <span className="h-px w-8 bg-gold-400/70" />
              <span className="font-serif" dir="ltr">
                REVIEWS
              </span>
              <span className="h-px w-8 bg-gold-400/70" />
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">آراء عملائنا</h2>
            <p className="text-sm sm:text-base text-ivory/70 mt-2.5">
              ثقة زبنائنا في مختلف مدن المغرب هي أكبر شهادة على جودة عطورنا.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {REVIEWS.map((rev) => (
              <div
                key={rev.id}
                className="flex flex-col rounded-sm border border-gold-400/20 bg-obsidian-900 p-6"
              >
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: rev.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 fill-gold-400 text-gold-400"
                    />
                  ))}
                </div>
                <p className="text-sm text-ivory/85 leading-relaxed flex-1 mb-5">
                  &ldquo;{rev.comment}&rdquo;
                </p>
                <div className="pt-4 border-t border-white/10">
                  <p className="font-bold text-white text-sm">{rev.name}</p>
                  <p className="text-xs text-gold-300/85 mt-0.5">
                    {rev.city} • {rev.perfume}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* قسم: الأسئلة الشائعة */}
      <section
        id="faq"
        className="py-16 sm:py-24 bg-obsidian-900/50 border-b border-gold-400/15"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="inline-flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-gold-400 uppercase mb-3">
              <span className="h-px w-8 bg-gold-400/70" />
              <span className="font-serif" dir="ltr">
                FAQ
              </span>
              <span className="h-px w-8 bg-gold-400/70" />
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">الأسئلة الشائعة</h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const open = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-sm border transition-colors ${
                    open
                      ? 'border-gold-400/55 bg-obsidian-900'
                      : 'border-white/10 bg-obsidian-900/60 hover:border-gold-400/30'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-right font-bold text-sm sm:text-base text-white"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-gold-400 shrink-0 transition-transform duration-300 ${
                        open ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {open && (
                    <div className="px-5 pb-5 text-sm text-ivory/75 leading-relaxed border-t border-white/5 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* قسم: تواصل معنا */}
      <section id="contact" className="py-16 sm:py-20 bg-obsidian-950 border-b border-gold-400/15">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-sm border border-gold-400/30 bg-gradient-to-br from-obsidian-900 via-obsidian-950 to-obsidian-900 p-8 sm:p-12 text-center shadow-luxury">
            <p className="font-serif text-xs tracking-[0.24em] text-gold-400 uppercase mb-3" dir="ltr">
              CONTACT US
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white mb-3">
              محتاج مساعدة فاختيار عطرك؟
            </h2>
            <p className="text-sm sm:text-base text-ivory/75 max-w-xl mx-auto mb-8">
              تواصل معنا مباشرة عبر واتساب، إنستغرام أو فيسبوك — فريق YORU رهن إشارتك لاقتراح
              العطر الأنسب لذوقك.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={buildWhatsAppUrl('السلام عليكم فريق YORU، بغيت مساعدة فاختيار عطر مناسب.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-[#25D366] px-6 py-3.5 text-sm font-bold text-obsidian-950 hover:bg-[#2ee071] transition"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>تواصل عبر واتساب</span>
              </a>
              <a
                href={STORE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-gold px-6 py-3.5"
              >
                <InstagramIcon className="w-5 h-5" />
                <span>إنستغرام</span>
              </a>
              {STORE_CONFIG.facebookUrl && (
                <a
                  href={STORE_CONFIG.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-gold px-6 py-3.5"
                >
                  <FacebookIcon className="w-5 h-5" />
                  <span>فيسبوك</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
