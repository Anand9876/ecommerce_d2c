import cors from 'cors';
import express from 'express';
import { filterProducts, getCategories, getProducts } from './productService.js';

const app = express();
const port = Number(process.env.PORT || 5000);

app.use(cors());
app.use(express.json());

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok', service: 'getit-api' });
});

app.get('/api/products', async (request, response) => {
  try {
    const allProducts = await getProducts();
    const filteredProducts = filterProducts(allProducts, request.query);
    const limit = Number.parseInt(request.query.limit, 10);
    const products = Number.isFinite(limit) && limit > 0 ? filteredProducts.slice(0, limit) : filteredProducts;

    response.json({ products, total: products.length, categories: getCategories(allProducts) });
  } catch (error) {
    console.error('Unable to load products:', error.message);
    response.status(502).json({ error: 'Unable to load products from the upstream catalog.' });
  }
});

app.get('/api/categories', async (_request, response) => {
  try {
    const products = await getProducts();
    response.json({ categories: getCategories(products) });
  } catch (error) {
    console.error('Unable to load categories:', error.message);
    response.status(502).json({ error: 'Unable to load categories from the upstream catalog.' });
  }
});

app.get('/api/products/:id', async (request, response) => {
  try {
    const products = await getProducts();
    const product = products.find((item) => String(item.id) === request.params.id);
    if (!product) return response.status(404).json({ error: 'Product not found.' });
    return response.json({ product });
  } catch (error) {
    console.error('Unable to load product:', error.message);
    return response.status(502).json({ error: 'Unable to load product from the upstream catalog.' });
  }
});

app.listen(port, () => {
  console.log(`GetIt API listening on http://localhost:${port}`);
});
