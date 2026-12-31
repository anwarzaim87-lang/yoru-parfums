import React, { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { DEFAULT_SIZE_LABELS, MEN_PRODUCTS, WOMEN_PRODUCTS } from './data/products';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductSection from './components/ProductSection';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import CatalogLightbox from './components/CatalogLightbox';
import InfoSections from './components/InfoSections';
import Footer from './components/Footer';

const STORAGE_KEY = 'yoru_cart_v2';

export default function App() {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [quickView, setQuickView] = useState(null); // { product, size }
  const [posterKey, setPosterKey] = useState(null); // 'men' | 'women' | null
  const [toast, setToast] = useState('');

  // حفظ السلة تلقائياً في localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // تجاهل أخطاء التخزين المحلي
    }
  }, [cart]);

  // إشعار سريع عند الإضافة للسلة
  const triggerToast = (msg) => {
    setToast(msg);
    window.clearTimeout(window.__yoruToastTimer);
    window.__yoruToastTimer = window.setTimeout(() => setToast(''), 2600);
  };

  const handleAddToCart = (product, size = '50ml', qtyToAdd = 1) => {
    const key = `${product.id}-${size}`;
    const unitPrice = product.prices[size] ?? product.prices['50ml'];
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, qty: item.qty + qtyToAdd } : item
        );
      }
      return [
        ...prev,
        {
          key,
          id: product.id,
          nameAr: product.nameAr,
          nameEn: product.nameEn,
          image: product.image,
          size,
          unitPrice,
          qty: qtyToAdd,
        },
      ];
    });
    triggerToast(`تمت إضافة ${product.nameAr} (${DEFAULT_SIZE_LABELS[size]}) إلى السلة`);
  };

  const handleUpdateQty = (key, newQty) => {
    if (newQty <= 0) {
      setCart((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.key === key ? { ...item, qty: newQty } : item))
    );
  };

  const handleRemoveItem = (key) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearCart = () => setCart([]);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen flex flex-col bg-obsidian-950 text-ivory" dir="rtl">
      <Navbar cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />

      <main className="flex-1">
        <Hero onOpenPoster={setPosterKey} />

        {/* قسم عطور الرجال */}
        <ProductSection
          id="men"
          eyebrow="MEN'S COLLECTION"
          title="عطور الرجال"
          subtitle="10 عطور رجالية فاخرة مستوحاة من أرقى العطور العالمية، متوفرة في حجمي 20 مل (30 د.م) و50 مل (60 د.م)."
          products={MEN_PRODUCTS}
          families={['all', 'fresh', 'amber', 'woody']}
          onAddToCart={handleAddToCart}
          onQuickView={(product, size) => setQuickView({ product, size })}
          onOpenPoster={setPosterKey}
          posterKey="men"
        />

        {/* فاصل ذهبي أنيق */}
        <div className="gold-divider max-w-5xl mx-auto opacity-60" />

        {/* قسم عطور النساء */}
        <ProductSection
          id="women"
          eyebrow="COLLECTION PRIVÉE · FEMME"
          title="عطور النساء"
          subtitle="10 عطور نسائية ساحرة بتوليفات زهرية وعنبرية وفاكهية تدوم طويلاً، متوفرة في حجمي 20 مل (30 د.م) و50 مل (60 د.م)."
          products={WOMEN_PRODUCTS}
          families={['all', 'floral', 'amber', 'fresh', 'woody']}
          onAddToCart={handleAddToCart}
          onQuickView={(product, size) => setQuickView({ product, size })}
          onOpenPoster={setPosterKey}
          posterKey="women"
          altBg
        />

        <InfoSections />
      </main>

      <Footer />

      {/* نافذة تفاصيل العطر */}
      <ProductModal
        product={quickView?.product || null}
        initialSize={quickView?.size || '50ml'}
        onClose={() => setQuickView(null)}
        onAddToCart={handleAddToCart}
      />

      {/* سلة التسوق وإتمام الطلب عبر واتساب */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* معاينة الكتالوج الكامل */}
      <CatalogLightbox posterKey={posterKey} onClose={() => setPosterKey(null)} />

      {/* إشعار إضافة للسلة */}
      <div
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ${
          toast ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <div className="flex items-center gap-2.5 rounded-sm border border-gold-400/60 bg-obsidian-900 px-5 py-3 text-sm font-semibold text-white shadow-luxury whitespace-nowrap">
          <CheckCircle2 className="w-4 h-4 text-gold-300 shrink-0" />
          <span>{toast}</span>
        </div>
      </div>
    </div>
  );
}
