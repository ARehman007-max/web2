import mongoose from 'mongoose';

const movieSchema = new mongoose.Schema({
  title: { type: String, required: true },
  genre: String,
  description: String,
  releaseDate: Date,
  language: String
}, { timestamps: true });

export const Movie = mongoose.model('Movie', movieSchema);
