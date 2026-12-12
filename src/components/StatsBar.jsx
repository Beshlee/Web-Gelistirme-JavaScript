export default function StatsBar({ books }) {
  const finished = books.filter((b) => b.status === 'finished');
  const pagesRead = finished.reduce((sum, b) => sum + (b.pages || 0), 0);

  const stats = [
    ['Toplam kitap', books.length],
    ['Okunuyor', books.filter((b) => b.status === 'reading').length],
    ['Okundu', finished.length],
    ['Okunan sayfa', pagesRead.toLocaleString('tr-TR')],
  ];

  return (
    <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {stats.map(([label, value]) => (
        <div key={label} className="rounded-xl border border-stone-200 bg-white px-4 py-3">
          <dt className="text-xs text-stone-500">{label}</dt>
          <dd className="text-2xl font-semibold tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
