# 💌 Undangan Pernikahan Digital

Template undangan pernikahan digital yang elegan, ringan, dan dapat dipakai ulang
untuk banyak klien. Tema **soft brown**, dioptimalkan untuk ponsel, dengan
personalisasi nama tamu, buku tamu real-time, RSVP, dan amplop digital.

> Cukup edit satu file konfigurasi untuk tiap klien baru — tanpa menyentuh kode tampilan.

---

## ✨ Fitur

- **Personalisasi nama tamu** — tiap tamu punya link unik (`?to=Nama`), namanya tersapa di cover
- **Cover / amplop** dengan animasi buka & musik latar
- **Hitung mundur** live ke hari-H
- **Profil mempelai**, kisah cinta (timeline), detail acara + tombol **Google Maps**
- **Galeri foto**
- **Amplop digital** — rekening bank dengan tombol salin nomor & alamat kado
- **Buku tamu + RSVP real-time** — tersimpan di Supabase, muncul tanpa refresh
- **Bagikan via WhatsApp**
- **Generator link massal** — buat ratusan link personal dari daftar nama (tool operator)
- **Dashboard admin** — rekap kehadiran & ucapan, pencarian, export CSV (tool operator)

---

## 🧱 Tech Stack

| Lapisan | Teknologi |
|---|---|
| Frontend | HTML, CSS, JavaScript (vanilla, tanpa build) |
| Database | Supabase (PostgreSQL + Realtime) |
| Hosting | Vercel / Netlify / GitHub Pages |

Database dipanggil langsung dari browser (anon key + Row Level Security),
sehingga tidak butuh server sendiri dan cukup hosting statis.

---

## 📁 Struktur Proyek

```
.
├── index.html          # Halaman undangan (tampilan)
├── config.js           # ⚙️  Konfigurasi per klien — edit di sini
├── app.js              # Logika undangan
├── generator.html      # 🔧 Tool operator: generator link massal
├── admin.html          # 🔧 Tool operator: dashboard rekap RSVP
├── supabase_setup.sql  # Skrip setup database
├── PRD.md              # Dokumen produk
└── README.md           # Dokumen ini
```

> 🔒 `generator.html` dan `admin.html` adalah **tool internal operator** — jangan disebar ke tamu.

---

## 🚀 Quick Start

### 1. Kustomisasi konten
Edit `config.js`: nama mempelai, tanggal, lokasi + link Maps, rekening bank,
foto, dan musik. Hanya file ini yang perlu diubah untuk tiap klien.

### 2. Siapkan database (untuk buku tamu)
1. Buat project di [supabase.com](https://supabase.com) (gratis).
2. Buka **SQL Editor** → tempel isi `supabase_setup.sql` → **Run**.
3. **Project Settings → API** → salin **Project URL** & **anon key**.
4. Tempel keduanya ke bagian `supabase` di `config.js`:
   ```js
   supabase: {
     url: "https://xxxx.supabase.co",
     anonKey: "eyJ..."
   }
   ```

> Jika `supabase` dikosongkan, undangan tetap berjalan dalam **mode lokal**
> (ucapan tidak tersimpan permanen). Database bersifat opsional.

### 3. Deploy
- **Vercel / Netlify:** drag-and-drop folder, atau import dari GitHub.
- **GitHub Pages:** `Settings → Pages → Source: main / root`.

---

## 👤 Personalisasi Nama Tamu

Tambahkan parameter `?to=` di akhir URL:

```
https://undanganku.vercel.app/?to=Budi+Santoso
```

Nama otomatis tampil di cover. Untuk membuat banyak link sekaligus,
gunakan **generator**.

---

## 🔧 Tool Operator

### Generator Link (`generator.html`)
1. Isi URL undangan yang sudah dipublish.
2. Tempel daftar nama (satu per baris — bisa dari spreadsheet).
3. Klik **Buat Link**.
4. Salin per link, kirim WhatsApp per tamu, salin semua, atau export CSV.

Template pesan WA mendukung `{nama}` dan `{link}`. Nama duplikat dibuang otomatis.

### Dashboard Admin (`admin.html`)
1. Buka file, masukkan **Project URL** & **anon key** (otomatis terisi bila sefolder dengan `config.js`).
2. Lihat statistik kehadiran, tabel ucapan, cari, dan export CSV.

Kredensial diingat di browser (localStorage) untuk kunjungan berikutnya.

---

## 🗄️ Model Data — tabel `wishes`

| Kolom | Tipe | Keterangan |
|---|---|---|
| `id` | bigint | Primary key |
| `name` | text | Nama tamu (1–80) |
| `message` | text | Ucapan (1–1000) |
| `attend` | text | `hadir` / `ragu` / `tidak` |
| `created_at` | timestamptz | Otomatis |

**Keamanan:** RLS mengizinkan baca & tambah saja untuk publik (anon);
tidak ada ubah/hapus. Input divalidasi panjang & nilainya.

---

## ❓ FAQ

**Apakah anon key aman dipasang di frontend?**
Ya. Itu memang kunci publik. RLS membatasi tamu hanya bisa membaca & menambah
ucapan dengan validasi, tidak bisa mengubah/menghapus data.

**Buku tamu wajib pakai Supabase?**
Tidak. Tanpa konfigurasi Supabase, undangan jalan dalam mode lokal. Untuk
ucapan yang tersimpan & real-time, gunakan Supabase.

**Bagaimana memakai untuk klien baru?**
Duplikat folder, edit `config.js`, (opsional) buat database baru, lalu deploy.

**Gambar template milik siapa?**
Foto contoh dari Unsplash untuk demo. Ganti dengan foto asli klien saat produksi.

---

## 📄 Lisensi & Kredit

Template internal studio. Foto demo: [Unsplash](https://unsplash.com).
Font: Cormorant Garamond, Jost, Tangerine ([Google Fonts](https://fonts.google.com)).

Dibuat dengan ♥ untuk hari bahagia.
