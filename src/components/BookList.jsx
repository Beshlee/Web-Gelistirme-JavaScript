import BookItem from './BookItem';

export default function BookList({ books, editingId, onEdit, onDelete, onStatusChange }) {
  if (books.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-stone-300 bg-white p-10 text-center text-sm text-stone-500">
        Bu filtreye uyan kitap yok. Soldaki formdan yeni bir kitap ekleyebilirsiniz.
      </div>
    );
  }

  return (
    <ul className="grid gap-3">
      {books.map((book) => (
        <BookItem
          key={book.id}
          book={book}
          isEditing={book.id === editingId}
          onEdit={onEdit}
          onDelete={onDelete}
          onStatusChange={onStatusChange}
        />
      ))}
    </ul>
  );
}
