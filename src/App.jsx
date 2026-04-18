import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSlider from './components/HeroSlider';
import CategoryIcons from './components/CategoryIcons';
import ProductSection from './components/ProductSection';
import PromiseBanner from './components/PromiseBanner';
import Footer from './components/Footer';
import Page from './components/Page';
import CartDrawer from './components/CartDrawer';
import './App.css';

const HOME_PAGES = ['home'];

export default function App() {
  const [activePage, _setActivePage] = useState('home');
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const handlePopState = (e) => {
      _setActivePage(e.state?.page || 'home');
    };
    window.addEventListener('popstate', handlePopState);
    window.history.replaceState({ page: 'home' }, '', '/');
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const setActivePage = (page) => {
    window.history.pushState({ page }, '', `/${page === 'home' ? '' : page}`);
    _setActivePage(page);
  };

  const isHome = HOME_PAGES.includes(activePage);

  /* ── Cart helpers ── */
  const addToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setCartOpen(true);
  };

  const updateQty = (id, qty) => {
    if (qty < 1) { removeItem(id); return; }
    setCartItems((prev) => prev.map((i) => i.id === id ? { ...i, qty } : i));
  };

  const removeItem = (id) => {
    setCartItems((prev) => prev.filter((i) => i.id !== id));
  };

  const cartCount = cartItems.reduce((s, i) => s + i.qty, 0);

  return (
    <div className="app">
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        cartCount={cartCount}
        onCartOpen={() => setCartOpen(true)}
      />

      {/* ── Cart Drawer ── */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={updateQty}
        onRemove={removeItem}
        setActivePage={(p) => { setActivePage(p); setCartOpen(false); }}
      />

      <main className="app__main">
        {isHome ? (
          <>
            <HeroSlider setActivePage={setActivePage} />
            <CategoryIcons setActivePage={setActivePage} />
            <ProductSection page="best-sellers" setActivePage={setActivePage} onAddToCart={addToCart} />

            <section className="promo-strip">
              <div className="promo-strip__inner">
                <div className="promo-strip__card promo-strip__card--teal" onClick={() => setActivePage('skin-care')}>
                  <div>
                    <h3>✨ Skin Care Essentials</h3>
                    <p>Vitamin C · Retinol · SPF</p>
                    <button className="promo-strip__btn">SHOP NOW →</button>
                  </div>
                  <span className="promo-strip__emoji">🧴</span>
                </div>
                <div className="promo-strip__card promo-strip__card--rose" onClick={() => setActivePage('hair-care')}>
                  <div>
                    <h3>💇 Hair Care Pro</h3>
                    <p>Argan · Biotin · Rice Water</p>
                    <button className="promo-strip__btn">SHOP NOW →</button>
                  </div>
                  <span className="promo-strip__emoji">💇</span>
                </div>
              </div>
            </section>

            <ProductSection page="hair-care" setActivePage={setActivePage} onAddToCart={addToCart} />
            <PromiseBanner />
            <ProductSection page="skin-care" setActivePage={setActivePage} onAddToCart={addToCart} />

            <section className="reviews-strip">
              <div className="reviews-strip__inner">
                <h2 className="reviews-strip__title">What Our Customers Say</h2>
                <div className="reviews-strip__grid">
                  {[
                    { name: 'Priya S.', text: 'The Vitamin C serum is absolutely amazing! My skin glows like never before.', stars: 5 },
                    { name: 'Rahul M.', text: 'Best sunscreen I have ever used. No white cast, no greasy feel. Repurchased 4 times!', stars: 5 },
                    { name: 'Sneha K.', text: 'The hair oil reduced my hair fall in just 3 weeks. Highly recommend!', stars: 5 },
                    { name: 'Ananya P.', text: 'Pilgrim products are a game changer. Quality rivals international brands at half the price.', stars: 5 },
                  ].map((r) => (
                    <div className="review-card" key={r.name}>
                      <div className="review-card__stars">{'⭐'.repeat(r.stars)}</div>
                      <p className="review-card__text">"{r.text}"</p>
                      <p className="review-card__name">— {r.name}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        ) : (
          <Page page={activePage} />
        )}
      </main>

      <Footer setActivePage={setActivePage} />
    </div>
  );
}
