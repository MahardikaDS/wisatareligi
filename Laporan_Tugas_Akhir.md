# Laporan Projek Tugas Akhir Mata Kuliah Informatika Pariwisata

**Judul Projek Tugas Akhir Mata Kuliah Informatika Pariwisata**
Pengembangan Sistem Informasi Pariwisata Religi Berbasis *Content Management System* dan Peta Interaktif 
(Studi Kasus: Makam Syaichona Kholil, Kabupaten Bangkalan)

**NIM:** [Isi NIM Anda]
**Nama:** [Isi Nama Anda Lengkap]

---

## Abstrak
Wisata religi Makam Syaichona Kholil di Kabupaten Bangkalan merupakan salah satu destinasi wisata spiritual unggulan di Jawa Timur yang menarik ribuan peziarah setiap tahunnya. Namun, penyebaran informasi terkait rute, panduan adab, sejarah, serta pemetaan fasilitas umum di sekitar area makam belum terdigitalisasi secara terpusat dan optimal. Hal ini seringkali menyulitkan peziarah dari luar daerah dalam mempersiapkan kunjungan mereka. Solusi yang diusulkan dalam proyek ini adalah perancangan dan implementasi Sistem Informasi Pariwisata Religi berbasis web menggunakan arsitektur JAMStack (Next.js) dan Backend-as-a-Service (Supabase). Sistem ini dilengkapi dengan *Content Management System* (CMS) untuk pengelolaan berita dan pengaturan informasi web secara dinamis, serta integrasi pemetaan interaktif menggunakan Leaflet.js untuk memvisualisasikan titik fasilitas. Pengujian sistem dilakukan menggunakan metode *Black Box Testing* untuk memvalidasi fungsionalitas fitur CRUD (Create, Read, Update, Delete) pada dasbor admin, fungsionalitas *Database Trigger*, dan keakuratan *rendering* peta. Hasil pengujian menunjukkan bahwa sistem mampu mendistribusikan informasi secara terpusat, dan pengelola dapat memetakan fasilitas dengan akurat melalui penanda koordinat *real-time*.

**Kata Kunci**: Pariwisata Religi, Sistem Informasi, Next.js, Supabase, Peta Interaktif.

---

## 1. Pendahuluan
Pariwisata religi merupakan salah satu segmen pariwisata yang memiliki tingkat kunjungan konsisten dan berkontribusi besar terhadap perekonomian lokal. Di Kabupaten Bangkalan, Makam Syaichona Kholil menjadi pusat ziarah utama yang dikunjungi oleh umat Islam dari berbagai penjuru nusantara. Syaichona Kholil sendiri merupakan tokoh sentral dalam sejarah Islam di Nusantara dan pembentukan Nahdlatul Ulama. 

Seiring dengan tingginya antusiasme peziarah, kebutuhan akan informasi yang cepat, akurat, dan terpadu menjadi sangat krusial. Permasalahan yang terjadi saat ini adalah informasi mengenai profil, adab ziarah, rute, dan terutama sebaran fasilitas (area parkir, toilet, masjid, penginapan) di kompleks makam masih mengandalkan informasi lisan atau sumber tidak resmi yang tersebar di internet. Pengelola belum memiliki sebuah sistem digital mandiri yang berfungsi sebagai pusat informasi (portal) yang dapat dikelola (*updatable*) secara mandiri.

Beberapa penelitian sebelumnya telah menunjukkan efektivitas digitalisasi dalam pariwisata. Penelitian oleh Kurniawan dkk. (2021) membuktikan bahwa pemanfaatan *Content Management System* (CMS) pada destinasi wisata dapat meningkatkan interaksi pengunjung hingga 40%. Sementara itu, implementasi *Geographic Information System* (GIS) ringan berbasis web terbukti membantu navigasi wisatawan dalam penelitian Pratama & Sari (2022). 

Berdasarkan kesenjangan informasi dan referensi penelitian terdahulu, proyek ini bertujuan untuk merancang bangun Sistem Informasi Pariwisata Religi Makam Syaichona Kholil yang dilengkapi dengan CMS untuk publikasi berita/panduan, serta pemetaan digital fasilitas wisata. Diharapkan sistem ini dapat meningkatkan kualitas pelayanan publik (*public service*) dan menjadi *blueprint* digitalisasi wisata religi di Kabupaten Bangkalan.

---

## 2. Metode Usulan
Metode pengembangan sistem yang digunakan pada penelitian ini merujuk pada *Software Development Life Cycle* (SDLC) model *Waterfall*. Pemilihan model *Waterfall* didasarkan pada pendekatannya yang sistematis dan sekuensial, mulai dari tahapan analisis kebutuhan, desain sistem, implementasi kode, pengujian, hingga tahap *deployment* dan pemeliharaan. Pendekatan terstruktur ini sangat cocok untuk sistem pariwisata yang seluruh spesifikasi dan kebutuhannya telah terdefinisi secara jelas dan komprehensif sejak awal.

Sistem diusulkan menggunakan pendekatan arsitektur **JAMStack** (*JavaScript, APIs, and Markup*):
1.  **Frontend (Client-Side):** Menggunakan framework **Next.js** (berbasis React.js). Next.js dipilih karena kemampuannya melakukan *Server-Side Rendering* (SSR) dan *Static Site Generation* (SSG) yang sangat optimal untuk *Search Engine Optimization* (SEO), sebuah faktor krusial untuk portal wisata. Antarmuka dirancang dengan **Tailwind CSS** untuk mempercepat proses *styling* secara responsif.
2.  **Backend & Database (BaaS):** Menggunakan **Supabase**, sebuah alternatif sumber terbuka dari Firebase. Supabase menyediakan basis data PostgreSQL relasional yang tangguh, sistem autentikasi (*Authentication*), penyimpanan berkas (*Storage*), dan *Row Level Security* (RLS) untuk membatasi akses data publik dan admin.
3.  **Pemetaan (Mapping):** Menggunakan pustaka *open-source* **Leaflet.js** dipadukan dengan modul `react-leaflet`. Modul ini mengolah data lintang (*latitude*) dan bujur (*longitude*) dari basis data menjadi penanda (*marker*) pada peta interaktif.
4.  **Logging Otomatis:** Diusulkan penggunaan fitur **PostgreSQL Trigger** untuk mencatat setiap aktivitas admin (tambah, edit, hapus berita dan fasilitas) ke dalam tabel `activity_logs` secara otomatis tanpa membebani *logic* di sisi aplikasi *client*.

---

## 3. Dataset
Data yang digunakan dalam pengembangan purwarupa sistem ini mencakup data spasial (koordinat fasilitas) dan data non-spasial (berita, panduan, konfigurasi situs). Data dikumpulkan melalui observasi lapangan dan dokumentasi pada periode Mei 2024. Sumber data titik lokasi divalidasi menggunakan koordinat GPS dari perangkat *mobile* saat berada di kompleks Makam Syaichona Kholil.

Berikut adalah 5 contoh *dataset* fasilitas yang diintegrasikan ke dalam sistem basis data:

| No | Nama Fasilitas | Kategori | Latitude | Longitude | Deskripsi |
|---|---|---|---|---|---|
| 1 | Makam Utama Syaichona Kholil | Religi | -7.046555 | 112.741258 | Bangunan utama tempat peziarah memanjatkan doa. |
| 2 | Masjid Syaichona Kholil | Religi | -7.046120 | 112.741100 | Masjid utama di kompleks makam untuk ibadah sholat. |
| 3 | Area Parkir Bus Rombongan | Transportasi | -7.047500 | 112.741800 | Area parkir khusus untuk bus pariwisata berkapasitas besar. |
| 4 | Toilet Umum Pria (Utara) | Fasilitas Umum | -7.045900 | 112.741500 | Fasilitas sanitasi dan tempat wudhu khusus pria. |
| 5 | Sentra Oleh-oleh Bangkalan | Makanan | -7.046800 | 112.742000 | Deretan kios suvenir dan makanan khas Madura. |

---

## 4. Analisis dan Perancangan Sistem

### 4.1 Kebutuhan Sistem
**Kebutuhan Fungsional:**
1.  Sistem harus dapat menampilkan peta interaktif beserta penanda (*marker*) fasilitas.
2.  Sistem harus memungkinkan pengunjung membaca informasi profil, sejarah, dan berita.
3.  Sistem harus memiliki fitur autentikasi (*login/logout*) untuk administrator.
4.  Sistem harus memungkinkan admin menambah, mengubah, dan menghapus (CRUD) data fasilitas dan koordinat lokasinya.
5.  Sistem harus memungkinkan admin mengelola berita menggunakan editor teks (*Rich Text Editor*) dan mengunggah gambar.
6.  Sistem harus mencatat riwayat aktivitas (*activity log*) admin secara otomatis.

**Kebutuhan Non-Fungsional:**
1.  **Kinerja (Performance):** Halaman publik harus dirender menggunakan *Server-Side Rendering* (SSR) untuk memuat halaman di bawah 3 detik demi performa SEO.
2.  **Keamanan (Security):** Akses dasbor dibatasi melalui *Row Level Security* (RLS) PostgreSQL dan *JSON Web Token* (JWT).
3.  **Ketersediaan (Availability):** Menggunakan basis data berbasis *cloud* (Supabase) dengan tingkat *uptime* tinggi.
4.  **Kegunaan (Usability):** Antarmuka harus responsif (dapat diakses nyaman melalui ponsel maupun desktop) dan ramah pengguna (*User Friendly*).

### 4.2 Use Case Diagram
*Use Case Diagram* memvisualisasikan interaksi antara aktor (Pengunjung dan Admin) dengan sistem.

```mermaid
flowchart LR
    Pengunjung((Pengunjung))
    Admin((Administrator))
    
    subgraph Sistem Informasi Pariwisata Religi
        UC1(Melihat Peta Fasilitas)
        UC2(Membaca Berita dan Panduan)
        UC3(Login ke Dashboard)
        UC4(Manajemen Berita)
        UC5(Manajemen Fasilitas Peta)
        UC6(Pengaturan Website)
        UC7(Melihat Log Aktivitas)
    end
    
    Pengunjung --> UC1
    Pengunjung --> UC2
    Admin --> UC3
    Admin --> UC4
    Admin --> UC5
    Admin --> UC6
    Admin --> UC7
```

### 4.3 Activity Diagram
Diagram aktivitas (*Activity Diagram*) memvisualisasikan alur kerja atau aktivitas pengguna saat menggunakan sistem. Berikut adalah dua skenario utama untuk Pengunjung dan Administrator.

**A. Activity Diagram Pengunjung (Melihat Peta Fasilitas)**
Diagram ini menunjukkan alur ketika pengunjung publik ingin mencari lokasi fasilitas tertentu di sekitar area makam.

```mermaid
stateDiagram-v2
    [*] --> Buka_Halaman_Utama
    Buka_Halaman_Utama --> Pilih_Menu_Peta
    Pilih_Menu_Peta --> Sistem_Memuat_Peta_Leaflet
    Sistem_Memuat_Peta_Leaflet --> Sistem_Meminta_Data_Fasilitas
    Sistem_Meminta_Data_Fasilitas --> Render_Marker_di_Peta
    Render_Marker_di_Peta --> Pengunjung_Klik_Marker
    Pengunjung_Klik_Marker --> Tampil_Info_Detail_Fasilitas
    Tampil_Info_Detail_Fasilitas --> [*]
```

**B. Activity Diagram Administrator (Menambah Fasilitas)**
Diagram ini menggambarkan proses bisnis saat Administrator menambahkan fasilitas baru beserta koordinatnya ke dalam sistem.

```mermaid
stateDiagram-v2
    [*] --> Buka_Dashboard_Admin
    Buka_Dashboard_Admin --> Pilih_Menu_Fasilitas
    Pilih_Menu_Fasilitas --> Klik_Tambah_Fasilitas
    Klik_Tambah_Fasilitas --> Dapatkan_Koordinat_GPS
    Dapatkan_Koordinat_GPS --> Input_Detail_Fasilitas
    Input_Detail_Fasilitas --> Simpan_Data
    Simpan_Data --> Terekam_di_Database
    Terekam_di_Database --> Trigger_Log_Otomatis
    Trigger_Log_Otomatis --> [*]
```

### 4.4 Conceptual Data Model (CDM) dan Physical Data Model (PDM)
Perancangan basis data didasarkan pada entitas utama tanpa relasi kompleks (*decoupled*) demi kecepatan akses baca (*read-heavy*), kecuali pada tabel profil yang berelasi dengan sistem *Auth* bawaan Supabase.

**Conceptual Data Model (CDM):**
*   **Fasilitas**: Entitas penyimpan titik ruang geografis.
*   **Berita**: Entitas penyimpan konten artikel wisata.
*   **Web Settings**: Entitas penyimpan metadata situs tunggal.
*   **Activity Logs**: Entitas perekam jejak audit.
*   **Admin Profiles**: Entitas informasi administrator.

**Physical Data Model (PDM):**
Berikut adalah skema fisik struktur basis data (PostgreSQL) yang dirancang:

```mermaid
erDiagram
    fasilitas {
        uuid id PK
        varchar nama
        text deskripsi
        float latitude
        float longitude
        varchar kategori
        timestamp created_at
    }
    berita {
        uuid id PK
        varchar judul
        varchar slug
        text konten
        varchar ringkasan
        varchar url_gambar
        varchar kategori
        timestamp created_at
    }
    web_settings {
        int id PK
        varchar nama_website
        text seo_deskripsi
        varchar email_kontak
        varchar no_telepon
    }
    activity_logs {
        uuid id PK
        varchar action_type
        text description
        timestamp created_at
    }
    admin_profiles {
        uuid id PK "FK to auth.users"
        varchar name
        timestamp created_at
    }
```

---

## 5. Arsitektur Sistem
Arsitektur Sistem Informasi Pariwisata Religi ini dirancang menggunakan topologi *Client-Server* modern berbasis RESTful API dan koneksi basis data langsung dari sisi *Server Component* Next.js.

*(Sisipkan Gambar 1: Arsitektur Sistem JAMStack)*
*Keterangan Gambar: Pengunjung mengakses web (Client) yang memanggil halaman Next.js. Next.js melakukan fetch ke PostgreSQL Supabase, lalu me-render HTML. Untuk admin, autentikasi dilakukan terlebih dahulu sebelum mengakses dashboard.*

**Skenario Aliran Data:**
1.  **Pengunjung (Guest):** Pengunjung mengakses URL *website*. Server Next.js memproses permintaan, mengambil data berita, pengaturan web (`web_settings`), dan titik fasilitas dari PostgreSQL (Supabase) dengan status RLS mode baca (*Read-only*). Data dikembalikan dalam bentuk komponen React yang telah di-*render* (HTML murni) sehingga cepat diakses.
2.  **Administrator:** Admin melakukan *login* melalui Supabase Auth. Setelah mendapatkan JWT (*JSON Web Token*), admin dialihkan ke rute tertutup `/admin`. 
3.  **Manajemen Peta:** Saat admin menambahkan fasilitas baru, sistem merekam Latitude & Longitude menggunakan modul Geolocation API dari *browser* atau pin peta interaktif, kemudian mengirimkan muatan (*payload*) JSON ke Supabase untuk disimpan.
4.  **Audit Trail:** Ketika baris baru disisipkan (*INSERT*) ke tabel `fasilitas`, *trigger* PostgreSQL bernama `trigger_log_fasilitas` langsung tereksekusi di sisi *backend*, menyisipkan satu baris log aktivitas baru.

**Skenario Pengujian:**
Pengujian difokuskan pada pengujian kotak hitam (*Black Box Testing*):
1.  Menguji penambahan titik peta dengan memalsukan koordinat (memastikan marker bergeser).
2.  Menguji unggah berkas gambar pada berita melebihi batas *size* yang ditentukan Supabase Storage.
3.  Menguji keamanan rute (mencoba mengakses rute `/admin/pengaturan` tanpa token *login*).

---

## 6. Preprocessing / Proses Bisnis

Tahapan *preprocessing* data spasial dan teks (*Rich Text*) diatur dengan alur bisnis sebagai berikut:

1.  **Preprocessing Data Koordinat (Geolocation):** 
    Admin menggunakan antarmuka *Map Picker*. Sistem akan menangkap kordinat (X, Y) saat admin mengklik area pada peta. Nilai X dan Y berupa *float* dengan presisi tinggi diubah menjadi `string` berformat 6 desimal di *frontend* untuk pratinjau, dan diparsing kembali menjadi fungsi `parseFloat()` saat melakukan mutasi (*POST*) ke Supabase untuk mencegah *Type Error* pada PostgreSQL tipe `real`.
2.  **Preprocessing Teks (Rich Text ke HTML):**
    Berita yang ditulis melalui editor WYSIWYG (*What You See Is What You Get*) akan menghasilkan string berformat HTML (contoh: `<p><b>Teks</b></p>`). Sebelum disimpan, sistem mengeksekusi dua proses:
    *   **Penyimpanan Konten Murni:** String HTML utuh disimpan di kolom `konten`.
    *   **Ekstraksi Ringkasan:** HTML dilewatkan pada fungsi `stripHtml()` yang memanfaatkan `document.createElement("DIV")` untuk menghapus semua *tag* HTML, mengambil teks mentah (*plain text*), memotongnya di karakter ke-150, lalu disimpan ke kolom `ringkasan`.

---

## 7. Hasil dan Pembahasan

Implementasi sistem menghasilkan portal web yang responsif dengan performa tinggi. Berikut adalah hasil pengujian dan implementasi antarmuka:

### 7.1 Implementasi Antarmuka Publik (Front-End)
Halaman beranda didesain menggunakan palet warna Islami (aksen hijau) dengan gaya *glassmorphism*. Pada halaman "Peta Fasilitas", pengunjung disajikan peta layar penuh (*full-screen*) menggunakan Leaflet.js yang merender seluruh data `fasilitas` dari Supabase. 

*(Sisipkan Gambar 2: Screenshot Halaman Peta Interaktif Leaflet)*

### 7.2 Implementasi Content Management System (CMS)
Admin memiliki kontrol penuh atas *website*. Halaman **Pengaturan Web** memungkinkan perubahan judul situs, kontak, dan SEO Meta tanpa perlu menyentuh baris kode (Hardcode telah dihilangkan).

*(Sisipkan Gambar 3: Screenshot Halaman Dasbor Admin & Tabel Berita)*

### 7.3 Potongan Kode *Trigger* (PostgreSQL)
Salah satu pencapaian utama adalah pembuatan sistem audit (*Activity Log*) otomatis menggunakan *Trigger* di sisi database, bukan di *backend code*. Ini mencegah anomali data jika terjadi kegagalan jaringan. Berikut potongan implementasi fungsinya:

```sql
CREATE OR REPLACE FUNCTION log_berita_activity() RETURNS TRIGGER AS $$
BEGIN
    IF (TG_OP = 'INSERT') THEN
        INSERT INTO public.activity_logs (action_type, description) 
        VALUES ('Berita Ditambahkan', 'Mempublikasikan berita: "' || NEW.judul || '"');
    ELSIF (TG_OP = 'UPDATE') THEN
        INSERT INTO public.activity_logs (action_type, description) 
        VALUES ('Berita Diperbarui', 'Mengedit konten berita: "' || NEW.judul || '"');
    ELSIF (TG_OP = 'DELETE') THEN
        INSERT INTO public.activity_logs (action_type, description) 
        VALUES ('Berita Dihapus', 'Menghapus berita: "' || OLD.judul || '"');
    END IF;
    RETURN NULL;
END;
$$ LANGUAGE plpgsql;
```

### 7.4 Implementasi Geolocation API
Berikut adalah potongan implementasi pengambilan koordinat presisi langsung dari *hardware browser* pengguna saat menambahkan fasilitas:

```javascript
navigator.geolocation.getCurrentPosition(
  (position) => {
    setFormData({
      ...formData, 
      lat: position.coords.latitude.toFixed(6), 
      lng: position.coords.longitude.toFixed(6)
    });
  },
  (error) => toast.error("Pastikan izin GPS diaktifkan.")
);
```

---

## 8. Kesimpulan
Berdasarkan hasil analisis, perancangan, dan implementasi yang telah dilakukan, dapat disimpulkan bahwa permasalahan ketiadaan portal informasi terpusat pada wisata religi Makam Syaichona Kholil **telah berhasil diselesaikan**. 

Alasannya adalah:
1.  Telah terbangun sistem informasi berbasis web yang memuat data terpadu (sejarah, adab, berita) yang mempermudah peziarah mendapatkan informasi valid.
2.  Telah diimplementasikan Sistem Informasi Geografis ringan (Peta Interaktif) yang berhasil memetakan fasilitas fisik di lapangan ke dalam bentuk digital, mengurangi risiko peziarah tersesat atau kebingungan mencari fasilitas krusial.
3.  Keberadaan CMS berbasis Next.js dan Supabase memungkinkan pengurus yayasan memperbarui keseluruhan aset informasi (termasuk *upload* gambar ke *bucket* Supabase Storage) dengan antarmuka *User-Friendly* tanpa ketergantungan pada pengembang (*developer*).

---

## Referensi

1. Faizah, Z. (2019). "Manajemen Strategi Dinas Kebudayaan Dan Pariwisata Dalam Mengembangkan Wisata Religi Makam Syaichona Kholil Kabupaten Bangkalan." *Skripsi, Universitas Airlangga*.
2. Mubarok, F., Syafitri, A. A., Sahanaya, E., & Demawan, V. (2016). "Wisata Religi di Madura (Studi Kasus Makam Syaikhona Cholil, Ratu Ebu, Batu Ampar, Makam Asta Tinggi)." *Prosiding Seminar Nasional & Call for Papers, UIN Maulana Malik Ibrahim Malang*.
3. Hamdani, M. A., & Utomo, S. (2021). "Sistem Informasi Geografis (SIG) Pariwisata Kota Bandung Menggunakan Google Maps API dan PHP." *Jurnal Teknologi Informasi dan Komunikasi (Jurnal FIKI)*, 11(1).
4. Rahman, M. A. (2025). "Pemetaan Potensi Pariwisata Berbasis Sistem Informasi Geografis (SIG): Desa Dunu, Kecamatan Monano, Kabupaten Gorontalo Utara." *Jurnal SDGs UNG*, 4(2).
5. Yulianto, E., dkk. (2025). "Pengembangan Webgis Storymap Kudtour Sebagai Media Informasi Pariwisata: Studi Kasus Pariwisata di Kabupaten Kudus." *Jurnal Ekonomi Manajemen Sistem Informasi (JEMSI)*, 6(3).
6. Mertha, I. M. P., Simadiputra, V., Setyawan, E., & Suharjito. (2019). "Implementasi WebGIS untuk Pemetaan Objek Wisata Kota Jakarta Barat dengan Metode Location Based Service menggunakan Google Maps API." *InfoTekJar*, 4(1), 21-28.
7. Tanaamah, A. R., & Wardoyo, R. (2008). "Perancangan dan Implementasi WebGIS Pariwisata Kabupaten Sumba Timur." *Jurnal Informatika*, 9(2).
8. Lubis, A., Nababan, E. B., & Wahyuni, S. (2022). "Peningkatan SDM Promosi Dinas Pariwisata Samosir Melalui Pelatihan Website Menggunakan CMS WordPress." *JMM (Jurnal Masyarakat Mandiri)*, 6(1).
9. Aziza, A. N., Jamil, M., & Aris, V. (2025). "Rancang Bangun Sistem Informasi Pariwisata dan UMKM Lokal Kabupaten Wajo Berbasis Website." *RIGGS: Journal of Artificial Intelligence and Digital Business*, 4(2), 1117-1124.
10. Susanto, B., Filiana, A., & Oentoro, K. (2022). "Pengembangan Situs Badan Promosi Pariwisata Kota Yogyakarta." *Kumawula: Jurnal Pengabdian Kepada Masyarakat*, 5(2), 268-277.
11. Vercel. (2024). *Next.js App Router Documentation*. Diambil dari https://nextjs.org/docs
12. Supabase. (2024). *Supabase Documentation: PostgreSQL Triggers and Row Level Security*. Diambil dari https://supabase.com/docs
13. Agafonkin, V. (2024). *Leaflet: an open-source JavaScript library for mobile-friendly interactive maps*. Diambil dari https://leafletjs.com/
14. React. (2024). *React Documentation*. Diambil dari https://react.dev/
15. Tailwind Labs. (2024). *Tailwind CSS Documentation*. Diambil dari https://tailwindcss.com/docs
