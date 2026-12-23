import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowDownWideNarrow, ArrowRight, CheckCircle2, Sparkles, Truck, ShieldCheck, Headphones } from 'lucide-react';
import Navbar from './components/Navbar.jsx';
import ProductList from './components/ProductList.jsx';
import Cart from './components/Cart.jsx';
import { api } from './services/api.js';

export default function App() {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [addingId, setAddingId] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [sort, setSort] = useState('featured');

  const loadCart = useCallback(async () => {
    const data = await api.getCart();
    setCart(data.items);
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    const timer = setTimeout(async () => {
      try {
        const data = query.trim() ? await api.searchProducts(query.trim()) : await api.getProducts();
        if (active) { setProducts(data.products || []); setError(''); }
      } catch (err) { if (active) setError(err.message); }
      finally { if (active) setLoading(false); }
    }, query.trim() ? 300 : 0);
    return () => { active = false; clearTimeout(timer); };
  }, [query]);

  useEffect(() => { loadCart().catch(err => setError(err.message)); }, [loadCart]);

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(''), 2600);
    return () => clearTimeout(timer);
  }, [notice]);

  const visibleProducts = useMemo(() => {
    const list = [...products];
    if (sort === 'price-low') list.sort((a, b) => a.price - b.price);
    if (sort === 'price-high') list.sort((a, b) => b.price - a.price);
    if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [products, sort]);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  async function addToCart(id) {
    setAddingId(id); setError('');
    try { await api.addToCart(id); await loadCart(); setNotice('Added to your cart'); }
    catch (err) { setError(err.message); }
    finally { setAddingId(null); }
  }
  async function updateItem(id, quantity) {
    setBusyId(id);
    try { await api.updateCartItem(id, quantity); await loadCart(); }
    catch (err) { setError(err.message); }
    finally { setBusyId(null); }
  }
  async function removeItem(id) {
    setBusyId(id);
    try { await api.removeCartItem(id); await loadCart(); setNotice('Item removed from cart'); }
    catch (err) { setError(err.message); }
    finally { setBusyId(null); }
  }
  async function clearCart() {
    try { await api.clearCart(); await loadCart(); setNotice('Your cart is now empty'); }
    catch (err) { setError(err.message); }
  }

  return <div id="home" className="app-shell">
    <div className="announcement"><Sparkles size={14}/> A little something for every day <span>·</span> Free shipping on orders over $100</div>
    <Navbar query={query} setQuery={setQuery} cartCount={cartCount} onCartClick={() => setCartOpen(true)}/>
    <main>
      <section className="hero"><div className="hero-copy"><p className="eyebrow"><span/> THE GOOD FINDS EDIT</p><h1>Good things.<br/><em>Great prices.</em></h1><p className="hero-description">Discover everyday essentials and little luxuries you'll love. Curated finds, delivered to your door.</p><a href="#shop" className="hero-cta">Explore the collection <ArrowRight size={17}/></a><div className="hero-proof"><div className="avatar-stack"><span>J</span><span>M</span><span>A</span></div><p><strong>Loved by 10k+ shoppers</strong><br/>Your next favorite is here.</p></div></div><div className="hero-art"><div className="art-circle circle-one"/><div className="art-circle circle-two"/><div className="hero-product product-a"><span>✳</span><small>THE DAILY<br/>RITUAL</small></div><div className="hero-product product-b"><span>HOME</span><small>made a little<br/>more lovely</small></div><div className="hero-product product-c"><span>GOOD<br/>MOOD</span><small>everyday essentials</small></div><div className="floating-note"><span>✳</span><div><strong>Small joys</strong><br/>Big smiles.</div></div><div className="hero-stamp">MADE FOR<br/>YOUR EVERYDAY</div></div></section>
      <section className="benefits"><div><Truck/><span><strong>Free shipping</strong><small>On orders over $100</small></span></div><div><ShieldCheck/><span><strong>Easy returns</strong><small>30-day return window</small></span></div><div><Headphones/><span><strong>Here to help</strong><small>Friendly customer care</small></span></div></section>
      <section id="shop" className="shop-section"><div className="section-heading"><div><p className="eyebrow">A FEW THINGS WE LOVE</p><h2>Shop the collection<span>.</span></h2><p className="section-subtitle">Thoughtful picks for your home, routine and everything in between.</p></div><label className="sort-control"><ArrowDownWideNarrow size={16}/><select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort products"><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="rating">Top rated</option></select></label></div>
        {error && <div className="error-banner">{error}<button onClick={() => setError('')}>Dismiss</button></div>}
        <div className="results-line"><span>{loading ? 'Finding good things…' : `${visibleProducts.length} products to explore`}</span>{query && <span>Results for “{query}”</span>}</div>
        <ProductList products={visibleProducts} loading={loading} onAdd={addToCart} addingId={addingId}/>
      </section>
      <section className="bottom-banner"><div><p className="eyebrow">A BETTER WAY TO BROWSE</p><h2>Find your everyday<br/><em>little something.</em></h2></div><button onClick={() => { setQuery(''); window.scrollTo({top: 0, behavior: 'smooth'}); }}>See everything <ArrowRight size={17}/></button><span className="banner-spark">✳</span></section>
    </main>
    <footer><a className="brand footer-brand" href="#home"><span className="brand-mark">m.</span><span>marketly</span></a><span>Good finds for real life.</span><span>© 2026 Marketly · Demo store</span></footer>
    <Cart open={cartOpen} onClose={() => setCartOpen(false)} items={cart} subtotal={subtotal} onUpdate={updateItem} onRemove={removeItem} onClear={clearCart} busyId={busyId} onCheckout={() => setNotice('Checkout is a demo feature — no payment is processed.')}/>
    {notice && <div className="toast"><CheckCircle2 size={17}/>{notice}</div>}
  </div>;
}
