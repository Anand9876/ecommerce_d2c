import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export default function AddToCartControl({ product, variant = product.color, className = '' }) {
  const { add, change, getQuantity } = useCart();
  const [feedback, setFeedback] = useState(false);
  const quantity = getQuantity(product.id, variant);

  const stop = (event) => event.stopPropagation();
  const confirmAdded = () => {
    setFeedback(true);
    window.setTimeout(() => setFeedback(false), 1400);
  };

  if (!quantity) {
    return <div className="cart-control-wrap"><button className={`add-to-cart-control ${className}`} onClick={(event) => { stop(event); add(product, variant); confirmAdded(); }} aria-label={`Add ${product.name} to cart`}>
      Add to cart <Plus size={15} />
    </button>{feedback && <span className="cart-feedback" role="status">Added to cart</span>}</div>;
  }

  return <div className="cart-control-wrap"><div className={`quantity-control ${className}`} onClick={stop} aria-label={`${product.name} quantity`}>
    <button onClick={() => change(product.id, -1, variant)} aria-label={`Decrease ${product.name} quantity`}><Minus size={14} /></button>
    <span>{quantity}</span>
    <button onClick={() => { change(product.id, 1, variant); confirmAdded(); }} aria-label={`Increase ${product.name} quantity`}><Plus size={14} /></button>
  </div>{feedback && <span className="cart-feedback" role="status">Added to cart</span>}</div>;
}
