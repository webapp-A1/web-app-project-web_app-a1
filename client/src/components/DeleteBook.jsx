import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { getBook, deleteBook } from '../api.js';
import PageTitle from './PageTitle.jsx';

export default function DeleteBook() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => { getBook(id).then(setBook).catch((e) => setError(e.message)); }, [id]);

  async function confirmDelete() {
    try { await deleteBook(id); navigate('/books'); } catch (e) { setError(e.message); }
  }

  return (
    <section className="form-page">
      <PageTitle title="Delete Books" subtitle="This will remove the book for good" />
      {error && <p className="error" role="alert">{error}</p>}
      {book && (
        <div className="form-layout">
          <div className="image-col">
            <div className="image-box">
              {book.coverImage ? <img src={book.coverImage} alt={`Cover of ${book.title}`} /> : <span>No cover</span>}
            </div>
          </div>
          <div className="card-form">
            <div className="readonly">{book.title}</div>
            <div className="readonly">{book.author}</div>
            <div className="readonly">{book.year || 'Year not set'}</div>
            <p className="warn">Are you sure you want to delete this book?</p>
            <button className="btn wide danger" onClick={confirmDelete}>Delete Book</button>
          </div>
        </div>
      )}
      <Link to="/books" className="back">&larr; Back to Book List</Link>
    </section>
  );
}
