/**
 * 1-5 arası yıldız puanı. onChange verilmezse sadece gösterim yapar.
 */
export default function RatingStars({ value = 0, onChange }) {
  const readOnly = !onChange;
  return (
    <div className="flex gap-0.5" aria-label={`${value} / 5 puan`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          disabled={readOnly}
          onClick={() => onChange(n === value ? 0 : n)}
          className={`text-xl leading-none ${n <= value ? 'text-amber-500' : 'text-stone-300'} ${readOnly ? 'cursor-default' : 'hover:scale-110'}`}
          aria-label={`${n} yıldız`}
        >
          ★
        </button>
      ))}
    </div>
  );
}
