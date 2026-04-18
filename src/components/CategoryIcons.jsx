import './CategoryIcons.css';

const categories = [
  { emoji: '🫧', label: 'Face Wash', page: 'skin-care' },
  { emoji: '🧴', label: 'Moisturizer', page: 'skin-care' },
  { emoji: '☀️', label: 'Sunscreen', page: 'skin-care' },
  { emoji: '✨', label: 'Serum', page: 'skin-care' },
  { emoji: '💆', label: 'Hair Oil', page: 'hair-care' },
  { emoji: '🧖', label: 'Shampoo', page: 'hair-care' },
  { emoji: '💄', label: 'Lipstick', page: 'makeup' },
  { emoji: '🌹', label: 'Perfume', page: 'fragrances' },
  { emoji: '🎁', label: 'Gift Sets', page: 'gifting' },
  { emoji: '🌿', label: 'Vegan', page: 'collections' },
];

export default function CategoryIcons({ setActivePage }) {
  return (
    <section className="categories">
      <div className="categories__inner">
        {categories.map((cat) => (
          <button key={cat.label} className="categories__item" onClick={() => setActivePage(cat.page)}>
            <div className="categories__circle">
              <span className="categories__emoji">{cat.emoji}</span>
            </div>
            <span className="categories__label">{cat.label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
