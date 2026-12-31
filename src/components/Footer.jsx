import React from 'react';
import { STORE_CONFIG, buildWhatsAppUrl } from '../config/storeConfig';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './Icons';

export default function Footer() {
  const waHref = buildWhatsAppUrl('السلام عليكم فريق YORU، عندي استفسار حول العطور.');

  return (
    <>
      <footer className="bg-obsidian-950 text-ivory/75 pt-14 pb-8 border-t border-gold-400/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* العلامة */}
            <div className="md:col-span-5 space-y-4">
              <img
                src={STORE_CONFIG.logos.silver}
                alt="YORU Parfums"
                className="h-10 w-auto object-contain"
              />
              <p className="text-sm text-ivory/65 max-w-sm leading-relaxed">
                دار <strong className="text-gold-300">YORU</strong> للعطور الفاخرة للرجال والنساء
                في المغرب. تركيز عالٍ، تغليف راقٍ، وتوصيل سريع لجميع المدن مع الدفع عند الاستلام.
              </p>
              <div className="flex items-center gap-3 pt-1">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="h-10 w-10 rounded-sm border border-gold-400/30 bg-obsidian-900 flex items-center justify-center text-gold-300 hover:bg-[#25D366] hover:border-[#25D366] hover:text-obsidian-950 transition"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                </a>
                <a
                  href={STORE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="h-10 w-10 rounded-sm border border-gold-400/30 bg-obsidian-900 flex items-center justify-center text-gold-300 hover:bg-gold-400 hover:text-obsidian-950 transition"
                >
                  <InstagramIcon className="w-5 h-5" />
                </a>
                {STORE_CONFIG.facebookUrl && (
                  <a
                    href={STORE_CONFIG.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="h-10 w-10 rounded-sm border border-gold-400/30 bg-obsidian-900 flex items-center justify-center text-gold-300 hover:bg-gold-400 hover:text-obsidian-950 transition"
                  >
                    <FacebookIcon className="w-5 h-5" />
                  </a>
                )}
              </div>
            </div>

            {/* روابط سريعة */}
            <div className="md:col-span-3">
              <h3 className="text-sm font-bold text-gold-300 mb-4">الأقسام</h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a href="#men" className="hover:text-white transition">
                    عطور الرجال
                  </a>
                </li>
                <li>
                  <a href="#women" className="hover:text-white transition">
                    عطور النساء
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-white transition">
                    من نحن
                  </a>
                </li>
                <li>
                  <a href="#delivery" className="hover:text-white transition">
                    معلومات التوصيل
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white transition">
                    الأسئلة الشائعة
                  </a>
                </li>
              </ul>
            </div>

            {/* معلومات التواصل */}
            <div className="md:col-span-4 space-y-2.5 text-sm">
              <h3 className="text-sm font-bold text-gold-300 mb-4">معلومات التواصل</h3>
              <p>
                <span className="text-ivory/50">واتساب: </span>
                <span dir="ltr" className="text-white">
                  {STORE_CONFIG.whatsappDisplay}
                </span>
              </p>
              <p>
                <span className="text-ivory/50">إنستغرام: </span>
                <span dir="ltr" className="text-white">
                  {STORE_CONFIG.instagramLabel}
                </span>
              </p>
              {STORE_CONFIG.facebookUrl && (
                <p>
                  <span className="text-ivory/50">فيسبوك: </span>
                  <span className="text-white">{STORE_CONFIG.facebookLabel}</span>
                </p>
              )}
              <p>
                <span className="text-ivory/50">التغطية: </span>
                <span className="text-white">{STORE_CONFIG.location}</span>
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ivory/50">
            <p>© {new Date().getFullYear()} YORU Parfums. جميع الحقوق محفوظة.</p>
            <p>الأسعار بالدرهم المغربي (MAD) • الدفع عند الاستلام</p>
          </div>
        </div>
      </footer>

      {/* زر واتساب العائم (يسار الشاشة لتفادي التداخل مع النصوص العربية يميناً) */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل عبر واتساب"
        className="fixed bottom-5 left-5 z-30 h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-[#25D366] text-obsidian-950 flex items-center justify-center shadow-lg animate-wa-pulse hover:scale-105 transition-transform"
      >
        <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7" />
      </a>
    </>
  );
}
