import { useState } from 'react';
import { EMPTY_BOOK, GENRES, STATUSES, validateBook } from '../interfaces/book';
import RatingStars from './RatingStars';

/**
 * Kitap ekleme ve güncelleme formu.
 * editingBook doluysa form "güncelleme" modunda açılır.
 * Üst bileşen, düzenlenen kitap değiştiğinde formu `key` ile yeniden oluşturur.
 */
export default function BookForm({ editingBook, onSave, onCancel }) {
  const [values, setValues] = useState(() =>
    editingBook ? { ...EMPTY_BOOK, ...editingBook, pages: editingBook.pages || '' } : EMPTY_BOOK);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validateBook(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    onSave({
      ...values,
      title: values.title.trim(),
      author: values.author.trim(),
      pages: values.pages === '' ? 0 : Number(values.pages),
    });
    if (!editingBook) setValues(EMPTY_BOOK);
  };

  const input = 'w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20';
  const label = 'mb-1 block text-xs font-medium text-stone-600';

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm" noValidate>
      <h2 className="mb-4 text-lg font-semibold">
        {editingBook ? 'Kitabı Güncelle' : 'Yeni Kitap Ekle'}
      </h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="title" className={label}>Kitap adı *</label>
          <input id="title" name="title" value={values.title} onChange={handleChange} className={input} placeholder="Örn. Simyacı" />
          {errors.title && <p className="mt-1 text-xs text-red-600">{errors.title}</p>}
        </div>

        <div>
          <label htmlFor="author" className={label}>Yazar *</label>
          <input id="author" name="author" value={values.author} onChange={handleChange} className={input} placeholder="Örn. Paulo Coelho" />
          {errors.author && <p className="mt-1 text-xs text-red-600">{errors.author}</p>}
        </div>

        <div>
          <label htmlFor="pages" className={label}>Sayfa sayısı</label>
          <input id="pages" name="pages" type="number" min="1" value={values.pages} onChange={handleChange} className={input} />
          {errors.pages && <p className="mt-1 text-xs text-red-600">{errors.pages}</p>}
        </div>

        <div>
          <label htmlFor="genre" className={label}>Tür</label>
          <select id="genre" name="genre" value={values.genre} onChange={handleChange} className={input}>
            {GENRES.map((g) => <option key={g}>{g}</option>)}
          </select>
        </div>

        <div>
          <label htmlFor="status" className={label}>Durum</label>
          <select id="status" name="status" value={values.status} onChange={handleChange} className={input}>
            {Object.entries(STATUSES).map(([key, s]) => <option key={key} value={key}>{s.label}</option>)}
          </select>
        </div>

        <div className="sm:col-span-2">
          <span className={label}>Puan</span>
          <RatingStars value={values.rating} onChange={(rating) => setValues((v) => ({ ...v, rating }))} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="note" className={label}>Not</label>
          <textarea id="note" name="note" rows="2" value={values.note} onChange={handleChange} className={input} placeholder="Kısa bir not..." />
        </div>
      </div>

      <div className="mt-5 flex gap-2">
        <button type="submit" className="rounded-lg bg-teal-700 px-4 py-2 text-sm font-medium text-white hover:bg-teal-800">
          {editingBook ? 'Kaydet' : 'Ekle'}
        </button>
        {editingBook && (
          <button type="button" onClick={onCancel} className="rounded-lg border border-stone-300 px-4 py-2 text-sm hover:bg-stone-100">
            Vazgeç
          </button>
        )}
      </div>
    </form>
  );
}
