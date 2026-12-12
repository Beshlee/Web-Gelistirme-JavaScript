import { STATUSES } from '../interfaces/book';

const SORTS = {
  newest: 'En yeni',
  title: 'Ada göre (A-Z)',
  rating: 'Puana göre',
};

export default function FilterBar({ search, onSearch, status, onStatus, sort, onSort }) {
  const tabs = [['all', 'Tümü'], ...Object.entries(STATUSES).map(([k, s]) => [k, s.label])];

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap gap-1 rounded-lg bg-stone-200/60 p-1" role="tablist">
        {tabs.map(([key, label]) => (
          <button
            key={key}
            role="tab"
            aria-selected={status === key}
            onClick={() => onStatus(key)}
            className={`rounded-md px-3 py-1 text-sm ${status === key ? 'bg-white font-medium shadow-sm' : 'text-stone-600 hover:text-stone-900'}`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          type="search"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Kitap veya yazar ara..."
          className="w-full rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-sm outline-none focus:border-teal-600 sm:w-56"
          aria-label="Ara"
        />
        <select
          value={sort}
          onChange={(e) => onSort(e.target.value)}
          className="rounded-lg border border-stone-300 bg-white px-2 py-1.5 text-sm"
          aria-label="Sırala"
        >
          {Object.entries(SORTS).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
        </select>
      </div>
    </div>
  );
}
