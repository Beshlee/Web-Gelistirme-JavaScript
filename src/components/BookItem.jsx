import { STATUSES } from '../interfaces/book';
import RatingStars from './RatingStars';

export default function BookItem({ book, isEditing, onEdit, onDelete, onStatusChange }) {
  const status = STATUSES[book.status];

  return (
    <li className={`rounded-xl border bg-white p-4 shadow-sm transition ${isEditing ? 'border-teal-600 ring-2 ring-teal-600/20' : 'border-stone-200'}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate font-semibold">{book.title}</h3>
          <p className="text-sm text-stone-500">
            {book.author} · {book.genre}{book.pages ? ` · ${book.pages} sayfa` : ''}
          </p>
        </div>
        <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${status.className}`}>
          {status.label}
        </span>
      </div>

      {book.note && <p className="mt-2 text-sm text-stone-600">{book.note}</p>}

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <RatingStars value={book.rating} />
        <div className="flex gap-1.5">
          <select
            value={book.status}
            onChange={(e) => onStatusChange(book.id, e.target.value)}
            className="rounded-md border border-stone-300 bg-white px-2 py-1 text-xs"
            aria-label="Durumu değiştir"
          >
            {Object.entries(STATUSES).map(([key, s]) => <option key={key} value={key}>{s.label}</option>)}
          </select>
          <button onClick={() => onEdit(book)} className="rounded-md border border-stone-300 px-2.5 py-1 text-xs hover:bg-stone-100">
            Düzenle
          </button>
          <button onClick={() => onDelete(book)} className="rounded-md border border-red-200 px-2.5 py-1 text-xs text-red-700 hover:bg-red-50">
            Sil
          </button>
        </div>
      </div>
    </li>
  );
}
