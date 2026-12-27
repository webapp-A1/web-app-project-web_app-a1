const router = require('express').Router();
const Book = require('../models/Book');

const fail = (res, err, code = 400) => res.status(code).json({ message: err.message });

// Read all
router.get('/', async (req, res) => {
  try { res.json(await Book.find().sort({ createdAt: -1 })); } catch (e) { fail(res, e, 500); }
});

// Read one
router.get('/:id', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    book ? res.json(book) : res.status(404).json({ message: 'Book not found' });
  } catch (e) { fail(res, e); }
});

// Create
router.post('/', async (req, res) => {
  try { res.status(201).json(await Book.create(req.body)); } catch (e) { fail(res, e); }
});

// Update
router.put('/:id', async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    book ? res.json(book) : res.status(404).json({ message: 'Book not found' });
  } catch (e) { fail(res, e); }
});

// Delete
router.delete('/:id', async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    book ? res.json({ message: 'Book deleted' }) : res.status(404).json({ message: 'Book not found' });
  } catch (e) { fail(res, e); }
});

module.exports = router;
