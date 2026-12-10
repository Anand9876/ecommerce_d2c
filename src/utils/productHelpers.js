export const productArtTypes = ['headphones', 'buds', 'watch', 'band', 'dock', 'lamp'];
export const productImageRegistry = {};

export const formatINR = (amount) => new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 0,
}).format(amount || 0);

const normalizeSearchText = (value) => String(value || '').toLowerCase().trim();

const editDistance = (left, right) => {
  const row = Array.from({ length: right.length + 1 }, (_, index) => index);
  for (let leftIndex = 1; leftIndex <= left.length; leftIndex += 1) {
    let diagonal = row[0];
    row[0] = leftIndex;
    for (let rightIndex = 1; rightIndex <= right.length; rightIndex += 1) {
      const previous = row[rightIndex];
      row[rightIndex] = left[leftIndex - 1] === right[rightIndex - 1]
        ? diagonal
        : Math.min(row[rightIndex] + 1, row[rightIndex - 1] + 1, diagonal + 1);
      diagonal = previous;
    }
  }
  return row[right.length];
};

export const searchProducts = (products, query) => {
  const normalizedQuery = normalizeSearchText(query);
  if (!normalizedQuery) return products;
  const terms = normalizedQuery.split(/\s+/).filter(Boolean);

  return products
    .map((product, index) => {
      const fields = {
        name: normalizeSearchText(product.name || product.title),
        category: normalizeSearchText(product.category),
        brand: normalizeSearchText(product.brand),
        tags: normalizeSearchText((product.tags || []).join(' ')),
        description: normalizeSearchText(product.description),
      };
      let score = 0;
      terms.forEach((term) => {
        Object.entries(fields).forEach(([field, value]) => {
          if (!value) return;
          if (value === term) score += field === 'name' ? 100 : 55;
          else if (value.includes(term)) score += field === 'name' ? 45 : field === 'category' ? 35 : 18;
          else {
            const closest = value.split(/\s+/).reduce((best, word) => Math.min(best, editDistance(term, word)), term.length + 1);
            if (closest <= Math.max(1, Math.floor(term.length / 3))) score += field === 'name' ? 24 : 8;
          }
        });
      });
      return { product, score, index };
    })
    .filter(({ score }) => score > 0)
    .sort((left, right) => right.score - left.score || left.index - right.index)
    .map(({ product }) => product);
};

export const normalizeProduct = (item, index) => ({
  ...item,
  name: item.name || item.title,
  price: Number(item.price) || 0,
  oldPrice: Number(item.oldPrice) || Math.round((Number(item.price) || 0) * 1.14),
  image: item.image || `product-${item.id}`,
  color: item.brand || 'Midnight',
  colors: item.colors?.length ? item.colors : [item.brand || 'Midnight', 'Violet', 'Pearl'],
  badge: item.badge || (index < 6 ? 'Featured' : undefined),
  thumbnail: item.thumbnail || item.images?.[0],
  images: item.images?.length ? item.images : [item.thumbnail].filter(Boolean),
  reviews: item.reviews || [],
  tags: item.tags || [],
});

export async function fetchProducts() {
  const apiBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
  const response = await fetch(`${apiBaseUrl}/api/products`);
  if (!response.ok) throw new Error(`Product API returned ${response.status}`);
  const data = await response.json();
  if (!Array.isArray(data.products) || data.products.length === 0) {
    throw new Error('Product API returned no products');
  }
  return data.products.map(normalizeProduct);
}

export const fallbackProducts = Array.from({ length: 24 }, (_, index) => {
  const number = index + 1;
  const template = [
    { title: 'SonicBuds Pro', category: 'Audio', price: 129, description: 'Immersive sound and all-day comfort for focused days.', brand: 'GetIt Audio' },
    { title: 'Pulse Watch S1', category: 'Wearables', price: 89, description: 'A clearer view of your health, habits, and daily rhythm.', brand: 'GetIt Labs' },
    { title: 'Dock One', category: 'Desk Gear', price: 64, description: 'One beautiful home for all your devices and cables.', brand: 'GetIt Studio' },
    { title: 'Halo Band', category: 'Wearables', price: 34, description: 'Lightweight tracking that quietly fits into your routine.', brand: 'GetIt Move' },
  ][index % 4];
  return normalizeProduct({ id: number, ...template, thumbnail: `https://picsum.photos/seed/getit-${number}/600/600`, images: [`https://picsum.photos/seed/getit-${number}/600/600`], rating: 4.7 - (index % 4) * 0.1, stock: 20 + (index % 80), sku: `GET-${String(number).padStart(4, '0')}`, tags: ['featured', template.category.toLowerCase()], warrantyInformation: '1 year limited warranty', shippingInformation: 'Ships in 1–2 business days', returnPolicy: '30-day returns', reviews: [] }, index);
});
