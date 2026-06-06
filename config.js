// ============================================================
//  KONFIGURASI UNDANGAN — ubah bagian ini saja untuk tiap klien
// ============================================================
window.WEDDING_CONFIG = {
  // --- Mempelai ---
  bride: {
    name: "Dinda Pramesti",
    short: "Dinda",
    parents: "Putri dari Bapak Suryanto & Ibu Hartini",
    ig: "@dindapramesti",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&q=80"
  },
  groom: {
    name: "Raka Wijaya",
    short: "Raka",
    parents: "Putra dari Bapak Bambang & Ibu Sulastri",
    ig: "@rakawijaya",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=80"
  },

  // --- Tanggal utama (untuk countdown & hero). Format: YYYY-MM-DDTHH:mm:ss ---
  weddingDate: "2026-11-21T08:00:00",

  // --- Acara ---
  events: [
    {
      title: "Akad Nikah",
      date: "Sabtu, 21 November 2026",
      time: "08.00 – 10.00 WIB",
      place: "Masjid Agung Al-Hikmah",
      address: "Jl. Mawar No. 12, Jakarta Selatan",
      maps: "https://maps.google.com/?q=Masjid+Agung+Al-Hikmah+Jakarta"
    },
    {
      title: "Resepsi",
      date: "Sabtu, 21 November 2026",
      time: "11.00 – 14.00 WIB",
      place: "Gedung Graha Cempaka",
      address: "Jl. Melati No. 8, Jakarta Selatan",
      maps: "https://maps.google.com/?q=Graha+Cempaka+Jakarta"
    }
  ],

  // --- Love story / timeline ---
  story: [
    { year: "2019", title: "Pertama Bertemu", text: "Dipertemukan di sebuah acara kampus, obrolan singkat yang berkesan." },
    { year: "2021", title: "Mulai Dekat", text: "Saling mengenal lebih dalam dan memutuskan menjalani hubungan." },
    { year: "2025", title: "Lamaran", text: "Raka melamar Dinda di tempat pertama mereka bertemu." },
    { year: "2026", title: "Menikah", text: "Memulai babak baru sebagai sepasang suami istri." }
  ],

  // --- Galeri (URL foto) ---
  gallery: [
    "https://images.unsplash.com/photo-1519741497674-611481863552?w=700&q=80",
    "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=700&q=80",
    "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=700&q=80",
    "https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=700&q=80",
    "https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=700&q=80",
    "https://images.unsplash.com/photo-1460978812857-470ed1c77af0?w=700&q=80"
  ],

  // --- Amplop digital: daftar rekening bank ---
  banks: [
    { bank: "BCA", number: "1234567890", holder: "Dinda Pramesti" },
    { bank: "Mandiri", number: "9876543210", holder: "Raka Wijaya" }
  ],
  // Alamat kirim kado (opsional, kosongkan "" untuk sembunyikan)
  giftAddress: "Jl. Melati No. 8, Jakarta Selatan, 12345 (a.n. Dinda)",

  // --- Musik latar (URL file mp3). Kosongkan "" untuk tanpa musik ---
  music: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",

  // --- Quote pembuka (opsional) ---
  quote: "“Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri.” — QS. Ar-Rum: 21",

  // --- SUPABASE (Fase 2) ---
  // Isi dari: Supabase Dashboard > Project Settings > API
  // Jika dibiarkan kosong (""), buku tamu otomatis jalan mode lokal (Fase 1).
  supabase: {
    url: "",      // contoh: "https://abcdefgh.supabase.co"
    anonKey: ""   // anon/public key (panjang, diawali "eyJ...")
  }
};
