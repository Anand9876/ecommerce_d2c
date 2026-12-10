import React, { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import CircularCarousel from '../components/home/CircularCarousel';
import DriftWall from '../components/home/DriftWall';
import FlexCarousel from '../components/home/FlexCarousel';
import ModelViewer from '../components/home/ModelViewer';
import ProductCard from '../components/common/ProductCard';
import ProductSearch from '../components/common/ProductSearch';
import SpecularButton from '../components/common/SpecularButton';
import { searchProducts } from '../utils/productHelpers';

export default function HomePage({ products, onSelect, onAdd, onBrowse, onSearchSubmit }) {
  const [query, setQuery] = useState('');
  const searchedProducts = searchProducts(products, query);
  const sourceProducts = searchedProducts.length ? searchedProducts : products.slice(0, 1);
  const featured = useMemo(() => {
    const shuffled = [...sourceProducts];
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
    }
    return shuffled.slice(0, 12);
  }, [sourceProducts]);

  return <main>
    <ProductSearch className="home-search" value={query} onChange={setQuery} onSubmit={onSearchSubmit} resultCount={searchedProducts.length} total={products.length} />
    <section className="home-hero"><div><span className="eyebrow"><span className="live-dot" /> The future is already here</span><h1>Tech that<br /><em>gets you.</em></h1><p>Thoughtfully designed essentials for the way you live, work, and move through the world.</p><SpecularButton onClick={onBrowse}>Shop the collection <ArrowUpRight size={16} /></SpecularButton></div><ModelViewer product={featured[0]} onAdd={onAdd} /></section>
    {searchedProducts.length ? <><CircularCarousel items={featured} onSelect={onSelect} /><FlexCarousel items={featured.slice(0, 4)} onSelect={onSelect} /><DriftWall items={featured} onSelect={onSelect} /></> : <section className="search-empty"><h2>No products found.</h2><p>Try a product name, category, or brand.</p></section>}
    <section className="api-product-shelf"><div className="section-heading"><div><span className="eyebrow">DummyJSON collection</span><h2>Shop the<br /><em>best sellers.</em></h2></div><span className="catalog-note">{searchedProducts.length} matching products</span></div><div className="product-grid">{searchedProducts.slice(0, 8).map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd} onQuickView={onSelect} />)}</div></section>
  </main>;
}
