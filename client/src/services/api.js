// The browser talks ONLY to our Express server. It never calls DummyJSON directly.
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options.headers }
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || 'Request failed. Please try again.');
  return data;
}

export const api = {
  getProducts: () => request('/products'),
  searchProducts: (query) => request(`/products/search?q=${encodeURIComponent(query)}`),
  getProduct: (id) => request(`/products/${id}`),
  getCart: () => request('/cart'),
  getCartSummary: () => request('/cart/summary'),
  addToCart: (productId, quantity = 1) => request('/cart', { method: 'POST', body: JSON.stringify({ productId, quantity }) }),
  updateCartItem: (id, quantity) => request(`/cart/${id}`, { method: 'PUT', body: JSON.stringify({ quantity }) }),
  removeCartItem: (id) => request(`/cart/${id}`, { method: 'DELETE' }),
  clearCart: () => request('/cart', { method: 'DELETE' })
};
