import './Pages.css';

const pageConfig = {
  home: {
    title: 'pilgrim — Beauty Reimagined',
    subtitle: 'International quality. No harmful chemicals. No animal testing. Discover your new favourites.',
    emoji: '🌿',
    gradient: 'linear-gradient(135deg, #e8f4f8 0%, #d0ecf7 100%)',
    features: ['🌿 No Harmful Chemicals', '🐰 Cruelty Free', '🌱 Vegan Friendly', '✅ FDA Approved'],
  },
  'best-sellers': {
    title: 'Best Sellers',
    subtitle: "Our community's most-loved products, tried and tested.",
    emoji: '🏆',
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    features: ['⭐ Top rated products', '📦 Fast delivery', '💯 Satisfaction guaranteed', '🔁 Easy returns'],
  },
  'skin-care': {
    title: 'Skin Care',
    subtitle: 'Nourish, protect, and illuminate your skin every day.',
    emoji: '✨',
    gradient: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
    features: ['🧴 Moisturizers & Serums', '☀️ SPF Protection', '💧 Hydration boosters', '🌹 Anti-aging range'],
  },
  'hair-care': {
    title: 'Hair Care',
    subtitle: 'From root to tip — give your hair the care it deserves.',
    emoji: '💇',
    gradient: 'linear-gradient(135deg, #96fbc4 0%, #f9f586 100%)',
    features: ['🧖 Deep conditioning', '🌿 Scalp treatments', '💫 Frizz control', '🔥 Heat protection'],
  },
  makeup: {
    title: 'Makeup',
    subtitle: 'Express yourself with vibrant, long-lasting shades.',
    emoji: '💄',
    gradient: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)',
    features: ['💋 Long-lasting finish', '🌈 100+ shades', '🧴 Skin-friendly formulas', '✨ Buildable coverage'],
  },
  'kits-combos': {
    title: 'Kits & Combos',
    subtitle: 'Save more with our expertly curated beauty bundles.',
    emoji: '🎁',
    gradient: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)',
    features: ['💰 Up to 30% off', '🎀 Gift-ready packaging', '🌟 Curated by experts', '📦 Value bundles'],
  },
  collections: {
    title: 'Collections',
    subtitle: 'Seasonal edits and themed collections for every mood.',
    emoji: '🌸',
    gradient: 'linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)',
    features: ['🌸 Spring/Summer edit', '❄️ Winter care range', '🆕 New arrivals weekly', '🌊 Limited editions'],
  },
  fragrances: {
    title: 'Fragrances',
    subtitle: 'Wear your mood — from fresh florals to deep musks.',
    emoji: '🌸',
    gradient: 'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)',
    features: ['🌹 Floral notes', '🌿 Woody & earthy', '💧 Aquatic freshness', '🌙 Evening indulgence'],
  },
  gifting: {
    title: 'Gifting',
    subtitle: 'Share the love with beautifully packaged gift sets.',
    emoji: '🎀',
    gradient: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
    features: ['🎁 Premium packaging', '📝 Custom messages', '🚀 Same-day delivery', '💝 Corporate gifting'],
  },
  more: {
    title: 'Explore More',
    subtitle: 'Learn about our story, mission, and sustainability pledge.',
    emoji: '🌍',
    gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    features: ['📖 Beauty blog', '🌱 Sustainability', 'ℹ️ Our story', '🤝 Partnerships'],
  },
  search: {
    title: 'Search',
    subtitle: 'Find exactly what you are looking for.',
    emoji: '🔍',
    gradient: 'linear-gradient(135deg, #868f96 0%, #596164 100%)',
    features: ['⚡ Instant results', '🧠 Smart suggestions', '🏷️ Filter by category', '📌 Save searches'],
  },
  account: {
    title: 'My Account',
    subtitle: 'Manage your profile, orders, and preferences.',
    emoji: '👤',
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    features: ['📦 Track orders', '❤️ Wishlist', '💳 Payment methods', '⚙️ Settings'],
  },
  wishlist: {
    title: 'My Wishlist',
    subtitle: 'All your favourite products, saved in one place.',
    emoji: '❤️',
    gradient: 'linear-gradient(135deg, #f78ca0 0%, #f9748f 100%)',
    features: ['💾 Saved items', '🔔 Back in stock alerts', '🎁 Share wishlist', '🛒 Quick add to cart'],
  },
  cart: {
    title: 'Shopping Cart',
    subtitle: 'Ready to checkout? Review your items below.',
    emoji: '🛒',
    gradient: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
    features: ['🏷️ Apply coupons', '🚀 Fast checkout', '💳 Multiple payment options', '📦 Free shipping above ₹499'],
  },
};
const realImages = [
  'https://cdn.shopify.com/s/files/1/0620/1629/1045/files/1_d35d2da5-6bc6-47b1-8188-f05726489b6f.jpg?v=1767688962',
  'https://cdn.shopify.com/s/files/1/0620/1629/1045/files/glow-illuminating-moisturizer-listing-image.jpg?v=1765804535',
  'https://cdn.shopify.com/s/files/1/0620/1629/1045/files/1.1_1cb3a9a8-bd6c-4c4e-9725-cf33955f40a4.jpg?v=1775817281',
  'https://cdn.shopify.com/s/files/1/0620/1629/1045/files/19RUBYFLING_1080x1080_1_08cca480-854f-47da-8745-9d14814ecb0e.jpg?v=1771421874',
  'https://cdn.shopify.com/s/files/1/0620/1629/1045/files/Liquid_Serum_Blush___03_French_Croissant___1080x1080_5.jpg?v=1756068589',
  'https://cdn.shopify.com/s/files/1/0620/1629/1045/files/1_35.jpg?v=1775809934'
];

export default function Page({ page }) {
  const cfg = pageConfig[page] || pageConfig.home;

  return (
    <div className="page">
      {/* Hero */}
      <div className="page__hero" style={{ background: cfg.gradient }}>
        <div className="page__hero-inner">
          <div className="page__hero-emoji">{cfg.emoji}</div>
          <h1 className="page__hero-title">{cfg.title}</h1>
          <p className="page__hero-subtitle">{cfg.subtitle}</p>
          <button className="page__hero-cta">Shop Now →</button>
        </div>
        <div className="page__hero-blobs">
          <div className="page__blob page__blob--1" />
          <div className="page__blob page__blob--2" />
        </div>
      </div>

      {/* Feature Pills */}
      <div className="page__features">
        {cfg.features.map((f) => (
          <div key={f} className="page__feature-pill">{f}</div>
        ))}
      </div>

      {/* Dummy Product Grid */}
      <div className="page__section">
        <h2 className="page__section-title">Featured in {cfg.title}</h2>
        <div className="page__product-grid">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div className="page__product-card" key={i}>
              <div className="page__product-img" style={{ background: cfg.gradient }}>
                <img 
                  src={realImages[i - 1]} 
                  alt="Product representation" 
                  className="page__product-img-real" 
                  loading="lazy" 
                />
              </div>
              <div className="page__product-info">
                <p className="page__product-name">{cfg.title} Bestseller {i}</p>
                <p className="page__product-rating">⭐ 4.{i} (2{i * 13} reviews)</p>
                <div className="page__product-price-row">
                  <span className="page__product-price">₹{(299 + i * 150).toLocaleString()}</span>
                  <span className="page__product-mrp">₹{(599 + i * 150).toLocaleString()}</span>
                  <span className="page__product-discount">{10 + i * 5}% off</span>
                </div>
                <button className="page__product-btn">Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
