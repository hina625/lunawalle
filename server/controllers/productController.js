import Product from '../models/Product.js';

const getProducts = async (req, res) => {
  const products = await Product.find({});
  res.json(products);
};

const getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
};

const createProduct = async (req, res) => {
  const { name, price, description, image, category, tagline } = req.body;
  const product = new Product({
    name,
    price,
    description,
    image,
    category,
    tagline,
    rating: 0,
    reviews: 0,
  });

  const createdProduct = await product.save();
  res.status(201).json(createdProduct);
};

export { getProducts, getProductById, createProduct };
