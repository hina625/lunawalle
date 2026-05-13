import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import morgan from 'morgan';
import connectDB from './config/db.js';
import userRoutes from './routes/userRoutes.js';
import productRoutes from './routes/productRoutes.js';

dotenv.config();

// Connect to Database
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'LunaWalle API is running' });
});

// Routes
app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);

// Mock data routes (for things not yet in DB)
import { categories, testimonials, blogPosts, faqs } from './data.js';
app.get('/api/categories', (req, res) => res.json(categories));
app.get('/api/testimonials', (req, res) => res.json(testimonials));
app.get('/api/blog', (req, res) => res.json(blogPosts));
app.get('/api/faqs', (req, res) => res.json(faqs));

// Basic Error Handler
app.use((err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
});

app.listen(PORT, () => {
  console.log(`Server is running in ${process.env.NODE_ENV} mode on http://localhost:${PORT}`);
});
