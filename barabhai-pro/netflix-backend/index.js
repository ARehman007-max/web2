import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './utils/db.js';
import { movieRouter } from './routes/movie.route.js';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

app.use(cors({
  origin: process.env.BASE_URL,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ Home Route
app.get('/', (req, res) => {
  res.send('✅ Netflix Backend is Running!');
});

// Routes
app.use('/api/movies', movieRouter);

app.listen(PORT, () => {
  console.log(` Server running on http://localhost:${PORT}`);
});
app.get('/', (req, res) => {
  res.send(' Netflix Backend is Running!');
});
