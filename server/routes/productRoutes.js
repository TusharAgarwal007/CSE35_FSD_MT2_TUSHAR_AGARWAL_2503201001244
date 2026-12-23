import { Router } from 'express';

const router = Router();
const API = 'https://dummyjson.com/products';

async function fetchJSON(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`DummyJSON returned ${response.status}`);
  return response.json();
}

// GET /products - return the complete product catalogue
router.get('/', async (_req, res, next) => {
  try {
    const data = await fetchJSON(`${API}?limit=0`);
    res.json(data);
  } catch (error) { next(error); }
});

// GET /products/search?q=phone - search products
router.get('/search', async (req, res, next) => {
  try {
    const q = String(req.query.q || '').trim();
    if (!q) return res.status(400).json({ message: 'Please provide a search query using ?q=' });
    res.json(await fetchJSON(`${API}/search?q=${encodeURIComponent(q)}`));
  } catch (error) { next(error); }
});

// GET /products/:id - get one product
router.get('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) return res.status(400).json({ message: 'Invalid product id' });
    res.json(await fetchJSON(`${API}/${id}`));
  } catch (error) {
    if (String(error.message).includes('404')) return res.status(404).json({ message: 'Product not found' });
    next(error);
  }
});

export default router;
