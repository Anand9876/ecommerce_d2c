import React, { useState } from 'react';
import { ShieldCheck, Truck, X } from 'lucide-react';
import ProductArt from './ProductArt';
import AddToCartControl from './AddToCartControl';
import { formatINR } from '../../utils/productHelpers';

export default function QuickView({ product, onClose }) {
  const [color, setColor] = useState(product.color);

  return <div className="modal-backdrop" onClick={onClose}>
    <div className="quick-modal" onClick={(event) => event.stopPropagation()}>
      <button className="modal-close" onClick={onClose}><X size={20} /></button>
      <div className="modal-art"><ProductArt type={product.image} /></div>
      <div className="modal-content">
        <span className="category-label">{product.category}</span>
        <h2>{product.name}</h2>
        <div className="modal-price">{formatINR(product.price)} {product.oldPrice && <del>{formatINR(product.oldPrice)}</del>}</div>
        <p>{product.description}</p>
        <div className="option"><span>Choose your color</span><div className="option-row">{product.colors.map((item, index) => <button key={item} className={color === item ? 'option-chip selected' : 'option-chip'} onClick={() => setColor(item)}><i className={`mini-swatch swatch-${index}`} />{item}</button>)}</div></div>
        <AddToCartControl product={product} variant={color} className="button primary full" />
        <div className="benefits"><span><Truck size={15} /> Ships in 1–2 days</span><span><ShieldCheck size={15} /> 1 year warranty</span></div>
      </div>
    </div>
  </div>;
}
