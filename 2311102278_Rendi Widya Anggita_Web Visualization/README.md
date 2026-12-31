# Dashboard Visualisasi Data Ekosistem Pembayaran Digital QRIS Indonesia (2021-2026)

Aplikasi dashboard visualisasi data berbasis web menggunakan **HTML5, CSS3, JavaScript, dan Chart.js** yang menyajikan perkembangan ekosistem pembayaran digital **QRIS (Quick Response Code Indonesian Standard)** di Indonesia berdasarkan publikasi resmi **Bank Indonesia (BI)** dan **Asosiasi Sistem Pembayaran Indonesia (ASPI)**.

---

## Identitas Proyek

- **Nama:** Rendi Widya Anggita
- **NIM:** 2311102278
- **Program Studi:** S1 Teknik Informatika
- **Mata Kuliah:** Visualisasi Data
- **Repository GitHub:** [https://github.com/rendiwidyanggita/Dashboard-QRIS-Indonesia](https://github.com/rendiwidyanggita/Dashboard-QRIS-Indonesia)
- **Link Deployment Vercel:** [https://dashboard-qris-indonesia.vercel.app/](https://dashboard-qris-indonesia.vercel.app/)

---

## Tujuan Dashboard

Dashboard ini dibangun untuk memberikan gambaran yang ringkas, informatif, dan mudah dipahami mengenai percepatan transformasi pembayaran digital di Indonesia melalui QRIS dari tiga sudut pandang utama yang saling terhubung:

1. **Pertumbuhan dari waktu ke waktu** (ekspansi jumlah pengguna dan merchant nasional 2021-2026).
2. **Distribusi geografis** (perbandingan jumlah merchant QRIS pada 10 provinsi teratas di Indonesia).
3. **Inklusi ekonomi** (proporsi keterlibatan UMKM dibandingkan usaha besar dan layanan lainnya).

---

## Sumber dan Deskripsi Dataset

Seluruh data terstruktur disimpan terpisah dalam berkas [`data/qris-indonesia.json`](./data/qris-indonesia.json) dan dimuat secara dinamis menggunakan `fetch()` agar transparan serta mudah diaudit.

Sumber data terbuka resmi yang dapat dibuka dan diverifikasi langsung:

1. **ASPI (Asosiasi Sistem Pembayaran Indonesia) - Statistik QRIS**
   - URL: [https://aspi-indonesia.or.id/statistik-qris/](https://aspi-indonesia.or.id/statistik-qris/)
   - Cakupan: Statistik historis jumlah pengguna, jumlah merchant, volume transaksi, serta sebaran merchant QRIS.
2. **Bank Indonesia - Statistik Sistem Pembayaran dan Infrastruktur Pasar Keuangan (SPIP)**
   - URL: [https://www.bi.go.id/id/statistik/ekonomi-keuangan/spip/Default.aspx](https://www.bi.go.id/id/statistik/ekonomi-keuangan/spip/Default.aspx)
   - Cakupan: Indikator resmi sistem pembayaran ritel nasional dan perkembangan transaksi nontunai.
3. **Bank Indonesia - Siaran Pers & Hasil Rapat Dewan Gubernur (RDG)**
   - URL: [https://www.bi.go.id/id/publikasi/ruang-media/news-release/default.aspx](https://www.bi.go.id/id/publikasi/ruang-media/news-release/default.aspx)
   - Cakupan: Pemutakhiran capaian QRIS Semester I 2026 hingga November 2026 serta proporsi merchant UMKM.

---

## Penjelasan Visualisasi

Dashboard menyajikan **4 kartu indikator utama (KPI)** serta **3 jenis visualisasi Chart.js**:

### 1. Line Chart: Tren Pertumbuhan Pengguna dan Merchant QRIS Nasional (2021-2026)
- **Fungsi:** Menampilkan tren perubahan dua metrik utama dalam satuan yang seragam (juta) dari akhir 2021 hingga November 2026.
- **Temuan Utama:** Pengguna QRIS meningkat lebih dari enam kali lipat dari **12,0 juta** (2021) menjadi **73,27 juta** (November 2026), sementara jumlah merchant tumbuh dari **12,3 juta** menjadi **53,47 juta**. Tooltip interaktif juga menampilkan volume transaksi tahunan (hingga **15,51 miliar** transaksi pada 2025 dan **12,55 miliar** transaksi pada Semester I 2026).

### 2. Bar Chart (Horizontal): 10 Provinsi dengan Jumlah Merchant QRIS Terbanyak
- **Fungsi:** Membandingkan jumlah merchant QRIS antar kategori wilayah provinsi secara jelas dan mudah dibaca di desktop maupun smartphone.
- **Temuan Utama:** Konsentrasi merchant masih terpusat di Pulau Jawa dengan **Jawa Barat (9,38 juta)**, **DKI Jakarta (5,60 juta)**, **Jawa Timur (5,23 juta)**, **Jawa Tengah (4,50 juta)**, dan **Banten (2,62 juta)** di lima besar nasional (~64% total nasional). Di luar Pulau Jawa, **Sumatra Utara (1,45 juta)**, **Sulawesi Selatan (1,17 juta)**, **Sumatra Selatan (0,98 juta)**, dan **Bali (0,96 juta)** menjadi pusat adopsi terbesar.

### 3. Pie Chart: Komposisi Merchant QRIS Menurut Skala Usaha
- **Fungsi:** Menunjukkan proporsi atau komposisi pelaku usaha dalam ekosistem merchant QRIS nasional (basis data Semester I 2026 sebesar 44,86 juta merchant).
- **Temuan Utama:** Sebesar **96,68%** (~43,37 juta) merchant QRIS merupakan pelaku **UMKM (Usaha Mikro, Kecil, dan Menengah)**, sedangkan **3,32%** (~1,49 juta) berasal dari kategori **Usaha Besar, Institusi, dan Layanan Khusus**.

---

## Teknologi dan Struktur Proyek

- **HTML5 & CSS3:** Struktur semantik aksesibel, CSS Grid & Flexbox responsif (desktop, tablet, smartphone).
- **JavaScript (ES6+):** Pemrosesan data JSON asinkron dengan penanganan loading, error, dan empty state.
- **Chart.js v4:** Library grafik interaktif responsif (`line`, `bar`, `pie`).

```text
dashboard-qris-indonesia/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
├── data/
│   └── qris-indonesia.json
├── screenshots/
│   ├── desktop.png
│   └── mobile.png
└── README.md
```

---

## Cara Menjalankan Secara Lokal

Karena dashboard memuat data menggunakan `fetch('./data/qris-indonesia.json')`, jalankan melalui server HTTP lokal:

```bash
python3 -m http.server 8000
```

Kemudian buka `http://localhost:8000` di browser.

---

## Tangkapan Layar Dashboard

### Tampilan Desktop (1440px)
![Tampilan Desktop Dashboard QRIS Indonesia](./screenshots/desktop.png)

### Tampilan Smartphone (390px)
![Tampilan Smartphone Dashboard QRIS Indonesia](./screenshots/mobile.png)
