import { Link } from 'react-router-dom';
import useBooks from './useBooks.js';
import BookGrid from './BookGrid.jsx';

export default function Home() {
  const { books, error, loading, toggleFavourite } = useBooks();
  return (
    <>
      <section className="hero">
        <h1>Welcome To The<br />Book Management System</h1>
        <p className="script"><span className="rule" /> Read . Organise . Explore</p>
        <Link to="/books" className="btn browse">&#9906; Browse Books &rarr;</Link>
      </section>
      <section>
        <div className="section-head">
          <h2>Featured Books</h2><span className="rule long" />
          <Link to="/books" className="viewall">View All &rarr;</Link>
        </div>
        <BookGrid books={books.slice(0, 3)} error={error} loading={loading} onToggleFavourite={toggleFavourite} />
      </section>
    </>
  );
}
