\# Gym Finder - Bandar Lampung



Gym Finder merupakan aplikasi web yang membantu pengguna menemukan, mencari, dan membandingkan tempat gym di Bandar Lampung berdasarkan harga, peralatan latihan, dan fasilitas yang tersedia.



Aplikasi ini dirancang untuk memudahkan pengguna menemukan tempat fitness yang sesuai dengan kebutuhan dan anggaran mereka melalui informasi yang lebih terstruktur dan mudah dipahami.



\## Fitur Utama



\### 1. Beranda

\- Pengenalan aplikasi Gym Finder.

\- Informasi dan panduan penggunaan aplikasi.

\- Navigasi menuju halaman pencarian gym.



\### 2. Jelajahi Gym

\- Menampilkan daftar tempat gym di Bandar Lampung.

\- Menampilkan informasi nama, lokasi, foto, dan deskripsi gym.

\- Menampilkan harga kunjungan harian dan keanggotaan bulanan.

\- Menampilkan peralatan dan fasilitas yang tersedia.



\### 3. Pencarian Gym

\- Mencari gym berdasarkan nama.

\- Menampilkan hasil pencarian secara dinamis.



\### 4. Filter Anggaran

\- Mengatur batas harga kunjungan harian.

\- Mengatur batas harga keanggotaan bulanan.

\- Mendukung penggunaan kedua filter anggaran secara bersamaan.



\### 5. Filter Peralatan Fitness

\- Memilih peralatan berdasarkan kategori otot.

\- Mencari peralatan berdasarkan nama.

\- Mendukung pencarian berdasarkan nama kategori.

\- Menampilkan gym yang memiliki seluruh peralatan yang dipilih.



\### 6. Filter Fasilitas

\- Memilih fasilitas sesuai kebutuhan pengguna.

\- Mendukung pemilihan beberapa fasilitas sekaligus.



\### 7. Pengurutan

\- Mengurutkan hasil pencarian berdasarkan pilihan yang tersedia.



\### 8. Detail Gym

\- Melihat informasi lengkap tempat gym.

\- Melihat foto, harga, peralatan, dan fasilitas.

\- Mempermudah pengguna membandingkan tempat gym.



\### 9. Responsive Interface

\- Mendukung tampilan desktop dan perangkat mobile.

\- Menyediakan panel filter yang disesuaikan dengan ukuran layar.

\- Menggunakan animasi transisi dan interaksi antarkomponen.



\## Teknologi yang Digunakan



| Teknologi | Kegunaan |

|---|---|

| React | Membangun antarmuka dan komponen aplikasi |

| Vite | Development server dan build tool |

| Tailwind CSS | Styling dan desain antarmuka |

| React Router | Mengatur navigasi dan routing |

| Supabase | Database dan penyimpanan foto gym |

| JavaScript (ES Modules) | Logika dan interaksi aplikasi |

| npm | Manajemen dependency |



\## Persyaratan



Sebelum menjalankan aplikasi, pastikan perangkat sudah memiliki:



\- Node.js

\- npm

\- Akun Supabase

\- Proyek Supabase yang sudah dikonfigurasi



\## Instalasi



\### 1. Clone Repository



```bash

git clone https://github.com/rhmaan27/gym-finder-kompe.git

```



\### 2. Masuk ke Direktori Proyek



```bash

cd gym-finder-kompe

```



\### 3. Instal Dependency



```bash

npm ci

```



Perintah tersebut menginstal dependency berdasarkan versi yang tercatat dalam `package-lock.json`.



\## Konfigurasi Supabase



Gym Finder menggunakan Supabase sebagai backend untuk mengambil informasi tempat gym dan foto yang tersimpan di Storage.



\### 1. Buat File Environment



Salin file template `.env.example` menjadi `.env.local`:



```powershell

Copy-Item .env.example .env.local

```



\### 2. Isi Konfigurasi Supabase



Buka file `.env.local`, kemudian masukkan konfigurasi proyek Supabase:



```env

VITE\_SUPABASE\_URL=https://your-project-ref.supabase.co

VITE\_SUPABASE\_PUBLISHABLE\_KEY=your-supabase-publishable-key

```



Ganti nilai placeholder dengan URL dan Publishable Key dari proyek Supabase milikmu.



\### 3. Struktur Database



Aplikasi membutuhkan tabel dan relasi database berikut:



| Tabel | Kegunaan |

|---|---|

| `gyms` | Menyimpan informasi tempat gym |

| `equipment` | Menyimpan daftar peralatan fitness |

| `gym\_equipment` | Relasi antara gym dan peralatan |

| `facilities` | Menyimpan daftar fasilitas |

| `gym\_facilities` | Relasi antara gym dan fasilitas |



Data gym yang digunakan aplikasi mencakup informasi:



\- Nama gym

\- Area atau lokasi

\- Tagline

\- Harga harian

\- Harga bulanan

\- Peringkat favorit

\- Lokasi foto

\- Peralatan yang tersedia

\- Fasilitas yang tersedia



Pastikan struktur tabel, relasi, dan kebijakan akses Supabase sudah dikonfigurasi sesuai kebutuhan aplikasi.



\### 4. Supabase Storage



Aplikasi menggunakan bucket Storage berikut:



```text

gym-photos

```



Bucket tersebut digunakan untuk menyimpan foto tempat gym yang kemudian ditampilkan melalui public URL.



Pastikan konfigurasi akses Storage sesuai dengan kebutuhan aplikasi.



\### 5. Keamanan Environment



File `.env.local` digunakan untuk menyimpan konfigurasi lokal dan tidak boleh diunggah ke GitHub.



File `.env.example` disediakan sebagai template bagi pengguna lain yang ingin menjalankan aplikasi.



Jangan pernah memasukkan Supabase Service Role Key ke dalam kode frontend atau file environment yang dibagikan secara publik.



\*\*Catatan:\*\* Database dan bucket Supabase perlu dipersiapkan secara terpisah. Repository ini belum menyertakan file migrasi SQL untuk membuat seluruh struktur database tersebut.



\## Menjalankan Aplikasi



Setelah dependency dan konfigurasi Supabase selesai, jalankan development server:



```bash

npm run dev

```



Vite akan menyediakan aplikasi melalui alamat lokal:



```text

http://localhost:5173

```



Buka alamat tersebut menggunakan browser untuk mengakses Gym Finder.



\## Routing Aplikasi



Gym Finder menggunakan React Router dengan dua halaman utama:



| Route | Halaman |

|---|---|

| `/` | Beranda |

| `/jelajahi-gym` | Jelajahi Gym |



\## Pemeriksaan Kode



\### ESLint



Memeriksa konsistensi dan potensi masalah pada kode:



```bash

npm run lint

```



\### Production Build



Membangun aplikasi untuk kebutuhan produksi:



```bash

npm run build

```



\### Preview



Menjalankan preview hasil production build:



```bash

npm run preview

```



\## Struktur Repository



```text

gym-finder-kompe/

│

├── public/

│   └── images/

│       ├── hero-gym1.jpeg

│       └── gym-bg.jpg

│

├── src/

│   ├── components/

│   ├── data/

│   ├── hooks/

│   ├── lib/

│   ├── pages/

│   ├── utils/

│   │

│   ├── App.jsx

│   ├── index.css

│   └── main.jsx

│

├── .env.example

├── .gitignore

├── eslint.config.js

├── index.html

├── package.json

├── package-lock.json

├── README.md

└── vite.config.js

```



\## Pengembangan Proyek



Pengembangan Gym Finder menggunakan pendekatan komponen React yang modular agar setiap bagian aplikasi dapat dikembangkan dan dipelihara secara terstruktur.



Pengembangan selanjutnya berfokus pada:



\- Peningkatan kualitas desain antarmuka.

\- Pengalaman pengguna yang lebih baik.

\- Penyempurnaan tampilan desktop dan mobile.

\- Optimalisasi performa aplikasi.

\- Pengembangan fitur pencarian dan filter gym.



\## Repository



GitHub: https://github.com/rhmaan27/gym-finder-kompe



\---



\*\*Gym Finder - Bandar Lampung\*\*



\*Temukan ruang untuk bergerak, dengan informasi yang lebih jelas.\*
