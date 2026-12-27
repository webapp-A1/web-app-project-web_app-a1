import { Link } from 'react-router-dom';

export default function BookCard({ book, onToggleFavourite }) {
  return (
    <article className="book">
      <div className="cover">
        {book.coverImage ? <img src={book.coverImage} alt={`Cover of ${book.title}`} /> : <span>No cover</span>}
      </div>
      <div className="info">
        <h3>{book.title}</h3>
        <p>Author: {book.author}</p>
        {book.year && <p>Year: {book.year}</p>}
        <div className="pills">
          <Link to={`/edit/${book._id}`} className="pill" aria-label={`Edit ${book.title}`}>EDIT</Link>
          <Link to={`/delete/${book._id}`} className="pill" aria-label={`Delete ${book.title}`}>DELETE</Link>
        </div>
      </div>
      <button className={`heart ${book.favourite ? 'on' : ''}`} onClick={() => onToggleFavourite(book)}
        aria-pressed={book.favourite} aria-label={`Favourite ${book.title}`}>&#9829;</button>
    </article>
  );
}
