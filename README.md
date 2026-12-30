# Tugas Akhir Komputer II

Web Flask sederhana (Beranda, Cek Usia, About) yang dipublikasikan sebagai situs statis.

Alamat: https://hergempra.github.io/tugas-akhir/

## Menjalankan lokal

    python -m venv .venv
    .venv\Scripts\activate        # Windows
    source .venv/bin/activate     # macOS/Linux
    pip install -r requirements.txt
    python project.py             # buka http://localhost:5000

## Menguji build statis

    python freeze.py
    python -m http.server 8000 --directory build   # buka http://localhost:8000

## Deploy

Di GitHub: Settings > Pages > Source: **GitHub Actions**.
Setiap push ke branch `main` akan membangun dan men-deploy situs otomatis.
