# 📚 Kitaplığım — Okuma Listesi Uygulaması

React ve Tailwind CSS ile geliştirilmiş, okuma listesini yönetmeye yarayan bir web uygulaması.
Kitap ekleyebilir, listeleyebilir, güncelleyebilir ve silebilirsiniz. Veriler tarayıcının
**LocalStorage**'ında saklanır; sayfa yenilense de kaybolmaz.

> **Eğitim:** Web Geliştirme; JavaScript — Proje
> **Hazırlayan:** Hüseyin Kaan Öztürk
> **Canlı demo:** https://beshlee.github.io/Web-Gelistirme-JavaScript/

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
- **GitHub Pages + GitHub Actions** (yayınlama; Netlify ayarı da hazır)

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

## Yayınlama (GitHub Pages)

Site, `main` dalına yapılan her yüklemede `.github/workflows/deploy.yml` iş akışıyla
otomatik derlenir ve GitHub Pages'te yayınlanır:
**https://beshlee.github.io/Web-Gelistirme-JavaScript/**

Kurulum (bir kez): GitHub'da repo → **Settings → Pages → Build and deployment → Source: GitHub Actions**.

Netlify'a yayınlamak isterseniz ayarlar `netlify.toml` dosyasında hazırdır
(Build command: `npm run build`, Publish directory: `dist`).

## Proje Çıktıları

- HTML, CSS ve JavaScript temellerinin uygulanması
- Tailwind CSS kütüphanesinin kurulumu ve kullanımı
- React ile bileşen tabanlı geliştirme, state yönetimi ve özel hook yazımı
- Ekle / Listele / Güncelle / Sil işlemlerinin tamamı
- GitHub'a proje yükleme ve GitHub Actions ile otomatik yayına alma (GitHub Pages)
