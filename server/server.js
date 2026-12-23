import express from 'express';
import cors from 'cors';
import productRoutes from './routes/productRoutes.js';
import cartRoutes from './routes/cartRoutes.js';

const app = express();
const PORT = process.env.PORT || 5000;
const configuredOrigins = (process.env.CORS_ORIGIN || '')
  .split(',')
  .map(origin => origin.trim())
  .filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    if (!origin) return callback(null, true);

    let hostname;
    try {
      hostname = new URL(origin).hostname;
    } catch {
      return callback(new Error('Invalid CORS origin'));
    }

    const isLocalLiveServer = hostname === 'localhost' || hostname === '127.0.0.1';
    if (isLocalLiveServer || configuredOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(new Error('Origin is not allowed by CORS'));
  }
}));
app.use(express.json());

app.use('/products', productRoutes);
app.use('/cart', cartRoutes);
app.get('/', (_req, res) => res.json({ message: 'Shopping Cart API is running' }));

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: 'Something went wrong on the server.' });
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
