# 📚 Kitaplığım — Okuma Listesi Uygulaması

React ve Tailwind CSS ile geliştirilmiş, okuma listesini yönetmeye yarayan bir web uygulaması.
Kitap ekleyebilir, listeleyebilir, güncelleyebilir ve silebilirsiniz. Veriler tarayıcının
**LocalStorage**'ında saklanır; sayfa yenilense de kaybolmaz.

> **Eğitim:** Web Geliştirme; JavaScript — Proje
> **Hazırlayan:** Hüseyin Kaan Öztürk
> **Canlı demo:** _Netlify linki buraya eklenecek_

![Ana sayfa](docs/screenshots/ana-sayfa.png)

## Özellikler

| İşlem | Nasıl yapılır |
|---|---|
| **Ekle** | Soldaki formu doldurup **Ekle** düğmesine basın (kitap adı ve yazar zorunlu, form doğrulamalı). |
| **Listele** | Kitaplar sağda kart olarak listelenir; durum sekmeleri, arama ve sıralama ile süzülebilir. |
| **Güncelle** | Karttaki **Düzenle** ile form güncelleme moduna geçer; durum açılır menüsüyle hızlı güncelleme de yapılabilir. |
| **Sil** | Karttaki **Sil** düğmesi, onay alındıktan sonra kitabı kaldırır. |

Ek olarak: yıldızlı puanlama, istatistik kartları (toplam, okunan, okunan sayfa), bildirim mesajları, mobil uyumlu (responsive) tasarım.

## Kullanılan Teknolojiler

- **React 19** (Vite ile kurulum)
- **Tailwind CSS 4**
- **LocalStorage** (özel `useLocalStorage` hook'u)
- **Netlify** (yayınlama)

## Klasör Yapısı

```
src/
├── components/        # Tekrar kullanılabilir arayüz parçaları
│   ├── BookForm.jsx      # Ekle / güncelle formu
│   ├── BookList.jsx      # Liste ve boş durum
│   ├── BookItem.jsx      # Tek kitap kartı (düzenle, sil, durum)
│   ├── FilterBar.jsx     # Durum sekmeleri, arama, sıralama
│   ├── RatingStars.jsx   # Yıldız puanı
│   └── StatsBar.jsx      # İstatistik kartları
├── pages/
│   └── HomePage.jsx      # Uygulama durumu ve CRUD fonksiyonları
├── interfaces/
│   └── book.js           # Kitap veri yapısı, sabitler, doğrulama
├── hooks/
│   └── useLocalStorage.js
├── App.jsx
├── main.jsx
└── index.css             # Tailwind girişi
```

## Kurulum ve Çalıştırma

Gereksinim: Node.js 20 veya üzeri.

```bash
git clone <repo-adresi>
cd Web-Gelistirme-JavaScript
npm install
npm run dev        # http://localhost:5173
```

Üretim derlemesi: `npm run build` (çıktı `dist/` klasörüne yazılır).

## Netlify ile Yayınlama

1. Projeyi GitHub'a public repo olarak yükleyin.
2. [app.netlify.com](https://app.netlify.com) → **Add new site → Import an existing project** → GitHub reposunu seçin.
3. Ayarlar `netlify.toml` dosyasından otomatik okunur (Build command: `npm run build`, Publish directory: `dist`).
4. **Deploy** düğmesine basın ve verilen linki bu README'ye ekleyin.

## Proje Çıktıları

- HTML, CSS ve JavaScript temellerinin uygulanması
- Tailwind CSS kütüphanesinin kurulumu ve kullanımı
- React ile bileşen tabanlı geliştirme, state yönetimi ve özel hook yazımı
- Ekle / Listele / Güncelle / Sil işlemlerinin tamamı
- GitHub'a proje yükleme ve Netlify ile yayına alma
