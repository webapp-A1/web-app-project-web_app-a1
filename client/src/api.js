const BASE = '/api/books';

async function request(url, options) {
  const res = await fetch(url, { headers: { 'Content-Type': 'application/json' }, ...options });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Something went wrong');
  return data;
}

export const getBooks = () => request(BASE);
export const getBook = (id) => request(`${BASE}/${id}`);
export const addBook = (book) => request(BASE, { method: 'POST', body: JSON.stringify(book) });
export const updateBook = (id, book) => request(`${BASE}/${id}`, { method: 'PUT', body: JSON.stringify(book) });
export const deleteBook = (id) => request(`${BASE}/${id}`, { method: 'DELETE' });
