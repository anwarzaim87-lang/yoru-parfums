/**
 * ============================================================
 * إعدادات متجر YORU المركزية — عدّل هنا فقط!
 * Central Store Configuration — Edit your contact details here
 * ============================================================
 */

export const STORE_CONFIG = {
  brandName: 'YORU',
  brandTagline: 'عطور فاخرة · ثبات استثنائي',
  currency: 'MAD',
  currencyLabel: 'د.م',

  // ✅ رقم الواتساب الخاص بك بصيغة دولية بدون + أو فراغات
  whatsappNumber: '212649270631',
  whatsappDisplay: '+212 649-270631',

  // ✅ روابط مواقع التواصل الاجتماعي
  instagramUrl: 'https://www.instagram.com/yoru_parfume',
  instagramLabel: '@yoru_parfume',
  facebookUrl: '', // ضع رابط فيسبوك هنا إذا أردت إظهاره
  facebookLabel: 'YORU Parfums',

  // البريد الإلكتروني والمدينة
  email: 'contact@yoru-parfums.ma',
  location: 'المغرب — توصيل لجميع المدن',

  // إعدادات التوصيل بالدرهم المغربي (MAD)
  shippingFee: 35,
  freeShippingThreshold: 350,
  deliveryEstimate: '24 إلى 48 ساعة',

  // شعارات البراند (يمكن استبدالها في مجلد public/images)
  logos: {
    gold: './images/yoru-logo-gold.png',
    silver: './images/yoru-logo.png',
    full: './images/yoru-logo-full.jpg',
  },

  // صور الكتالوج الكاملة للعرض الجمالي
  catalogBanners: {
    men: './images/catalog-men.jpg',
    women: './images/catalog-women.jpg',
  },
};

/**
 * تنسيق السعر بالدرهم المغربي
 */
export function formatMAD(amount) {
  const num = Number(amount) || 0;
  return `${num.toLocaleString('en-US')} ${STORE_CONFIG.currencyLabel}`;
}

/**
 * تنظيف رقم الواتساب والتحقق إن كان المستخدم قد أدخل رقمه الحقيقي
 */
export function getCleanWhatsAppNumber() {
  const digits = String(STORE_CONFIG.whatsappNumber || '').replace(/\D/g, '');
  return digits.length >= 8 ? digits : null;
}

/**
 * إنشاء رابط واتساب مباشر مع رسالة جاهزة
 */
export function buildWhatsAppUrl(message) {
  const num = getCleanWhatsAppNumber();
  const encoded = encodeURIComponent(message);
  if (num) {
    return `https://wa.me/${num}?text=${encoded}`;
  }
  return `https://api.whatsapp.com/send?text=${encoded}`;
}
