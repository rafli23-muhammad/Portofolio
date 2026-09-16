# Panduan Setup Login Admin & Upload Portofolio

Sistem autentikasi dan form upload portofolio ini menggunakan **Supabase** (layanan database dan cloud storage gratis). Ikuti 4 langkah mudah berikut untuk mengaktifkannya:

---

## Langkah 1: Buat Akun & Proyek di Supabase (Gratis)
1. Buka [https://supabase.com](https://supabase.com) dan klik **Sign Up** (bisa langsung login menggunakan akun GitHub Anda).
2. Klik tombol **"New Project"**.
3. Isi data proyek:
   - **Name**: Portofolio Rafli (atau nama bebas).
   - **Database Password**: Buat password yang kuat dan simpan.
   - **Region**: Pilih yang terdekat, misalnya **Singapore (Southeast Asia)**.
   - **Pricing Plan**: Free (Gratis).
4. Klik **"Create new project"** dan tunggu sekitar 1–2 menit sampai proyek siap.

---

## Langkah 2: Buat Tabel & Aturan Keamanan Database
1. Di panel menu kiri Supabase, klik **SQL Editor**.
2. Klik tombol **New query** (atau ikon `+`).
3. Buka file `schema.sql` yang ada di folder proyek ini, salin (copy) seluruh isinya, lalu tempel (paste) ke SQL Editor Supabase.
4. Klik tombol **Run** (ikon segitiga hijau).
5. Akan muncul pesan *"Success. No rows returned"*. Tabel `projects`, bucket gambar `portfolio-images`, dan aturan keamanan (Row Level Security) berhasil dibuat!

---

## Langkah 3: Buat Akun Login Pemilik (Admin)
1. Di panel menu kiri Supabase, klik **Authentication** -> **Users**.
2. Klik tombol **"Add user"** di kanan atas, lalu pilih **"Create user"**.
3. Masukkan:
   - **Email**: Email pribadi Anda (misalnya email Anda).
   - **Password**: Password rahasia yang ingin Anda pakai untuk login.
   - Pastikan opsi **"Auto Confirm User?"** dicentang/aktif agar Anda bisa langsung login tanpa perlu verifikasi email.
4. Klik **Create user**.

---

## Langkah 4: Hubungkan ke Website Anda
1. Di panel menu kiri Supabase, klik **Project Settings** (ikon gerigi di pojok bawah) -> lalu pilih **API**.
2. Anda akan melihat dua informasi penting:
   - **Project URL** (contoh: `https://abcdefghijkl.supabase.co`)
   - **Project API Keys** -> baris **`anon` / `public`** (contoh: `eyJhbGciOiJIUz...`)
3. Buka file `supabase-client.js` di folder proyek Anda dengan teks editor.
4. Ganti nilai `YOUR_SUPABASE_URL` dan `YOUR_SUPABASE_ANON_KEY` dengan nilai yang sudah Anda salin tadi:

```javascript
const SUPABASE_CONFIG = {
    url: "https://abcdefghijkl.supabase.co", // tempel Project URL di sini
    anonKey: "eyJhbGciOi..."                 // tempel anon public key di sini
};
```
5. Simpan file `supabase-client.js`.

---

## Cara Menggunakannya

1. Buka file **`admin.html`** di browser Anda (atau akses tautan **"Admin Portal"** di footer website utama `index.html`).
2. Masukkan email dan password admin yang telah Anda daftarkan di Langkah 3.
3. Setelah login, Anda akan masuk ke **Dashboard Admin**:
   - **Form Tambah Portofolio**: Isi judul, kategori, deskripsi, poin keunggulan, link (Figma/GitHub/Live Demo), dan pilih foto mockup karya Anda.
   - Klik tombol **"Unggah & Terbitkan Portofolio"**. Foto akan otomatis diunggah ke cloud storage dan data disimpan ke database.
   - **Daftar Portofolio**: Di bagian bawah form, Anda bisa melihat karya yang sudah terbit dan menghapusnya jika sudah tidak dibutuhkan.
4. Buka **`index.html`** — proyek baru Anda akan langsung tampil di paling atas dengan slider foto, animasi, dan fitur lightbox zoom mockup yang berfungsi otomatis!
