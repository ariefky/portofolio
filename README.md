# Portofolio

Website portofolio satu halaman, terinspirasi dari desain [juliannmapletoft.com/about-4](https://www.juliannmapletoft.com/about-4).

## Struktur

```
portofolio/
├── index.html          # halaman utama (semua konten di sini)
├── css/style.css       # styling
└── assets/
    ├── foto-1.svg      # ganti dengan foto aslimu (336 x 393 px)
    ├── foto-2.svg
    └── foto-3.svg
```

## Cara edit konten

Buka `index.html`, ganti semua teks di dalam `[kurung siku]`:

- `[Nama Kamu]` → nama asli (di header, judul tab, dan logo)
- Paragraf di `GETTING STARTED`, `FINDING [BIDANGMU]`, `MOVING FORWARD` → cerita & pengalamanmu
- `emailkamu@gmail.com` → email kontakmu
- Link LinkedIn / Instagram di footer → profil sosialmu
- Foto: ganti file di `assets/` dengan foto asli (rasio 336 x 393)

## Menjalankan lokal

Buka `index.html` langsung di browser, atau:

```bash
python -m http.server 8000
# lalu buka http://localhost:8000
```

## Deploy ke GitHub Pages

Repo ini sudah siap di-push ke GitHub. Setelah di-push:

1. Buka repo di GitHub → Settings → Pages
2. Source: `Deploy from a branch` → branch `main` → folder `/root`
3. Simpan. Website live di `https://<username>.github.io/<nama-repo>/`

## Font

- [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) — heading serif (pengganti "Classy Vogue" di situs asli)
- [League Spartan](https://fonts.google.com/specimen/League+Spartan) — subheading & nav
- Arial — body

Warna: teks `#3C3C3C`, link `#116DFF`, aksen `#FA895E`.
