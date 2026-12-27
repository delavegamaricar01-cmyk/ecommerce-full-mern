import mongoose from 'mongoose';
import Product from '../models/Product.js';
import Order from '../models/Order.js';

export async function createOrder(req, res) {
  const { items, shippingAddress } = req.body;
  if (!Array.isArray(items) || items.length === 0) return res.status(400).json({ message: 'Your cart is empty' });
  const requiredAddress = ['fullName', 'address', 'city', 'postalCode', 'country'];
  if (!shippingAddress || requiredAddress.some((key) => !shippingAddress[key]?.trim())) return res.status(400).json({ message: 'Complete all shipping address fields' });
  const normalized = [];
  let total = 0;
  for (const item of items) {
    if (!mongoose.isValidObjectId(item.product) || !Number.isInteger(item.quantity) || item.quantity < 1) return res.status(400).json({ message: 'Invalid cart item' });
    const product = await Product.findById(item.product);
    if (!product) return res.status(404).json({ message: 'A product in your cart no longer exists' });
    if (product.stock < item.quantity) return res.status(409).json({ message: `Not enough stock for ${product.name}` });
    normalized.push({ product: product._id, name: product.name, image: product.image, price: product.price, quantity: item.quantity });
    total += product.price * item.quantity;
  }
  // Re-check and decrement stock atomically per product to prevent overselling in ordinary concurrent requests.
  for (const item of normalized) {
    const updated = await Product.findOneAndUpdate({ _id: item.product, stock: { $gte: item.quantity } }, { $inc: { stock: -item.quantity } }, { new: true });
    if (!updated) {
      for (const prior of normalized.slice(0, normalized.indexOf(item))) await Product.updateOne({ _id: prior.product }, { $inc: { stock: prior.quantity } });
      return res.status(409).json({ message: `Stock changed while ordering ${item.name}; please retry` });
    }
  }
  const order = await Order.create({ user: req.user._id, items: normalized, shippingAddress, total: Number(total.toFixed(2)) });
  res.status(201).json({ order });
}
export async function myOrders(req, res) {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ orders });
}
export async function allOrders(req, res) {
  const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 });
  res.json({ orders });
}
export async function updateOrderStatus(req, res) {
  const allowed = ['processing', 'shipped', 'delivered', 'cancelled'];
  if (!allowed.includes(req.body.status)) return res.status(400).json({ message: 'Invalid order status' });
  const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true });
  if (!order) return res.status(404).json({ message: 'Order not found' });
  res.json({ order });
}
