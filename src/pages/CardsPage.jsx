import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import HoloCard from '../components/cards/HoloCard';
import ProductSearch from '../components/common/ProductSearch';
import { searchProducts } from '../utils/productHelpers';

const PAGE_SIZE = 20;

export default function CardsPage({ products, onAdd, onSelect, onSearchSubmit }) {
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');
  const searchedProducts = searchProducts(products, query);
  const pageCount = Math.max(1, Math.ceil(searchedProducts.length / PAGE_SIZE));
  const visibleProducts = searchedProducts.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
  const start = searchedProducts.length ? page * PAGE_SIZE + 1 : 0;
  const end = Math.min((page + 1) * PAGE_SIZE, searchedProducts.length);
  const goToPage = (nextPage) => setPage(Math.max(0, Math.min(nextPage, pageCount - 1)));
  useEffect(() => setPage(0), [query]);

  return <main className="page-content">
    <div className="page-heading"><span className="eyebrow">Limited drops</span><h1>Pick your<br /><em>favorite.</em></h1><p>Collect a little color and character for your everyday carry.</p><ProductSearch value={query} onChange={setQuery} onSubmit={onSearchSubmit} resultCount={searchedProducts.length} total={products.length} /><span className="catalog-note">Showing cards {start}–{end} of {searchedProducts.length}</span></div>
    <div className="holo-grid">{visibleProducts.map((product) => <HoloCard key={product.id} product={product} onAdd={onAdd} onOpenProduct={onSelect} />)}</div>
    <div className="carousel-controls product-pagination"><button className="carousel-arrow" onClick={() => goToPage(page - 1)} disabled={page === 0} aria-label="Previous 20 cards"><ChevronLeft size={18} /></button><span>{start}–{end} <i>/</i> {searchedProducts.length}</span><button className="carousel-arrow" onClick={() => goToPage(page + 1)} disabled={page === pageCount - 1} aria-label="Next 20 cards"><ChevronRight size={18} /></button></div>
  </main>;
}
