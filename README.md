# Saifulloh Rahman · Portfolio

Website portofolio dengan Next.js App Router, TypeScript, Tailwind CSS, CSS Modules, dan Framer Motion. GitHub Pages menyajikan hasil ekspor statis dari folder `out/`.

## Pengembangan

Gunakan Node.js 20.9 atau lebih baru dan npm.

```sh
npm ci
npm run dev
```

Buka http://localhost:3000. Jalankan pemeriksaan berikut sebelum mengirim perubahan.

```sh
npm run lint
npm run typecheck
npm run build
```

Jika lingkungan membatasi Turbopack, gunakan `npm run build -- --webpack`. Setelah build berhasil, `npm start` menyajikan folder `out/` di http://127.0.0.1:3000 menggunakan Python 3.

## Struktur dan konten

- `app/page.tsx` menyusun beranda. Komponen berada di `app/components/`, dikelompokkan dalam `layout`, `sections`, `animations`, dan `ui`.
- Setiap komponen menyimpan CSS Module di samping file TSX. Gunakan `app/globals.css` untuk tema dan aturan global.
- `app/data/profile.ts` menyimpan tujuan tautan kontak.
- `app/data/projects.ts` menyediakan isi kartu dan halaman detail. Tambahkan proyek dengan slug unik dan gambar di `public/images/projects/<slug>/`. Gunakan `card.webp` dengan rasio 396 × 306 untuk pratinjau kartu dan isi `cardAlt` untuk deskripsinya. Gambar di `gallery` digunakan pada halaman detail.
- `app/projects/[slug]/page.tsx` menghasilkan halaman detail untuk setiap proyek saat build.
- Simpan ikon di `public/icons/` dan foto profil di `public/images/profile/`. Optimalkan gambar sebelum memasukkannya ke `public/` karena ekspor statis menyajikan file asli.
- Gunakan `uploads/` untuk referensi desain lokal. Aplikasi tidak memerlukan folder ini saat build.

## Deployment

Workflow `.github/workflows/deploy.yml` berjalan saat push ke `main` atau dipicu manual. Workflow mengunggah isi `out/` ke GitHub Pages. Jalur aset mengasumsikan situs berada di root domain.
