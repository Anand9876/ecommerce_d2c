import React from 'react';
import { productImageRegistry } from '../../utils/productHelpers';

export default function ProductArt({ type, image: providedImage }) {
  const image = providedImage || (typeof type === 'string' && /^https?:\/\//.test(type) ? type : productImageRegistry[type]);
  return <div className={`product-art art-${type}`}>{image ? <img src={image} alt="" loading="lazy" /> : <span className="art-fallback" />}</div>;
}
