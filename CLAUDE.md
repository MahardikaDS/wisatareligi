@AGENTS.md

# Blueprint Project: Sistem Informasi Pariwisata Religi Makam Syaichona Kholil Bangkalan

Dokumen ini berisi spesifikasi arsitektur Halaman User, Halaman Admin, beserta Skema Database sebagai acuan utama (blueprint) dalam pengembangan menggunakan Next.js dan Supabase.

---

## Bagian 1: Detail Halaman User (Sisi Publik / Frontend)

Halaman ini berfokus pada kemudahan akses informasi bagi para peziarah, terutama saat diakses melalui smartphone.

- **Beranda (Homepage):**
  - **Hero Section:** Menampilkan visual utama (foto estetik area masjid/makam) dengan teks sambutan.
  - **Akses Cepat (Quick Links):** Tombol menuju Peta, Panduan, atau Profil.
  - **Sekilas Info:** Ringkasan singkat profil Syaichona Kholil.
  - **Highlight Berita:** Menampilkan 3 artikel atau pengumuman terbaru.
- **Profil & Sejarah:**
  - **Biografi Singkat:** Narasi perjalanan hidup dan nilai historis Syaichona Kholil.
  - **Sejarah Kawasan:** Informasi mengenai pembangunan masjid dan area makam.
- **Panduan Peziarah:**
  - **Adab & Tata Tertib:** Aturan berpakaian, perilaku, dan pantangan selama berada di area religi.
  - **Informasi Rute & Transportasi:** Arahan dasar menuju lokasi (untuk kendaraan pribadi maupun bus).
- **Pusat Informasi & Berita:**
  - **Daftar Artikel:** Halaman feed berita dengan thumbnail, judul, dan tanggal rilis.
  - **Detail Artikel:** Halaman utuh saat satu berita diklik (mendukung teks panjang dan gambar).
- **Peta Interaktif (Fasilitas):**
  - **Integrasi Google Maps:** Menampilkan peta interaktif secara visual.
  - **Marker / Titik Lokasi:** Penanda untuk area parkir, toilet, tempat wudhu, area makam, dan sentra kuliner/oleh-oleh.
  - **Detail Marker:** Informasi singkat (nama dan deskripsi) yang muncul saat titik di peta diklik.

---

## Bagian 2: Detail Halaman Admin (Sisi Backend / CMS)

Area ini diproteksi oleh sistem login dan berfungsi sebagai pusat kontrol data.

- **Autentikasi (Gerbang Admin):**
  - **Halaman Login:** Form email dan password khusus untuk pengelola (menggunakan Supabase Auth).
- **Dashboard Utama:**
  - **Ringkasan Data:** Menampilkan total jumlah berita yang dipublikasikan dan total titik fasilitas di peta.
- **Manajemen Berita (Artikel & Pengumuman):**
  - **Daftar Berita:** Tabel yang berisi seluruh berita (termasuk draf).
  - **Tulis/Edit Berita (Text Editor):** Form untuk memasukkan judul, mengunggah foto thumbnail, dan mengetik isi berita menggunakan format yang rapi (tebal, miring, poin).
  - **Kontrol Publikasi:** Pengaturan status berita (Simpan sebagai Draf atau Terbitkan).
- **Manajemen Peta & Fasilitas:**
  - **Daftar Fasilitas:** Tabel data fasilitas yang sudah terdaftar.
  - **Input Titik Baru:** Form untuk memasukkan nama fasilitas, kategori, deskripsi singkat, serta titik koordinat pasti (Latitude dan Longitude).
- **Manajemen Panduan (Teks Statis):**
  - **Editor Teks Panduan:** Form sederhana untuk memperbarui teks pada halaman Tata Tertib atau Informasi Rute.

---

## Bagian 3: Skema Database (Supabase SQL)

Struktur tabel pendukung fitur dinamis di Supabase.

```sql
-- TABEL 1: BERITA & ARTIKEL
CREATE TABLE articles (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    content TEXT NOT NULL,
    image_url TEXT,
    category VARCHAR(50) DEFAULT 'Umum',
    status VARCHAR(20) DEFAULT 'draft',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- TABEL 2: FASILITAS & PETA INTERAKTIF
CREATE TABLE facilities (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    category VARCHAR(50) NOT NULL,
    description TEXT,
    latitude NUMERIC(10, 8) NOT NULL,
    longitude NUMERIC(11, 8) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- TABEL 3: KONTEN PANDUAN STATIS
CREATE TABLE guides (
    id SERIAL PRIMARY KEY,
    section_name VARCHAR(100) UNIQUE NOT NULL,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```
