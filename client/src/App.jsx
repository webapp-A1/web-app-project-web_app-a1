import { Routes, Route, NavLink, Link } from 'react-router-dom';
import Home from './components/Home.jsx';
import AllBooks from './components/AllBooks.jsx';
import BookForm from './components/BookForm.jsx';
import DeleteBook from './components/DeleteBook.jsx';

export default function App() {
  return (
    <>
      <header className="nav">
        <Link to="/" className="brand">
          <span className="logo" aria-hidden="true">&#9776;</span>
          <span>Book Management<br />System</span>
        </Link>
        <nav aria-label="Main">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/books">Books</NavLink>
          <NavLink to="/add">Add Books</NavLink>
          <span className="avatar" aria-hidden="true">&#9679;</span>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/books" element={<AllBooks />} />
          <Route path="/add" element={<BookForm />} />
          <Route path="/edit/:id" element={<BookForm />} />
          <Route path="/delete/:id" element={<DeleteBook />} />
        </Routes>
      </main>
    </>
  );
}
