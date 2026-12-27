import { useEffect, useState } from 'react';
import { api } from '../api';
export default function Orders() {
  const [orders,setOrders]=useState([]); const [error,setError]=useState('');
  useEffect(()=>{api('/orders/mine').then((d)=>setOrders(d.orders)).catch((e)=>setError(e.message));},[]);
  return <section className="max-w-5xl mx-auto px-5 py-14"><h1 className="text-4xl font-black">Your orders</h1>{error && <p className="text-red-600 mt-5">{error}</p>}{!error && !orders.length && <p className="text-slate-500 mt-8">No orders yet.</p>}<div className="space-y-4 mt-8">{orders.map((o)=><article key={o._id} className="border border-slate-100 rounded-2xl p-6"><div className="flex flex-wrap justify-between gap-3"><div><p className="font-bold">Order #{o._id.slice(-8).toUpperCase()}</p><p className="text-xs text-slate-400 mt-1">{new Date(o.createdAt).toLocaleString()}</p></div><span className="text-xs uppercase tracking-wider font-bold text-accent bg-indigo-50 px-3 py-2 rounded-full">{o.status}</span></div><div className="mt-5 space-y-2">{o.items.map((item,i)=><p key={i} className="text-sm text-slate-600">{item.name} × {item.quantity}</p>)}</div><p className="font-black mt-5">Total: ${o.total.toFixed(2)}</p></article>)}</div></section>;
}
