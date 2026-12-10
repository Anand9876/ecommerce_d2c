import React from 'react';
import { Minus, Plus, ShoppingBag, X } from 'lucide-react';
import ProductArt from '../components/common/ProductArt';
import GlassSurface from '../components/common/GlassSurface';
import SpecularButton from '../components/common/SpecularButton';
import { formatINR } from '../utils/productHelpers';
import { useCart } from '../context/CartContext';

export default function CartPage({ onCheckout, onBrowse, onSelect }) {
  const { cart, change, remove, clear } = useCart();

  return <main className="page-content cart-page">
    <div className="page-heading"><span className="eyebrow">Your bag</span><h1>Ready when<br /><em>you are.</em></h1></div>
    {cart.length ? <div className="cart-list">
      {cart.map((item) => <div className="cart-row" key={`${item.id}-${item.variant}`} onClick={() => onSelect(item.product)} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') onSelect(item.product); }} role="link" tabIndex="0">
        <ProductArt type={item.product.image} image={item.product.thumbnail || item.product.images?.[0] || item.imageUrl} />
        <div><small>{item.product.category}</small><h3>{item.product.name}</h3><strong>{formatINR(item.product.price)} each</strong><div className="cart-quantity"><button onClick={(event) => { event.stopPropagation(); change(item.id, -1, item.variant); }} aria-label={`Decrease ${item.product.name} quantity`}><Minus size={14} /></button><span>Quantity: {item.quantity}</span><button onClick={(event) => { event.stopPropagation(); change(item.id, 1, item.variant); }} aria-label={`Increase ${item.product.name} quantity`}><Plus size={14} /></button></div></div>
        <button onClick={(event) => { event.stopPropagation(); remove(item.id, item.variant); }} aria-label={`Remove ${item.product.name}`}><X size={16} /></button>
      </div>)}
      <button className="button secondary cart-clear" onClick={clear}>Remove all items</button>
      <SpecularButton onClick={onCheckout}>Checkout <span>↗</span></SpecularButton>
    </div> : <GlassSurface className="empty-state"><ShoppingBag size={30} /><p>Your bag is waiting for its next favorite thing.</p><button className="button primary" onClick={onBrowse}>Explore products</button></GlassSurface>}
  </main>;
}
