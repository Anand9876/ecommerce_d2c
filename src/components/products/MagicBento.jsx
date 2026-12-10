import React from 'react';
import ProductArt from '../common/ProductArt';
export default function MagicBento({ items, onSelect }) { return <section className="magic-bento"><div className="bento-intro"><span className="eyebrow">GetIt / curated</span><h2>Small joys,<br /><em>well arranged.</em></h2></div>{items.slice(0, 4).map((item, index) => <button key={item.id} className={`bento-cell bento-${index}`} onClick={() => onSelect(item)}><ProductArt type={item.image} /><span><small>{item.category}</small><strong>{item.name}</strong></span></button>)}</section>; }
