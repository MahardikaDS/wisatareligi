# Laporan Pengembangan Sistem Informasi Pariwisata Religi
**Studi Kasus:** Makam Syaichona Kholil, Bangkalan

---

## 1. Pendahuluan

### 1.1 Latar Belakang
Makam Syaichona Kholil di Bangkalan merupakan salah satu destinasi wisata religi terpenting di Jawa Timur, menarik ribuan peziarah setiap harinya. Untuk meningkatkan kenyamanan dan kemudahan akses informasi bagi para pengunjung, diperlukan sebuah platform digital yang modern, responsif, dan mudah dikelola. 

### 1.2 Tujuan Proyek
Proyek ini bertujuan untuk membangun Sistem Informasi Pariwisata Religi berbasis web yang berfungsi sebagai:
1. **Pusat Informasi Publik:** Menyediakan sejarah, panduan ziarah, adab, rute, dan berita terkini.
2. **Direktori Fasilitas Interaktif:** Menampilkan peta interaktif yang memuat lokasi fasilitas penting (toilet, masjid, area parkir, penginapan).
3. **Sistem Manajemen Konten (CMS):** Memudahkan pengelola (admin) dalam memperbarui data fasilitas, berita, pengaturan website, dan melacak aktivitas log tanpa memerlukan keahlian pemrograman lanjutan.

---

## 2. Arsitektur & Teknologi Utama

Sistem ini dikembangkan menggunakan *stack* teknologi modern (JAMStack) untuk memastikan kecepatan, keamanan, dan skalabilitas:

*   **Frontend Framework:** Next.js 14+ (App Router) & React.js
*   **Styling & UI:** Tailwind CSS, Framer Motion (untuk animasi UI premium), Lucide React (ikonografi).
*   **Backend & Database (BaaS):** Supabase (PostgreSQL).
*   **Authentication & Security:** Supabase Auth & Row Level Security (RLS).
*   **Penyimpanan Berkas (Storage):** Supabase Storage (untuk unggahan gambar berita).
*   **Peta Interaktif:** Leaflet.js / React-Leaflet.
*   **Manajemen Status & Notifikasi:** React Hot Toast.

---

## 3. Fitur yang Diimplementasikan

### 3.1 Antarmuka Pengunjung (Public Facing)
1.  **Beranda (Home):** Tampilan modern bergaya *glassmorphism* dengan navigasi cepat ke informasi esensial.
2.  **Profil Syaichona Kholil:** Menampilkan sejarah, nasab, kiprah, dan ajaran beliau.
3.  **Panduan Peziarah:** Memuat informasi tata tertib, adab ziarah, doa-doa, dan panduan rute perjalanan.
4.  **Peta Fasilitas Interaktif:** Peta digital terintegrasi yang menunjukkan titik-titik fasilitas di sekitar area makam secara *real-time*.
5.  **Pusat Berita/Pengumuman:** Halaman untuk membaca berita terkini, pengumuman jadwal kegiatan, atau progres infrastruktur.

### 3.2 Antarmuka Administrator (CMS Dashboard)
1.  **Dasbor Analitik & Log Aktivitas:** Menampilkan statistik jumlah berita, fasilitas, dan admin, serta *widget* log aktivitas *real-time* yang digerakkan oleh fungsi *Trigger* dari PostgreSQL.
2.  **Manajemen Berita (CRUD):** 
    *   Editor teks gaya WYSIWYG.
    *   Pengunggahan gambar *cover* yang otomatis tersimpan ke Supabase Storage.
    *   Auto-generate *slug* URL dan ringkasan teks.
3.  **Manajemen Fasilitas (CRUD):**
    *   Input data fasilitas (kategori, deskripsi).
    *   **Fitur Spesial:** Deteksi lokasi GPS (*Geolocation*) dan *Map Picker* interaktif di mana admin bisa menggeser *pin* pada peta untuk menentukan koordinat pasti.
4.  **Pengaturan Website Dinamis:** Pengelolaan nama website, meta deskripsi SEO, nomor telepon, dan email yang langsung tersinkronisasi ke *Navbar* dan *Footer* publik.
5.  **Manajemen Admin & Keamanan:**
    *   Penambahan/Penghapusan staf admin.
    *   Ubah profil dan kata sandi mandiri.
    *   Sistem Bypass RLS menggunakan *Service Role Key* untuk operasi tingkat tinggi (seperti pembuatan/penghapusan akun *Auth* secara sepihak oleh sistem).

### 3.3 Peningkatan Pengalaman Pengguna (UX Enhancements)
*   **Toast Notifications:** Menggantikan `alert()` bawaan browser dengan notifikasi melayang dari `react-hot-toast` yang informatif dan memiliki *state loading*.
*   **Custom Confirm Dialog:** Menggantikan `confirm()` bawaan dengan modal konfirmasi berbasis Framer Motion yang memberikan nuansa premium saat melakukan aksi destruktif (penghapusan data).
*   **Dark Mode Support:** Sistem otomatis menyesuaikan preferensi tema perangkat pengunjung (Terang/Gelap).

---

## 4. Struktur Basis Data (Skema Utama)

Sistem menggunakan PostgreSQL (Supabase) dengan tabel utama sebagai berikut:
1.  `web_settings`: Menyimpan konfigurasi tunggal website (Nama Web, SEO, Kontak).
2.  `admin_profiles`: Relasi data ke tabel `auth.users` Supabase untuk menyimpan nama staf.
3.  `berita`: Menyimpan konten pengumuman/artikel (id, judul, slug, konten, ringkasan, url_gambar, kategori).
4.  `fasilitas`: Menyimpan titik lokasi (id, nama, deskripsi, latitude, longitude, kategori).
5.  `activity_logs`: Menyimpan riwayat audit (id, action_type, description). **Terisi secara otomatis melalui Database Trigger `AFTER INSERT OR UPDATE OR DELETE` pada tabel berita dan fasilitas.**

---

## 5. Kesimpulan dan Rencana Pengembangan

**Kesimpulan:**
Sistem Informasi Pariwisata Religi Makam Syaichona Kholil telah berhasil dibangun dengan standar kualitas industri perangkat lunak masa kini. Penggunaan Next.js dan Supabase memastikan bahwa website akan memuat dengan sangat cepat (mendukung SEO) sekaligus memberikan kemudahan pengelolaan data bagi pihak yayasan/pengurus makam.

**Potensi Pengembangan Masa Depan (Future Scope):**
*   Penambahan fitur **Donasi Online (Payment Gateway Integration)**.
*   Pembuatan buku tamu (Guestbook) digital untuk pengunjung.
*   Integrasi Virtual Tour 360 derajat di area makam.
*   Dukungan multi-bahasa (Inggris/Arab) untuk mengakomodasi wisatawan mancanegara.

---
*Laporan ini dihasilkan secara otomatis dari hasil siklus pengembangan perangkat lunak (SDLC).*
