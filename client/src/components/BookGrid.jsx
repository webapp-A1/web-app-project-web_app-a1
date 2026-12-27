import { Link } from 'react-router-dom';
import BookCard from './BookCard.jsx';

export default function BookGrid({ books, error, loading, onToggleFavourite }) {
  if (loading) return <p className="empty">Loading your books…</p>;
  if (error) return <p className="error" role="alert">{error}</p>;
  if (!books.length)
    return <div className="empty"><p>No books yet. Add your first one.</p><Link to="/add" className="btn">Add Books</Link></div>;
  return (
    <ul className="grid">
      {books.map((b) => <li key={b._id}><BookCard book={b} onToggleFavourite={onToggleFavourite} /></li>)}
    </ul>
  );
}
