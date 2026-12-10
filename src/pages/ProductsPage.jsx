import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import GlassSurface from '../components/common/GlassSurface';
import ProductSearch from '../components/common/ProductSearch';
import OptionWheel from '../components/products/OptionWheel';
import ScrollStack from '../components/products/ScrollStack';
import { searchProducts } from '../utils/productHelpers';

const PAGE_SIZE = 20;

export default function ProductsPage({ products, searchQuery, setSearchQuery, selectedCategory, setSelectedCategory, onSelect, onSearchSubmit }) {
  const [page, setPage] = useState(0);
  const query = searchQuery;
  const categories = ['All categories', ...new Set(products.map((product) => product.category).filter(Boolean))];
  const searchedProducts = searchProducts(products, query);
  const filteredProducts = selectedCategory === 'All categories' ? searchedProducts : searchedProducts.filter((product) => product.category === selectedCategory);
  const pageCount = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const visibleProducts = filteredProducts.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
  const goToPage = (nextPage) => setPage(Math.max(0, Math.min(nextPage, pageCount - 1)));
  const changeCategory = (categoryIndex) => { setSelectedCategory(categories[categoryIndex]); setPage(0); };
  const selectedCategoryIndex = Math.max(0, categories.indexOf(selectedCategory));
  const start = filteredProducts.length ? page * PAGE_SIZE + 1 : 0;
  const end = Math.min((page + 1) * PAGE_SIZE, filteredProducts.length);
  useEffect(() => setPage(0), [query, selectedCategory]);

  return <main className="page-content">
    <div className="page-heading"><span className="eyebrow">Product list</span><h1>Good things,<br /><em>well made.</em></h1><p>Browse {filteredProducts.length} matching products across every fetched category.</p><ProductSearch value={query} onChange={setSearchQuery} onSubmit={onSearchSubmit} resultCount={searchedProducts.length} total={products.length} /></div>
    <GlassSurface className="product-filter"><span>Sort by categories</span><OptionWheel items={categories} value={selectedCategoryIndex} onChange={changeCategory} /></GlassSurface>
    <section className="product-list-section"><div className="section-heading"><div><span className="eyebrow">{selectedCategory}</span><h2>More to<br /><em>explore.</em></h2></div><span className="catalog-note">Page {page + 1} of {pageCount}</span></div><ScrollStack items={visibleProducts} onSelect={onSelect} /><div className="carousel-controls product-pagination"><button className="carousel-arrow" onClick={() => goToPage(page - 1)} disabled={page === 0} aria-label="Previous 20 products"><ChevronLeft size={18} /></button><span>{start}–{end} <i>/</i> {filteredProducts.length}</span><button className="carousel-arrow" onClick={() => goToPage(page + 1)} disabled={page === pageCount - 1} aria-label="Next 20 products"><ChevronRight size={18} /></button></div></section>
  </main>;
}
