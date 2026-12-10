import React from 'react';
import ProductArt from '../common/ProductArt';
import AddToCartControl from '../common/AddToCartControl';

export default function ModelViewer({ product }) { return <div className="model-viewer"><div className="model-orbit"><ProductArt type={product.image} /></div><div className="model-label"><span>Interactive product view</span><strong>{product.name}</strong><AddToCartControl product={product} className="model-add-control" /></div></div>; }
