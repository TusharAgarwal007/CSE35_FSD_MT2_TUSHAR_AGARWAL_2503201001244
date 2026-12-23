import { Router } from 'express';

const router = Router();
// Demo cart: stored in server memory and reset when the server restarts.
const cart = new Map();

async function getProduct(productId) {
  const response = await fetch(`https://dummyjson.com/products/${productId}`);
  if (!response.ok) return null;
  return response.json();
}

function cartItems() { return [...cart.values()]; }
function summary() {
  const items = cartItems();
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return { totalItems, subtotal: Number(subtotal.toFixed(2)), itemCount: items.length };
}

// GET /cart/summary must be declared before /:id routes.
router.get('/summary', (_req, res) => res.json(summary()));

// GET /cart - show cart
router.get('/', (_req, res) => res.json({ items: cartItems(), ...summary() }));

// POST /cart - add a product (body: { productId, quantity })
router.post('/', async (req, res, next) => {
  try {
    const productId = Number(req.body.productId);
    const quantity = Number(req.body.quantity ?? 1);
    if (!Number.isInteger(productId) || productId < 1 || !Number.isInteger(quantity) || quantity < 1) {
      return res.status(400).json({ message: 'productId and a positive integer quantity are required.' });
    }
    const product = await getProduct(productId);
    if (!product) return res.status(404).json({ message: 'Product not found.' });
    const existing = cart.get(productId);
    const nextQuantity = (existing?.quantity || 0) + quantity;
    if (nextQuantity > product.stock) return res.status(400).json({ message: `Only ${product.stock} item(s) available in stock.` });
    cart.set(productId, {
      id: product.id, title: product.title, price: product.price,
      thumbnail: product.thumbnail, stock: product.stock,
      quantity: nextQuantity
    });
    res.status(201).json({ message: 'Product added to cart.', item: cart.get(productId), ...summary() });
  } catch (error) { next(error); }
});

// PUT /cart/:id - set quantity (body: { quantity })
router.put('/:id', async (req, res) => {
  const id = Number(req.params.id);
  const quantity = Number(req.body.quantity);
  const item = cart.get(id);
  if (!item) return res.status(404).json({ message: 'Cart item not found.' });
  if (!Number.isInteger(quantity) || quantity < 1) return res.status(400).json({ message: 'Quantity must be a positive integer.' });
  if (quantity > item.stock) return res.status(400).json({ message: `Only ${item.stock} item(s) available in stock.` });
  cart.set(id, { ...item, quantity });
  res.json({ message: 'Cart quantity updated.', item: cart.get(id), ...summary() });
});

// DELETE /cart/:id - delete one item
router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!cart.has(id)) return res.status(404).json({ message: 'Cart item not found.' });
  cart.delete(id);
  res.json({ message: 'Item removed from cart.', ...summary() });
});

// DELETE /cart - clear the complete cart
router.delete('/', (_req, res) => {
  cart.clear();
  res.json({ message: 'Cart cleared.', ...summary() });
});

export default router;
