import { X, ShoppingBag, ArrowRight, Trash2 } from 'lucide-react';
import CartItem from './CartItem.jsx';

export default function Cart({ open, onClose, items, subtotal, onUpdate, onRemove, onClear, busyId, onCheckout }) {
  if (!open) return null;
  return <div className="drawer-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}>
    <aside className="cart-drawer" aria-label="Shopping cart">
      <div className="drawer-header"><div><p className="eyebrow">YOUR BAG</p><h2>Shopping cart <span>({items.reduce((n, x) => n + x.quantity, 0)})</span></h2></div><button className="icon-button" onClick={onClose} aria-label="Close cart"><X/></button></div>
      {items.length ? <>
        <div className="cart-items">{items.map(item => <CartItem key={item.id} item={item} onUpdate={onUpdate} onRemove={onRemove} busy={busyId === item.id}/>)}</div>
        <div className="cart-footer"><button className="text-button" onClick={onClear}><Trash2 size={14}/> Clear cart</button><div className="subtotal-row"><span>Subtotal</span><strong>${subtotal.toFixed(2)}</strong></div><p className="shipping-note">Shipping and taxes calculated at checkout.</p><button className="checkout-button" onClick={onCheckout}>Continue to checkout <ArrowRight size={18}/></button><p className="secure-note">Secure checkout · Free shipping over $100</p></div>
      </> : <div className="empty-cart"><div className="empty-cart-icon"><ShoppingBag size={30}/></div><h3>Your cart is empty</h3><p>Looks like you haven't found your favorites yet.</p><button className="checkout-button" onClick={onClose}>Explore products <ArrowRight size={18}/></button></div>}
    </aside>
  </div>;
}
