import { useMemo, useState } from 'react';
import BookForm from '../components/BookForm';
import BookList from '../components/BookList';
import FilterBar from '../components/FilterBar';
import StatsBar from '../components/StatsBar';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { SAMPLE_BOOKS } from '../interfaces/book';

export default function HomePage() {
  const [books, setBooks] = useLocalStorage('kitapligim.books', SAMPLE_BOOKS);
  const [editingBook, setEditingBook] = useState(null);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [sort, setSort] = useState('newest');
  const [toast, setToast] = useState('');

  const notify = (message) => {
    setToast(message);
    setTimeout(() => setToast(''), 2500);
  };

  // EKLE ve GÜNCELLE
  const handleSave = (data) => {
    if (editingBook) {
      setBooks((list) => list.map((b) => (b.id === editingBook.id ? { ...b, ...data } : b)));
      setEditingBook(null);
      notify(`"${data.title}" güncellendi.`);
    } else {
      const book = { ...data, id: crypto.randomUUID(), createdAt: new Date().toISOString() };
      setBooks((list) => [book, ...list]);
      notify(`"${data.title}" eklendi.`);
    }
  };

  // SİL
  const handleDelete = (book) => {
    if (!window.confirm(`"${book.title}" silinsin mi?`)) return;
    setBooks((list) => list.filter((b) => b.id !== book.id));
    if (editingBook?.id === book.id) setEditingBook(null);
    notify(`"${book.title}" silindi.`);
  };

  // Hızlı durum güncelleme
  const handleStatusChange = (id, newStatus) => {
    setBooks((list) => list.map((b) => (b.id === id ? { ...b, status: newStatus } : b)));
  };

  // LİSTELE (filtre + arama + sıralama)
  const visibleBooks = useMemo(() => {
    const q = search.trim().toLocaleLowerCase('tr-TR');
    const result = books.filter((b) =>
      (status === 'all' || b.status === status) &&
      (!q || `${b.title} ${b.author}`.toLocaleLowerCase('tr-TR').includes(q)));

    const sorters = {
      newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
      title: (a, b) => a.title.localeCompare(b.title, 'tr-TR'),
      rating: (a, b) => b.rating - a.rating,
    };
    return [...result].sort(sorters[sort]);
  }, [books, search, status, sort]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <header className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-teal-900">📚 Kitaplığım</h1>
        <p className="text-stone-500">Okuma listenizi ekleyin, takip edin, puanlayın.</p>
      </header>

      <StatsBar books={books} />

      <main className="mt-6 grid gap-6 lg:grid-cols-[360px_1fr]">
        <aside className="lg:sticky lg:top-6 lg:self-start">
          <BookForm key={editingBook?.id ?? 'new'} editingBook={editingBook} onSave={handleSave} onCancel={() => setEditingBook(null)} />
        </aside>

        <section className="space-y-4">
          <FilterBar
            search={search} onSearch={setSearch}
            status={status} onStatus={setStatus}
            sort={sort} onSort={setSort}
          />
          <BookList
            books={visibleBooks}
            editingId={editingBook?.id}
            onEdit={setEditingBook}
            onDelete={handleDelete}
            onStatusChange={handleStatusChange}
          />
        </section>
      </main>

      {toast && (
        <div role="status" className="fixed bottom-5 left-1/2 -translate-x-1/2 rounded-lg bg-stone-900 px-4 py-2 text-sm text-white shadow-lg">
          {toast}
        </div>
      )}

      <footer className="mt-10 text-center text-xs text-stone-400">
        Hüseyin Kaan Öztürk · Web Geliştirme; JavaScript Eğitimi Projesi · React + Tailwind CSS
      </footer>
    </div>
  );
}
