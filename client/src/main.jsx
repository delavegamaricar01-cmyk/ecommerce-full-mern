import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { StoreProvider, useStore } from './context/StoreContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Product from './pages/Product';
import Auth from './pages/Auth';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';
import Admin from './pages/Admin';
import './styles.css';
function RequireAuth({ children, admin = false }) { const { user } = useStore(); const location = useLocation(); if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }}/>; if (admin && user.role !== 'admin') return <Navigate to="/" replace/>; return children; }
function App() { return <Routes><Route element={<Layout/>}><Route index element={<Home/>}/><Route path="shop" element={<Shop/>}/><Route path="product/:id" element={<Product/>}/><Route path="login" element={<Auth/>}/><Route path="register" element={<Auth mode="register"/>}/><Route path="cart" element={<Cart/>}/><Route path="checkout" element={<Checkout/>}/><Route path="orders" element={<RequireAuth><Orders/></RequireAuth>}/><Route path="admin" element={<RequireAuth admin><Admin/></RequireAuth>}/><Route path="*" element={<div className="p-20 text-center">Page not found</div>}/></Route></Routes>; }
ReactDOM.createRoot(document.getElementById('root')).render(<React.StrictMode><StoreProvider><BrowserRouter><App/></BrowserRouter></StoreProvider></React.StrictMode>);
