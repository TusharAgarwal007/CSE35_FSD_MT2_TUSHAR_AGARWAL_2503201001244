import { ShoppingBag, Search, X } from 'lucide-react';

export default function Navbar({ query, setQuery, cartCount, onCartClick }) {
  return <header className="navbar">
    <a className="brand" href="#home" aria-label="Marketly home"><span className="brand-mark">m.</span><span>marketly</span></a>
    <label className="search-box"><Search size={18}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products, brands..." aria-label="Search products"/>{query && <button className="clear-search" onClick={() => setQuery('')} aria-label="Clear search"><X size={16}/></button>}</label>
    <button className="cart-nav" onClick={onCartClick}><ShoppingBag size={19}/><span>Cart</span><b>{cartCount}</b></button>
  </header>;
}
