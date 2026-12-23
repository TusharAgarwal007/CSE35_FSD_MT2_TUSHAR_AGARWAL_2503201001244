import { Minus, Plus, Trash2 } from 'lucide-react';

export default function CartItem({ item, onUpdate, onRemove, busy }) {
  return <div className="cart-item">
    <img src={item.thumbnail} alt={item.title}/>
    <div className="cart-item-main"><h4>{item.title}</h4><strong>${item.price.toFixed(2)}</strong><div className="quantity-control"><button disabled={busy || item.quantity <= 1} onClick={() => onUpdate(item.id, item.quantity - 1)} aria-label="Decrease quantity"><Minus size={13}/></button><span>{item.quantity}</span><button disabled={busy || item.quantity >= item.stock} onClick={() => onUpdate(item.id, item.quantity + 1)} aria-label="Increase quantity"><Plus size={13}/></button></div></div>
    <div className="cart-item-end"><strong>${(item.price * item.quantity).toFixed(2)}</strong><button className="remove-button" onClick={() => onRemove(item.id)} disabled={busy} aria-label={`Remove ${item.title}`}><Trash2 size={16}/></button></div>
  </div>;
}
