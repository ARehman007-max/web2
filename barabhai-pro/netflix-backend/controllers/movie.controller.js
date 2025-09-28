import { Movie } from '../models/movie.model.js';
import mongoose from 'mongoose';


export const addMovie = async (req, res) => {
  try {
    const newMovie = new Movie(req.body);
    const saved = await newMovie.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ error: 'Failed to add movie' });
  }
};

// Search movie
export const searchMovies = async (req, res) => {
  try {
    const { q } = req.query;
    const regex = new RegExp(q, 'i'); // case-insensitive search
    const movies = await Movie.find({ title: { $regex: regex } });
    res.json(movies);
  } catch (err) {
    res.status(500).json({ error: 'Search failed' });
  }
};


export const transactionalAdd = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const newMovie = new Movie(req.body);
    await newMovie.save({ session });

    await session.commitTransaction();
    res.status(201).json({ message: 'Movie added with transaction' });
  } catch (err) {
    await session.abortTransaction();
    res.status(500).json({ error: 'Transaction failed, rolled back' });
  } finally {
    session.endSession();
  }
};
