import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
export default function ProductCard({ product }) {
  const { addToCart } = useStore();
  return <article className="group"><Link to={`/product/${product._id}`} className="block rounded-2xl overflow-hidden bg-slate-100 aspect-[4/3]"><img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500"/><span className="absolute"/></Link><div className="pt-4 flex justify-between gap-3"><div><p className="text-xs text-slate-400">{product.category}</p><Link to={`/product/${product._id}`} className="font-bold text-ink hover:text-accent">{product.name}</Link><p className="mt-1 font-semibold">${product.price.toFixed(2)}</p></div><button onClick={() => addToCart(product)} disabled={product.stock < 1} aria-label={`Add ${product.name} to cart`} className="self-end rounded-full bg-white border border-slate-200 p-3 hover:bg-accent hover:text-white hover:border-accent disabled:opacity-40"><ShoppingBag size={17}/></button></div></article>;
}
