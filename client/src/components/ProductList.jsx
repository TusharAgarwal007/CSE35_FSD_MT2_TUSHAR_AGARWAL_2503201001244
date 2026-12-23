import ProductCard from './ProductCard.jsx';
import { PackageSearch } from 'lucide-react';

export default function ProductList({ products, loading, onAdd, addingId }) {
  if (loading) return <div className="loading-grid">{Array.from({length: 8}, (_, i) => <div className="skeleton-card" key={i}><div/><span/><span/></div>)}</div>;
  if (!products.length) return <div className="empty-products"><PackageSearch size={38}/><h3>No products found</h3><p>Try another search term.</p></div>;
  return <div className="product-grid">{products.map(product => <ProductCard key={product.id} product={product} onAdd={onAdd} adding={addingId === product.id}/>)}</div>;
}
