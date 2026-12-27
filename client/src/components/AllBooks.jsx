import useBooks from './useBooks.js';
import BookGrid from './BookGrid.jsx';

export default function AllBooks() {
  const { books, error, loading, toggleFavourite } = useBooks();
  return (
    <section>
      <div className="section-head"><h2>All Books ({books.length})</h2><span className="rule long" /></div>
      <BookGrid books={books} error={error} loading={loading} onToggleFavourite={toggleFavourite} />
    </section>
  );
}
