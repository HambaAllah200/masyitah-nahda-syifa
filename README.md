# Al-Maktabah Al-Idariyah — Klaster 02

Direktori tematik digital hadis untuk **Manajemen Pemasaran & Operasional**. Dibangun menggunakan HTML, CSS, dan JavaScript murni agar dapat langsung dipublikasikan melalui GitHub Pages.

## Isi proyek

- `index.html` — enam bagian utama: cover/identitas, peta konsep interaktif, metodologi, daftar Klaster 02, pustaka, dan refleksi.
- `hadis/` — enam halaman kajian hadis terpisah. Setiap halaman memuat teks Arab dan terjemah, sumber dan pengarang, jenis kitab, status kuantitas, status kualitas, analisis POAC, dan studi kasus perusahaan Indonesia.
- `assets/css/style.css` — seluruh tampilan responsif.
- `assets/js/data.js` — data identitas, materi hadis, dan daftar pustaka.
- `assets/js/app.js` — navigasi, pencarian, filter, peta konsep, tema, dan refleksi.
- `assets/js/hadith-detail.js` — perender halaman detail hadis.

## Identitas penyusun

Identitas penyusun sudah diisi pada direktori ini:

- **Nama:** Masyitah Nahda Syifa
- **NIM:** 250501110140
- **Kelas:** Manajemen B
- **Mata kuliah:** Studi Al-Qur’an dan Hadis

Sebelum dikumpulkan, baca kembali materi, cocokkan nomor hadis dengan edisi kitab yang dipakai dosen, dan sesuaikan format sitasi yang diminta kampus.

## Cara publish ke GitHub Pages

1. Buat repository baru di GitHub, misalnya `al-maktabah-al-idariyah`.
2. Unggah **isi folder proyek ini** (jangan hanya file ZIP) ke root repository. Pastikan `index.html` berada langsung di root.
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
6. Tunggu proses deployment selesai. GitHub akan menampilkan alamat website di bagian Pages.

## Menjalankan di komputer

Cara sederhana: buka `index.html` di browser. Untuk pengalaman lokal yang lebih stabil, jalankan server lokal dari folder proyek:

```bash
python -m http.server 8000
```

Lalu buka `http://localhost:8000`.

## Catatan akademik

- Proyek ini dibuat khusus untuk **Klaster 02**, sesuai ketentuan satu mahasiswa satu klaster.
- Enam jenis kitab terwakili melalui Jāmi‘, Sunan, Musnad, Muwatta’, Mushannaf, dan Mustadrak. Riwayat Mushannaf `Abd al-Razzaq no. 14459 ditampilkan sebagai riwayat pendukung yang jalurnya mursal, bukan sebagai dasar tunggal penetapan sahih.
- Hadis pedagang jujur no. 1209 dicatat sebagai **hasan menurut Imam al-Tirmidhi**, sekaligus diberi catatan adanya penilaian berbeda pada sebagian edisi modern.
- Kasus PT SMART Tbk pada 2022 ditulis sebagai kontroversi/dugaan distribusi dan disertai bantahan perusahaan. Jangan mengubah redaksinya menjadi kesimpulan bahwa perusahaan telah terbukti bersalah.
- Nomor hadis bisa berbeda antar-edisi cetak dan basis data digital. Periksa kembali edisi kitab yang dipakai.
- Analisis POAC merupakan penerapan manajerial atas nilai hadis, bukan kutipan langsung dari matan hadis.

## Teknologi

HTML5 · CSS3 · Vanilla JavaScript · GitHub Pages
