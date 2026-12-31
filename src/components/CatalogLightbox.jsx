import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';

export default function CatalogLightbox({ posterKey, onClose }) {
  useEffect(() => {
    if (!posterKey) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [posterKey, onClose]);

  if (!posterKey) return null;

  const isMen = posterKey === 'men';
  const img = isMen ? STORE_CONFIG.catalogBanners.men : STORE_CONFIG.catalogBanners.women;
  const title = isMen ? 'كتالوج عطور الرجال — YORU Men’s Collection' : 'كتالوج عطور النساء — YORU Collection Privée';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative max-w-2xl w-full max-h-[92vh] overflow-y-auto rounded-sm border border-gold-400/40 bg-obsidian-950 p-3 sm:p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 pb-3 mb-3 border-b border-gold-400/20">
          <h3 className="text-sm sm:text-base font-bold text-gold-300">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-sm border border-white/15 text-ivory hover:border-gold-300 hover:text-gold-300"
            aria-label="إغلاق الصورة"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <img src={img} alt={title} className="w-full h-auto rounded-sm" />
      </div>
    </div>
  );
}
