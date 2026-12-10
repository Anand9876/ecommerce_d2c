import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import ProductArt from '../common/ProductArt';

export default function FlexCarousel({ items, onSelect }) {
  const [active, setActive] = useState(0);
  if (!items.length) return null;
  const current = items[active % items.length];
  const showPrevious = () => setActive((index) => (index - 1 + items.length) % items.length);
  const showNext = () => setActive((index) => (index + 1) % items.length);

  return (
    <section className="flex-carousel">
      <div className="flex-copy">
        <span className="eyebrow">Studio stories</span>
        <h2>Designed to<br /><em>move with you.</em></h2>
        <p>{current.description}</p>
        <button className="button primary" onClick={() => onSelect(current)}>
          Explore {current.name} <ArrowUpRight size={16} />
        </button>
      </div>
      <div className="flex-stage" aria-label="Studio Stories product carousel">
        <button className="flex-control flex-control-prev" onClick={showPrevious} aria-label="Previous story">←</button>
        <div className="flex-card-main">
          <ProductArt type={current.image} image={current.thumbnail} />
          <strong>{current.name}</strong>
          <span>{current.category}</span>
        </div>
        {items.map((item, index) => (
          <button key={item.id} className={`flex-peek peek-${index}`} onClick={() => setActive(index)} aria-label={`Show ${item.name}`}>
            <ProductArt type={item.image} image={item.thumbnail} />
          </button>
        ))}
        <button className="flex-control flex-control-next" onClick={showNext} aria-label="Next story">→</button>
      </div>
    </section>
  );
}
