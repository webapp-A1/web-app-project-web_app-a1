const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'Title is required'], trim: true },
    author: { type: String, required: [true, 'Author is required'], trim: true },
    year: { type: Number, min: 0, max: 2100 },
    coverImage: { type: String, default: '' }, // small data URL
    favourite: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Book', bookSchema);
