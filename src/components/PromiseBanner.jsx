import './PromiseBanner.css';

const promises = [
  { icon: '🌿', title: 'No Harmful Chemicals', desc: 'Free from parabens, sulfates & toxins' },
  { icon: '🐰', title: 'Cruelty Free', desc: 'Never tested on animals, ever' },
  { icon: '🌱', title: 'Vegan Friendly', desc: '100% plant-based formulations' },
  { icon: '✅', title: 'FDA Approved', desc: 'Tested and approved for safety' },
  { icon: '🌍', title: 'International Quality', desc: 'Inspired by global beauty secrets' },
];

export default function PromiseBanner() {
  return (
    <section className="promise">
      <div className="promise__inner">
        <h2 className="promise__heading">The Pilgrim Promise</h2>
        <div className="promise__grid">
          {promises.map((p) => (
            <div className="promise__item" key={p.title}>
              <div className="promise__icon">{p.icon}</div>
              <p className="promise__title">{p.title}</p>
              <p className="promise__desc">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
