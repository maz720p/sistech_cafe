# ☕ SISTECH CAFE — Frontend Project

> Local Coffee brewed by Extraordinary Women in Indonesia

Website modern Next.js 15 untuk SISTECH CAFE — Front-End Engineering Portfolio Program SISTECH 2026.

---

## 🎨 Design System

| Token | Value |
|---|---|
| Pink Primary | `#FF74B1` |
| Dark | `#464545` |
| Black | `#000000` |
| White | `#FFFFFF` |
| Font | Poppins (Google Fonts) |

---

## 🗂️ Struktur Folder

```
sistech-cafe/
├── app/
│   ├── layout.tsx          # Root layout + metadata
│   ├── page.tsx            # Home page (/)
│   ├── menu/
│   │   └── page.tsx        # Menu page (/menu)
│   ├── about/
│   │   └── page.tsx        # About page (/about)
│   ├── promo/
│   │   └── page.tsx        # Promo page (/promo)
│   └── login/
│       └── page.tsx        # Login page (/login)
├── components/
│   ├── Navbar.tsx          # Sticky navbar + hamburger mobile
│   ├── Footer.tsx          # Footer dengan social icons SVG
│   ├── HeroSection.tsx     # Hero dengan SVG CTA button
│   ├── MenuCard.tsx        # Card tiap menu item
│   ├── PromoCard.tsx       # Card promo dengan gradient
│   └── SectionTitle.tsx    # Reusable section title
├── public/
│   └── icons/
│       ├── seeourmenu.svg  # CTA button hero (SVG asli)
│       ├── login.svg       # Login button navbar (SVG asli)
│       ├── instagram.svg   # Footer social icon
│       ├── twitter.svg     # Footer social icon
│       └── whatsapp.svg    # Footer social icon
├── lib/
│   └── utils.ts            # cn() helper (clsx + tailwind-merge)
├── styles/
│   └── globals.css         # Global CSS + Poppins import
├── tailwind.config.ts
├── tsconfig.json
├── next.config.ts
└── package.json
```

---

## 🚀 Setup & Instalasi

### 1. Pastikan Node.js sudah terinstall

Download dari: https://nodejs.org (gunakan versi LTS, minimal v18)

Cek versi:
```bash
node -v    # harus >= 18.x
npm -v     # harus >= 9.x
```

### 2. Buat project Next.js baru (jika mulai dari scratch)

```bash
npx create-next-app@latest sistech-cafe \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --no-src-dir \
  --import-alias "@/*"

cd sistech-cafe
```

> Kalau pakai folder project ini langsung, skip langkah ini.

### 3. Install dependencies

```bash
npm install
```

Atau install manual satu per satu:
```bash
npm install framer-motion lucide-react clsx tailwind-merge
```

### 4. Copy semua file dari project ini

Salin semua file sesuai struktur folder di atas ke project kamu.

### 5. Jalankan development server

```bash
npm run dev
```

Buka browser: **http://localhost:3000**

---

## 📄 Halaman yang Tersedia

| Route | Deskripsi |
|---|---|
| `/` | Home page — Hero section |
| `/menu` | Daftar menu kopi (6 item) |
| `/about` | Cerita SISTECH CAFE, visi, misi, values |
| `/promo` | Promo & diskon spesial |
| `/login` | Login form modern |

---

## 🏗️ Build untuk Production

```bash
npm run build
npm run start
```

---

## 🌐 Deploy ke Vercel

### Cara 1: Via Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login (butuh akun Vercel)
vercel login

# Deploy
vercel

# Deploy ke production
vercel --prod
```

### Cara 2: Via GitHub (Rekomendasi)

1. Push project ke GitHub:
```bash
git init
git add .
git commit -m "feat: initial SISTECH CAFE project"
git remote add origin https://github.com/username/sistech-cafe.git
git push -u origin main
```

2. Buka https://vercel.com/new
3. Pilih repository `sistech-cafe`
4. Klik **Deploy** — selesai! Vercel otomatis detect Next.js

> Setiap `git push` ke `main` akan auto-deploy ke Vercel.

---

## 🧩 Komponen Utama

### `Navbar.tsx`
- Sticky top dengan backdrop blur saat scroll
- Logo "SISTECH CAFE" pink
- Link: Menu, About Us, Promo
- Login button menggunakan SVG asli
- Hamburger menu + animated slide untuk mobile

### `Footer.tsx`
- Background `#FF74B1`
- Social icons (Instagram, Twitter, WhatsApp) dari SVG asli
- Teks copyright

### `HeroSection.tsx`
- "SISTECH CAFE" headline besar pink
- Subheadline tagline
- CTA button "See Our Menu" menggunakan SVG asli + float animation

### `MenuCard.tsx`
- Props: `name`, `price`, `description`, `category`, `emoji`, `index`
- Hover scale animation via Framer Motion
- Category badge pink

### `PromoCard.tsx`
- Props: `title`, `subtitle`, `discount`, `badge`, `cta`, `index`
- Gradient pink background
- Limited badge optional

### `SectionTitle.tsx`
- Props: `title`, `subtitle`, `centered`
- Animasi fade-in saat scroll into view

---

## ⚡ Tech Stack

- **Next.js 15** — App Router
- **TypeScript** — Type safety
- **Tailwind CSS** — Utility-first styling
- **Framer Motion** — Animasi smooth
- **Lucide React** — Icons (Eye, EyeOff, Menu, X)
- **Google Fonts** — Poppins

---

## 🎯 Tips Customisasi

- Ganti `[your name]` di `Footer.tsx` dengan nama kamu
- Tambah foto/gambar asli di folder `public/` dan update komponen
- Hubungkan form login ke backend/Supabase/Firebase
- Tambah `next/image` untuk gambar menu yang lebih optimal

---

Made with ❤️ for SISTECH 2026 Portfolio Program
