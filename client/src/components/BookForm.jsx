import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { getBook, addBook, updateBook } from '../api.js';
import PageTitle from './PageTitle.jsx';

const empty = { title: '', author: '', year: '', coverImage: '' };

// Shrink the chosen image so it stays small enough to store in MongoDB
function readImage(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, 400 / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = img.width * scale; canvas.height = img.height * scale;
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export default function BookForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const fileRef = useRef();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) getBook(id).then((b) => setForm({ ...empty, ...b, year: b.year ?? '' })).catch((e) => setError(e.message));
  }, [id]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const pickImage = async (e) => {
    const file = e.target.files[0];
    if (file) setForm({ ...form, coverImage: await readImage(file) });
  };

  async function submit(e) {
    e.preventDefault();
    setError('');
    const payload = { ...form, year: form.year === '' ? undefined : Number(form.year) };
    try {
      id ? await updateBook(id, payload) : await addBook(payload);
      navigate('/books');
    } catch (err) { setError(err.message); }
  }

  return (
    <section className="form-page">
      <PageTitle title={id ? 'Edit Books' : 'Add Books'} subtitle={id ? 'Update the details of your book' : 'Add a new book to your shelf'} />
      <div className="form-layout">
        <div className="image-col">
          <div className="image-box">
            {form.coverImage ? <img src={form.coverImage} alt="Book cover preview" /> : <span>No cover yet</span>}
          </div>
          <input ref={fileRef} type="file" accept="image/*" hidden onChange={pickImage} />
          <button type="button" className="btn flat" onClick={() => fileRef.current.click()}>Change Image</button>
        </div>
        <form className="card-form" onSubmit={submit}>
          {error && <p className="error" role="alert">{error}</p>}
          <input name="title" placeholder="Title" aria-label="Title" value={form.title} onChange={change} required />
          <input name="author" placeholder="Author" aria-label="Author" value={form.author} onChange={change} required />
          <input name="year" type="number" placeholder="Year" aria-label="Year" value={form.year} onChange={change} />
          <button className="btn wide" type="submit">{id ? 'Save Changes' : '+ Add Book'}</button>
        </form>
      </div>
      <Link to="/books" className="back">&larr; Back to Book List</Link>
    </section>
  );
}
