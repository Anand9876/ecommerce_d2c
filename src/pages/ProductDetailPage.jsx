import React, { useState } from 'react';
import ProductCard from '../components/common/ProductCard';
import AddToCartControl from '../components/common/AddToCartControl';
import { formatINR } from '../utils/productHelpers';

export default function ProductDetailPage({ product, products, onBack, onSelect }) {
  const [image, setImage] = useState(product.images?.[0] || product.thumbnail);
  const recommendations = products.filter((item) => item.id !== product.id && item.category === product.category).slice(0, 4);

  return <main className="product-detail">
    <button className="back-link" onClick={onBack}>← Back to products</button>
    <div className="detail-grid">
      <div className="detail-gallery"><img src={image} alt={product.name} /><div className="detail-thumbs">{(product.images || [product.thumbnail]).slice(0, 5).map((src) => <button key={src} className={src === image ? 'selected' : ''} onClick={() => setImage(src)}><img src={src} alt="" /></button>)}</div></div>
      <div className="detail-copy"><span className="eyebrow">{product.brand || product.category}</span><h1>{product.name}</h1><div className="detail-rating">★ {product.rating?.toFixed?.(1) || product.rating || '4.8'} <span>{product.stock} in stock</span></div><strong className="detail-price">{formatINR(product.price)}</strong><p>{product.description}</p><AddToCartControl product={product} className="button primary" /><div className="detail-facts"><div><span>SKU</span><strong>{product.sku || product.id}</strong></div><div><span>Shipping</span><strong>{product.shippingInformation || 'Fast delivery'}</strong></div><div><span>Returns</span><strong>{product.returnPolicy || '30-day returns'}</strong></div><div><span>Warranty</span><strong>{product.warrantyInformation || 'Manufacturer warranty'}</strong></div></div><div className="detail-description"><h3>Product details</h3><p>{product.description}</p>{product.dimensions && <p>Dimensions: {product.dimensions.width} × {product.dimensions.height} × {product.dimensions.depth} · Weight: {product.weight}</p>}{product.tags?.length > 0 && <div className="detail-tags">{product.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>}</div>{product.reviews?.length > 0 && <div className="review-list"><h3>Customer reviews</h3>{product.reviews.slice(0, 3).map((review, index) => <blockquote key={`${review.reviewerName}-${index}`}><span>★★★★★</span> “{review.comment}” <small>— {review.reviewerName}</small></blockquote>)}</div>}</div>
    </div>
    {recommendations.length > 0 && <section className="detail-recommendations"><div className="section-heading"><div><span className="eyebrow">More from {product.category}</span><h2>You may<br /><em>also like.</em></h2></div><span className="catalog-note">Same category</span></div><div className="product-grid">{recommendations.map((item) => <ProductCard key={item.id} product={item} onQuickView={onSelect} />)}</div></section>}
  </main>;
}
