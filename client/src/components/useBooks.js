import { useEffect, useState } from 'react';
import { getBooks, updateBook } from '../api.js';

export default function useBooks() {
  const [books, setBooks] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBooks().then(setBooks).catch((e) => setError(e.message)).finally(() => setLoading(false));
  }, []);

  async function toggleFavourite(book) {
    try {
      const saved = await updateBook(book._id, { favourite: !book.favourite });
      setBooks((prev) => prev.map((b) => (b._id === saved._id ? saved : b)));
    } catch (e) { setError(e.message); }
  }
  return { books, error, loading, toggleFavourite };
}
