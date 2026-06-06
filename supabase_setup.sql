-- ============================================================
--  SETUP DATABASE SUPABASE — Buku Tamu / RSVP
--  Cara pakai: buka Supabase Dashboard > SQL Editor > New query
--  Tempel seluruh isi file ini > klik RUN.
-- ============================================================

-- 1. Tabel untuk menyimpan ucapan & konfirmasi kehadiran
create table if not exists public.wishes (
  id          bigint generated always as identity primary key,
  name        text not null,
  message     text not null,
  attend      text not null default 'hadir',   -- 'hadir' | 'ragu' | 'tidak'
  created_at  timestamptz not null default now()
);

-- 2. Aktifkan Row Level Security (RLS)
alter table public.wishes enable row level security;

-- 3. Izinkan SIAPA SAJA membaca ucapan (undangan bersifat publik)
create policy "Public read wishes"
  on public.wishes for select
  to anon
  using (true);

-- 4. Izinkan SIAPA SAJA menulis ucapan (tamu mengirim tanpa login)
create policy "Public insert wishes"
  on public.wishes for insert
  to anon
  with check (
    char_length(name) between 1 and 80
    and char_length(message) between 1 and 1000
    and attend in ('hadir','ragu','tidak')
  );

-- Catatan: tamu TIDAK bisa mengubah/menghapus ucapan (tidak ada policy update/delete).
-- Kamu sebagai pemilik tetap bisa kelola lewat dashboard.

-- 5. Aktifkan Realtime untuk tabel ini
--    (agar ucapan baru muncul otomatis tanpa refresh)
alter publication supabase_realtime add table public.wishes;
