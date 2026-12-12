/**
 * Kitap veri yapısı (interface).
 *
 * @typedef {Object} Book
 * @property {string} id         Benzersiz kimlik
 * @property {string} title      Kitap adı
 * @property {string} author     Yazar
 * @property {string} genre      Tür
 * @property {number} pages      Sayfa sayısı
 * @property {'toRead'|'reading'|'finished'} status  Okuma durumu
 * @property {number} rating     0-5 arası puan (0 = puanlanmadı)
 * @property {string} note       Kısa not
 * @property {string} createdAt  Eklenme tarihi (ISO)
 */

export const STATUSES = {
  toRead: { label: 'Okunacak', className: 'bg-sky-100 text-sky-800' },
  reading: { label: 'Okunuyor', className: 'bg-amber-100 text-amber-800' },
  finished: { label: 'Okundu', className: 'bg-emerald-100 text-emerald-800' },
};

export const GENRES = ['Roman', 'Bilim Kurgu', 'Tarih', 'Kişisel Gelişim', 'Yazılım', 'Felsefe', 'Diğer'];

/** Boş form değerleri */
export const EMPTY_BOOK = {
  title: '',
  author: '',
  genre: 'Roman',
  pages: '',
  status: 'toRead',
  rating: 0,
  note: '',
};

/** İlk açılışta gösterilen örnek kitaplar */
export const SAMPLE_BOOKS = [
  {
    id: 'b1', title: 'Kürk Mantolu Madonna', author: 'Sabahattin Ali', genre: 'Roman',
    pages: 160, status: 'finished', rating: 5, note: 'Tekrar okunmalı.', createdAt: '2026-11-02T10:00:00.000Z',
  },
  {
    id: 'b2', title: 'Clean Code', author: 'Robert C. Martin', genre: 'Yazılım',
    pages: 464, status: 'reading', rating: 4, note: 'Bölüm 6\'dayım.', createdAt: '2026-11-20T10:00:00.000Z',
  },
  {
    id: 'b3', title: 'Vakıf', author: 'Isaac Asimov', genre: 'Bilim Kurgu',
    pages: 255, status: 'toRead', rating: 0, note: '', createdAt: '2026-12-01T10:00:00.000Z',
  },
];

/**
 * Form verisini doğrular, hata mesajlarını alan adına göre döner.
 * @param {typeof EMPTY_BOOK} values
 */
export function validateBook(values) {
  const errors = {};
  if (values.title.trim().length < 2) errors.title = 'Kitap adı en az 2 karakter olmalı.';
  if (values.author.trim().length < 2) errors.author = 'Yazar adı en az 2 karakter olmalı.';
  const pages = Number(values.pages);
  if (values.pages !== '' && (!Number.isInteger(pages) || pages < 1 || pages > 5000)) {
    errors.pages = 'Sayfa sayısı 1-5000 arasında bir tam sayı olmalı.';
  }
  return errors;
}
