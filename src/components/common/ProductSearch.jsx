import React from 'react';
import { Search, X } from 'lucide-react';

export default function ProductSearch({ value, onChange, resultCount, total, onSubmit, className = '' }) {
  return <form className={`product-search ${className}`.trim()} onSubmit={(event) => { event.preventDefault(); onSubmit?.(value); }}>
    <Search size={17} aria-hidden="true" />
    <input value={value} onChange={(event) => onChange(event.target.value)} placeholder="Search products, categories, or brands" aria-label="Search products" />
    {value && <button type="button" onClick={() => onChange('')} aria-label="Clear product search"><X size={16} /></button>}
    <span>{value ? `${resultCount} of ${total}` : `${total} products`}</span>
  </form>;
}
