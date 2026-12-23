import { ShoppingCart, Star, Plus } from 'lucide-react';

export default function ProductCard({ product, onAdd, adding }) {
  return <article className="product-card">
    <div className="product-image-wrap">
      <img src={product.thumbnail} alt={product.title} loading="lazy" />
      {product.discountPercentage > 0 && <span className="discount-tag">-{Math.round(product.discountPercentage)}%</span>}
    </div>
    <div className="product-info">
      <p className="product-category">{product.category?.replaceAll('-', ' ')}</p>
      <h3 title={product.title}>{product.title}</h3>
      <div className="rating"><Star size={14} fill="currentColor"/><strong>{product.rating?.toFixed(1) ?? 'New'}</strong><span>· {product.brand || 'Marketly pick'}</span></div>
      <div className="product-bottom"><div><strong className="price">${product.price.toFixed(2)}</strong><span className="stock">{product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</span></div><button className="add-button" onClick={() => onAdd(product.id)} disabled={adding || product.stock < 1} aria-label={`Add ${product.title} to cart`}>{adding ? <span className="mini-spinner"/> : <><Plus size={17}/><span>Add</span></>}</button></div>
    </div>
  </article>;
}
