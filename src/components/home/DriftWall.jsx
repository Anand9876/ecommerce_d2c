import React from 'react';
import ProductArt from '../common/ProductArt';

export default function DriftWall({ items, onSelect }) { return <section className="drift-wall"><div className="drift-heading"><span className="eyebrow">Visual index</span><h2>Objects in<br /><em>their element.</em></h2></div><div className="drift-grid">{items.map((item, index) => <button key={item.id} className={`drift-tile drift-${index}`} onClick={() => onSelect(item)}><ProductArt type={item.image} /><span><small>{item.category}</small><strong>{item.name}</strong></span></button>)}</div></section>; }
