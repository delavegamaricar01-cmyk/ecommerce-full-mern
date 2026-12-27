import Product from '../models/Product.js';

export async function listProducts(req, res) {
  const { search = '', category, featured, page = 1, limit = 12 } = req.query;
  const filter = {};
  if (search.trim()) filter.$text = { $search: search.trim() };
  if (category) filter.category = category;
  if (featured === 'true') filter.featured = true;
  const safeLimit = Math.min(Math.max(Number(limit) || 12, 1), 50);
  const safePage = Math.max(Number(page) || 1, 1);
  const [products, total] = await Promise.all([
    Product.find(filter).sort({ createdAt: -1 }).skip((safePage - 1) * safeLimit).limit(safeLimit),
    Product.countDocuments(filter)
  ]);
  res.json({ products, page: safePage, pages: Math.ceil(total / safeLimit), total });
}
export async function getProduct(req, res) {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json({ product });
}
export async function createProduct(req, res) {
  const product = await Product.create(req.body);
  res.status(201).json({ product });
}
export async function updateProduct(req, res) {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json({ product });
}
export async function deleteProduct(req, res) {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json({ message: 'Product deleted' });
}
