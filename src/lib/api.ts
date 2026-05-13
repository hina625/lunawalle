import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor for tokens
api.interceptors.request.use((config) => {
  const userInfo = localStorage.getItem('userInfo');
  if (userInfo) {
    const { token } = JSON.parse(userInfo);
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const productApi = {
  getProducts: async () => {
    const { data } = await api.get('/products');
    return data;
  },
  getProduct: async (id: string) => {
    const { data } = await api.get(`/products/${id}`);
    return data;
  },
};

export const categoryApi = {
  getCategories: async () => {
    const { data } = await api.get('/categories');
    return data;
  },
};

export const contentApi = {
  getTestimonials: async () => {
    const { data } = await api.get('/testimonials');
    return data;
  },
  getBlogPosts: async () => {
    const { data } = await api.get('/blog');
    return data;
  },
  getFaqs: async () => {
    const { data } = await api.get('/faqs');
    return data;
  },
};

export default api;
