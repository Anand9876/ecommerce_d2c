import React from 'react';
import { useState } from 'react';
import ProductArt from '../common/ProductArt';
import AddToCartControl from '../common/AddToCartControl';
import { formatINR } from '../../utils/productHelpers';

export default function HoloCard({ product, onOpenProduct }) { const [tilt, setTilt] = useState({ x: 0, y: 0 }); return <article className="holo-card" onClick={() => onOpenProduct(product)} onMouseMove={(event) => { const box = event.currentTarget.getBoundingClientRect(); setTilt({ x: (event.clientY - box.top - box.height / 2) / 12, y: (box.left + box.width / 2 - event.clientX) / 12 }); }} onMouseLeave={() => setTilt({ x: 0, y: 0 })} style={{ transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}><div className="holo-art"><ProductArt type={product.image} /><span className="holo-shine" /></div><div className="holo-meta"><span>{product.category}</span><strong>{product.name}</strong><small>{formatINR(product.price)}</small></div><AddToCartControl product={product} className="holo-add-control" /></article>; }
