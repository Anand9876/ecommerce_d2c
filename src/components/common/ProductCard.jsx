import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import ProductArt from './ProductArt';
import AddToCartControl from './AddToCartControl';
import { formatINR } from '../../utils/productHelpers';

export default function ProductCard({ product, onAdd, onQuickView }) {
  return <article className="product-card api-card" onDoubleClick={() => onQuickView(product)} title="Double-click to view full product details">
    <div className="card-visual"><img className="api-card-image" src={product.thumbnail} alt={product.name} loading="lazy" onError={(event) => { event.currentTarget.style.display = 'none'; }} /><ProductArt type={product.image} />{product.badge && <span className="badge">{product.badge}</span>}<button className="quick-view" onClick={() => onQuickView(product)}>View details <ArrowUpRight size={14} /></button></div>
    <div className="card-meta"><div><span className="category-label">{product.category}</span><h3>{product.name}</h3></div><strong>{formatINR(product.price)}</strong></div><p>{product.description}</p>
    <div className="card-bottom"><div className="mini-swatches">{product.colors.map((color, index) => <span key={color} className={`mini-swatch swatch-${index}`} title={color} />)}</div><AddToCartControl product={product} className="card-add-control" /></div>
  </article>;
}
