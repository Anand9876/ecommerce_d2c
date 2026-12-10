import React, { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate, useSearchParams, useParams } from 'react-router-dom';
import { analytics } from './analytics';
import { useCart } from './context/CartContext';
import BubbleMenu from './components/layout/BubbleMenu';
import Footer from './components/layout/Footer';
import Header from './components/layout/Header';
import LiquidEther from './components/layout/LiquidEther';
import CardsPage from './pages/CardsPage';
import CartPage from './pages/CartPage';
import HomePage from './pages/HomePage';
import ProductDetailPage from './pages/ProductDetailPage';
import ProductsPage from './pages/ProductsPage';
import ProfilePage from './pages/ProfilePage';
import { fetchProducts, productImageRegistry } from './utils/productHelpers';

const titles = { '/': 'Home', '/cards': 'Card collection', '/products': 'Products', '/cart': 'Your cart', '/profile': 'Profile' };

function ProductRoute({ products, onSelect, onAdd }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((item) => String(item.id) === id);
  if (!product) return <Navigate to="/products" replace />;
  return <ProductDetailPage product={product} products={products} onBack={() => navigate('/products')} onSelect={onSelect} onAdd={onAdd} />;
}

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('getit-products') || '[]');
    } catch {
      return [];
    }
  });
  const [selectedCategory, setSelectedCategory] = useState(() => localStorage.getItem('getit-category') || 'All categories');
  const [loading, setLoading] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('getit-products') || '[]').length === 0;
    } catch {
      return true;
    }
  });
  const [loadError, setLoadError] = useState('');
  const { add, cart, subtotal } = useCart();
  const searchQuery = searchParams.get('q') || '';

  useEffect(() => {
    localStorage.setItem('getit-category', selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    const apply = (items) => {
      items.forEach((item) => { productImageRegistry[item.image] = item.thumbnail; });
      setProducts(items);
      localStorage.setItem('getit-products', JSON.stringify(items));
      setLoadError('');
    };
    fetchProducts()
      .then(apply)
      .catch((error) => {
        if (!products.length) setLoadError(error.message || 'Unable to load products from the backend.');
      })
      .finally(() => setLoading(false));
  }, []);

  const setSearchQuery = (query) => setSearchParams(query ? { q: query } : {}, { replace: true });
  const submitSearch = (query) => { setSearchQuery(query); navigate(query ? `/products?q=${encodeURIComponent(query)}` : '/products'); };
  const openProduct = (product) => navigate(`/product/${product.id}`);
  const addProduct = (product, variant) => add(product, variant);
  const pageTitle = titles[location.pathname] || (location.pathname.startsWith('/product/') ? 'Product details' : 'GetIt');
  const onCheckout = () => analytics.beginCheckout(cart, subtotal);

  if (loading) return <div className="loading-screen"><span className="loading-orb" /><p>Loading products…</p></div>;

  if (loadError) return <div className="loading-screen"><p>Unable to load products from the backend.</p><small>{loadError}</small><button className="button primary" onClick={() => window.location.reload()}>Retry</button></div>;

  return <div className="storefront">
    <LiquidEther />
    <BubbleMenu />
    <Header pageTitle={pageTitle} onCart={() => navigate('/cart')} />
    <Routes>
      <Route path="/" element={<HomePage products={products} onSelect={openProduct} onAdd={addProduct} onBrowse={() => navigate('/products')} onSearchSubmit={submitSearch} />} />
      <Route path="/cards" element={<CardsPage products={products} onAdd={addProduct} onSelect={openProduct} onSearchSubmit={submitSearch} />} />
      <Route path="/products" element={<ProductsPage products={products} searchQuery={searchQuery} setSearchQuery={setSearchQuery} selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} onSelect={openProduct} onSearchSubmit={submitSearch} />} />
      <Route path="/cart" element={<CartPage onBrowse={() => navigate('/products')} onCheckout={onCheckout} onSelect={openProduct} />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/product/:id" element={<ProductRoute products={products} onSelect={openProduct} onAdd={addProduct} />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    <Footer />
  </div>;
}
