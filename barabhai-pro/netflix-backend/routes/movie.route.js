import express from 'express';
import { addMovie, searchMovies, transactionalAdd } from '../controllers/movie.controller.js';
import { debounceMiddleware } from '../middlewares/debounce.middleware.js';

export const movieRouter = express.Router();

movieRouter.post('/add', addMovie);
movieRouter.post('/add-safe', transactionalAdd);
movieRouter.get('/search', debounceMiddleware, searchMovies);
