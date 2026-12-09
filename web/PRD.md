# PRD — Portofolio Rizky Wisnu Perdana

## 1. Ringkasan
Website portofolio satu halaman (one-pager) berbasis web statis untuk Rizky Wisnu
Perdana, mahasiswa S1 Ilmu Komputer Universitas Lampung dengan minat pada
low-level programming. Dibangun dengan metode Vibe Coding (PRD → DESIGN →
implementasi AI-assisted → iterasi), tanpa framework.

## 2. Tujuan
- Menampilkan identitas, keahlian (C++, Python), pendidikan, dan pengalaman PKL.
- Menunjukkan kepribadian: gaya kerja "terukur secara kompleksitas waktu" (Big-O).
- Menjadi hub seluruh kanal sosial (GitHub, Instagram, YouTube, Spotify, WhatsApp, Email).
- Memenuhi tugas: 3 file output (index.html, style.css, script.js) + PRD + DESIGN + referensi.

## 3. Target Audiens
| Persona | Kebutuhan |
|---|---|
| Recruiter / mentor magang | Melihat skill, pengalaman PKL, dan kontak dengan cepat |
| Dosen / teman kampus | Mengenal profil, minat riset, dan proyek |
| Komunitas dev | Mengakses GitHub & berdiskusi |

## 4. Data Konten (sumber kebenaran)
- Nama: Rizky Wisnu Perdana
- Pendidikan: S1 Ilmu Komputer — Universitas Lampung (aktif)
- Keahlian: C++ (basic), Python (basic); minat: low-level programming
- Gaya kerja: setiap solusi dijustifikasi kompleksitas waktunya (Big-O)
- Pengalaman: PKL / Magang di PT. Japos Digital
- Hobi: futsal, mendengarkan musik, main game
- Tautan:
  - GitHub: https://github.com/Wisnu032
  - Instagram: https://www.instagram.com/nuuprdn/
  - YouTube: https://www.youtube.com/@wisnuperdana7584
  - Spotify: https://open.spotify.com/user/xmyjsqo7an3xij6htt41sgwnl?si=d18f6691b4204e95
  - WhatsApp: https://wa.me/qr/KBTVC7OT7SCNK1
  - Email: ganswisnu142@gmail.com

## 5. Lingkup Fitur
### Must-have (P0)
- [x] Section: Home (hero), About, Skills, Experience & Education, Hobbies, Contact
- [x] Dark / Light mode + toggle segmented (persist di localStorage)
- [x] Logo personal (monogram terminal ">_") + favicon
- [x] Logo/ikon brand untuk semua medsos (SVG inline)
- [x] Card flip 3D (skills & hobbies) — hover di desktop, tap/keyboard di mobile
- [x] Responsif (mobile → desktop), menu hamburger di mobile
- [x] Semua tautan sosial berfungsi (target=_blank, rel=noopener)

### Should-have (P1)
- [x] Panel "Explorer" ala VS Code (pengganti panel Layers pada referensi) + scrollspy
- [x] Toolbar kiri ala aplikasi desain + color swatch pengganti warna aksen (persist)
- [x] Terminal animasi mengetik (g++ compile → whoami) + tombol replay
- [x] Scroll reveal, progress scroll %, marquee, tombol back-to-top
- [x] Salin email ke clipboard + toast notification

### Nice-to-have (P2)
- [x] Parallax halus foto hero mengikuti mouse
- [x] Status bar ala VS Code (Ln/Col hidup mengikuti scroll)
- [x] Loader "compiling portfolio…"
- [x] Fallback otomatis bila profile.jpg tidak ditemukan

## 6. Non-Fungsional
- Performa: vanilla HTML/CSS/JS, tanpa library; font display=swap; animasi GPU-friendly.
- Aksesibilitas: kontras ≥ 4.5:1, focus-visible, skip-link, aria-label,
  prefers-reduced-motion dihormati, card flip bisa via keyboard.
- Kompatibilitas: Chrome/Edge/Firefox/Safari modern (2 versi terakhir).
- Privasi: tidak ada tracking; penyimpanan hanya localStorage (tema & aksen).

## 7. Metrik Sukses
- Lighthouse Performance & Accessibility ≥ 90.
- Semua link valid & tema/aksen bertahan setelah refresh.
- Tidak ada horizontal scroll di lebar 360px–1920px.

## 8. Milestone Vibe Coding
1. Tulis PRD.md ✔  2. Tulis DESIGN.md + kunci referensi ✔
3. Generate index.html/style.css/script.js ✔  4. Uji manual & iterasi ✔

## 9. Risiko & Mitigasi
- Foto bukan cutout transparan → grayscale + mask vignette + glow agar menyatu.
- Link WhatsApp berupa QR (tanpa nomor) → ditampilkan sebagai tombol, bukan nomor.
- Tanggal PKL tidak diketahui → ditandai komentar HTML agar mudah diedit.