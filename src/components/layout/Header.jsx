import React from 'react';
import { ShoppingBag, Zap } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export default function Header({ pageTitle, onCart }) {
  const { count } = useCart();
  return <header className="page-top"><div className="brand"><span className="brand-mark"><Zap size={15} fill="currentColor" /></span><span>GetIt</span></div><span className="page-name">{pageTitle}</span><button className="mini-cart" onClick={onCart}><ShoppingBag size={17} /> {count}</button></header>;
}
