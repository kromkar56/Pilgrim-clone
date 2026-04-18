import './ProductSection.css';

const sections = {
  'best-sellers': {
    title: "India's Best Sellers",
    subtitle: 'Most loved, highly reviewed, dermatologist tested',
    products: [
      { id: 'bs-1', name: 'Niacinamide 10% Face Serum', price: 499, mrp: 799, off: 38, rating: 4.8, reviews: 2140, img: 'https://cdn.shopify.com/s/files/1/0620/1629/1045/files/1_d35d2da5-6bc6-47b1-8188-f05726489b6f.jpg?v=1767688962', badge: 'BESTSELLER', bg: '#fff9e6' },
      { id: 'bs-2', name: 'Illuminating Moisturizer', price: 349, mrp: 599, off: 42, rating: 4.7, reviews: 1839, img: 'https://cdn.shopify.com/s/files/1/0620/1629/1045/files/glow-illuminating-moisturizer-listing-image.jpg?v=1765804535', badge: 'TOP RATED', bg: '#e6f4ff' },
      { id: 'bs-3', name: 'Argan Oil Shampoo', price: 449, mrp: 749, off: 40, rating: 4.6, reviews: 1560, img: 'https://cdn.shopify.com/s/files/1/0620/1629/1045/files/1.1_1cb3a9a8-bd6c-4c4e-9725-cf33955f40a4.jpg?v=1775817281', badge: '', bg: '#e6fff4' },
      { id: 'bs-4', name: 'Matte Liquid Lipstick', price: 399, mrp: 699, off: 43, rating: 4.7, reviews: 2310, img: 'https://cdn.shopify.com/s/files/1/0620/1629/1045/files/19RUBYFLING_1080x1080_1_08cca480-854f-47da-8745-9d14814ecb0e.jpg?v=1771421874', badge: 'NEW', bg: '#f4e6ff' },
    ],
  },
  'skin-care': {
    title: 'Skin Care',
    subtitle: 'Science-backed formulas for healthy, glowing skin',
    products: [
      { id: 'sc-1', name: 'Illuminating Moisturizer', price: 279, mrp: 449, off: 38, rating: 4.5, reviews: 980, img: 'https://cdn.shopify.com/s/files/1/0620/1629/1045/files/glow-illuminating-moisturizer-listing-image.jpg?v=1765804535', badge: '', bg: '#e6f4ff' },
      { id: 'sc-2', name: 'Niacinamide 10% Serum', price: 599, mrp: 999, off: 40, rating: 4.8, reviews: 1230, img: 'https://cdn.shopify.com/s/files/1/0620/1629/1045/files/1_d35d2da5-6bc6-47b1-8188-f05726489b6f.jpg?v=1767688962', badge: 'BESTSELLER', bg: '#fff9e6' },
      { id: 'sc-3', name: 'Liquid Serum Blush', price: 449, mrp: 699, off: 36, rating: 4.6, reviews: 780, img: 'https://cdn.shopify.com/s/files/1/0620/1629/1045/files/Liquid_Serum_Blush___03_French_Croissant___1080x1080_5.jpg?v=1756068589', badge: '', bg: '#ffe6e6' },
      { id: 'sc-4', name: 'French Red Vine Body Lotion', price: 399, mrp: 699, off: 43, rating: 4.7, reviews: 1450, img: 'https://cdn.shopify.com/s/files/1/0620/1629/1045/files/1_35.jpg?v=1775809934', badge: 'TOP RATED', bg: '#e6fff4' },
    ],
  },
  'hair-care': {
    title: 'Hair Care',
    subtitle: 'From scalp to tip — professional grade haircare',
    products: [
      { id: 'hc-1', name: 'Redensyl Hair Growth Serum', price: 349, mrp: 549, off: 36, rating: 4.7, reviews: 1120, img: 'https://cdn.shopify.com/s/files/1/0620/1629/1045/files/3_5ba25c2a-8de1-44e4-959d-d89b7a48b086.jpg?v=1775824468', badge: 'BESTSELLER', bg: '#fff9e6' },
      { id: 'hc-2', name: 'Argan Oil Shampoo 200ml', price: 279, mrp: 449, off: 38, rating: 4.5, reviews: 890, img: 'https://cdn.shopify.com/s/files/1/0620/1629/1045/files/1.1_1cb3a9a8-bd6c-4c4e-9725-cf33955f40a4.jpg?v=1775817281', badge: '', bg: '#e6f4ff' },
      { id: 'hc-3', name: 'Anti-Dandruff Shampoo', price: 299, mrp: 499, off: 40, rating: 4.6, reviews: 765, img: 'https://cdn.shopify.com/s/files/1/0620/1629/1045/files/1.1._White_background_6db16f75-087c-4b22-884a-75dd06b07372.jpg?v=1775889074', badge: 'NEW', bg: '#e6fff4' },
      { id: 'hc-4', name: 'Hairfall Control Shampoo', price: 399, mrp: 649, off: 38, rating: 4.8, reviews: 2050, img: 'https://cdn.shopify.com/s/files/1/0620/1629/1045/files/1.2_White_background_stamp_605eba87-88c7-4d48-950d-814fd745e9fa.jpg?v=1775486128', badge: 'TOP RATED', bg: '#ffe6f4' },
    ],
  },
};

const defaultSection = sections['best-sellers'];

export default function ProductSection({ page, setActivePage, onAddToCart }) {
  const section = sections[page] || defaultSection;

  return (
    <section className="prod-section">
      <div className="prod-section__inner">
        <div className="prod-section__head">
          <div>
            <h2 className="prod-section__title">{section.title}</h2>
            <p className="prod-section__subtitle">{section.subtitle}</p>
          </div>
          <button className="prod-section__view-all" onClick={() => setActivePage(page)}>
            VIEW ALL →
          </button>
        </div>

        <div className="prod-section__grid">
          {section.products.map((p) => (
            <div className="prod-card" key={p.name}>
              <div className="prod-card__img" style={{ background: p.bg }}>
                {p.badge && <span className="prod-card__badge">{p.badge}</span>}
                <img
                  src={p.img}
                  alt={p.name}
                  className="prod-card__img-photo"
                  loading="lazy"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
                <button className="prod-card__wish" aria-label="Wishlist">♡</button>
              </div>
              <div className="prod-card__body">
                <p className="prod-card__name">{p.name}</p>
                <div className="prod-card__rating">
                  <span className="prod-card__stars">{'★'.repeat(Math.floor(p.rating))}{'☆'.repeat(5 - Math.floor(p.rating))}</span>
                  <span className="prod-card__rating-num">{p.rating}</span>
                  <span className="prod-card__reviews">({p.reviews.toLocaleString()})</span>
                </div>
                <div className="prod-card__price-row">
                  <span className="prod-card__price">₹{p.price}</span>
                  <span className="prod-card__mrp">₹{p.mrp}</span>
                  <span className="prod-card__off">{p.off}% off</span>
                </div>
                <button className="prod-card__btn" onClick={() => onAddToCart && onAddToCart(p)}>ADD TO CART</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
