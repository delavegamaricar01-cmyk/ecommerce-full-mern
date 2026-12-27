import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ShoppingBag, ArrowLeft } from 'lucide-react';
import { api } from '../api';
import { useStore } from '../context/StoreContext';
export default function Product() {
  const { id } = useParams(); const [product, setProduct] = useState(null); const [error, setError] = useState(''); const { addToCart } = useStore();
  useEffect(() => { api(`/products/${id}`).then((data) => setProduct(data.product)).catch((err) => setError(err.message)); }, [id]);
  if (error) return <p className="max-w-7xl mx-auto p-10 text-red-600">{error}</p>; if (!product) return <p className="max-w-7xl mx-auto p-10">Loading product…</p>;
  return <section className="max-w-6xl mx-auto px-5 py-12"><Link to="/shop" className="inline-flex gap-2 items-center text-sm text-slate-500 mb-8"><ArrowLeft size={16}/> Back to shop</Link><div className="grid md:grid-cols-2 gap-12 items-center"><img src={product.image} alt={product.name} className="w-full aspect-square object-cover rounded-3xl bg-slate-100"/><div><p className="text-xs uppercase tracking-widest font-bold text-accent">{product.category}</p><h1 className="text-4xl font-black mt-3">{product.name}</h1><p className="text-2xl font-bold mt-5">${product.price.toFixed(2)}</p><p className="text-slate-500 leading-7 mt-6">{product.description}</p><p className="text-sm mt-5">{product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</p><button onClick={() => addToCart(product)} disabled={product.stock < 1} className="mt-7 bg-ink text-white rounded-full px-7 py-4 inline-flex items-center gap-3 hover:bg-accent disabled:opacity-40"><ShoppingBag size={18}/> Add to cart</button></div></div></section>;
}
