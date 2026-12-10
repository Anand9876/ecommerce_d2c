const DUMMY_JSON_PRODUCTS_URL = 'https://dummyjson.com/products?limit=0';
const CACHE_TTL_MS = 5 * 60 * 1000;

let productsCache = null;
let cacheExpiresAt = 0;

function normalizeProduct(item, index) {
  return {
    ...item,
    name: item.title,
    price: Math.round(item.price * 84),
    oldPrice: Math.round(item.price * 84 * 1.14),
    image: `product-${item.id}`,
    color: item.brand || 'Midnight',
    colors: [item.brand || 'Midnight', 'Violet', 'Pearl'],
    badge: index < 6 ? 'Featured' : undefined,
    images: item.images?.length ? item.images : [item.thumbnail],
    reviews: item.reviews || [],
    tags: item.tags || [],
  };
}

export async function getProducts() {
  if (productsCache && Date.now() < cacheExpiresAt) return productsCache;

  const response = await fetch(DUMMY_JSON_PRODUCTS_URL, { signal: AbortSignal.timeout(10000) });
  if (!response.ok) throw new Error(`DummyJSON returned ${response.status}`);

  const data = await response.json();
  productsCache = (data.products || []).map(normalizeProduct);
  cacheExpiresAt = Date.now() + CACHE_TTL_MS;
  return productsCache;
}

export function filterProducts(products, { category, q } = {}) {
  const normalizedQuery = q?.trim().toLowerCase();
  return products.filter((product) => {
    const matchesCategory = !category || category === 'all' || product.category === category;
    const searchableText = [product.title, product.description, product.brand, product.category, ...(product.tags || [])]
      .filter(Boolean).join(' ').toLowerCase();
    return matchesCategory && (!normalizedQuery || searchableText.includes(normalizedQuery));
  });
}

export function getCategories(products) {
  return [...new Set(products.map((product) => product.category).filter(Boolean))].sort();
}
