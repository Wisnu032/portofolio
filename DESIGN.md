# DESIGN.md — "Code Canvas"

## 1. Konsep
Adaptasi referensi (portfolio Mazen Hamdy — kanvas aplikasi desain grafis) ke
identitas programmer: kanvas IDE/terminal. Elemen referensi dipetakan 1:1:
| Referensi (gambar 1) | Adaptasi |
|---|---|
| Panel Layers (Home/Work/About…) | Panel EXPLORER (home.cpp, about.md, skills.py…) |
| Toolbar Photoshop kiri + swatch warna | Toolbar dev-tools + swatch pengganti aksen |
| CREATIVE / *Graphic* / DESIGNER | RIZKY / *Wisnu* / PERDANA |
| Tag "Art Direction", "Visual Designer" | Tag "C++", "Python", "Low-Level", "O(n) Mindset" |
| Toggle EN / العربية | Toggle ☾ / ☀ (dark/light) |
| Catatan tulisan tangan "Adobe Photoshop" | Catatan "g++ -O2" + kurva bezier pen-tool |
| Progress "00%" | Persentase scroll live |

## 2. Referensi
File: `referensi-desain.png` (screenshot yang diberikan user). Mood: dark editorial,
grid canvas, tipografi display raksasa, aksen amber, stiker pill, chrome ala software.

## 3. Warna (design tokens)
### Dark (default)
| Token | Hex |
|---|---|
| --bg | #0B0B0C |
| --bg2 | #111113 |
| --surface | #161618 |
| --text | #F2EFE7 |
| --muted | #98948A |
| --line | rgba(255,255,255,.08) |
| --grid | rgba(255,255,255,.045) |
### Light
| Token | Hex |
|---|---|
| --bg | #F3F0E9 |
| --surface | #FFFFFF |
| --text | #191713 |
| --muted | #6E6A60 |
### Aksen (bisa diganti via swatch)
amber #F2A33C (default) · red #E5484D · blue #4C8DFF · green #2FBF71
(light theme memakai varian lebih gelap demi kontras: #B26A00 / #C93A3F / #2F6BDF / #1E8F55)
### Warna brand medsos
GitHub var(--text) · Instagram #E1306C · YouTube #FF0000 ·
Spotify #1DB954 · WhatsApp #25D366 · Email var(--accent)

## 4. Tipografi (Google Fonts)
- Display: **Archivo Black** — kata raksasa hero, angka statistik, watermark.
- Body/UI: **Space Grotesk** 400/500/700.
- Mono: **JetBrains Mono** 400/500/700 — label, nav, terminal, status bar.
- Serif italic: **Instrument Serif** — kata "Wisnu", aksen judul, quote hobi.
- Skala: hero clamp(64px→200px); h2 clamp(34px→58px); body 16px; mono-label 11–12px.

## 5. Layout
- Grid kanvas: garis 72px (fixed, di belakang konten) + noise halus.
- Container: max 1150px; section padding 110px 24px; radius: pill 999px, card 18px, panel 14px.
- Z-index hero: kata-atas 1 → foto 2 → kata-bawah 3 → script "Wisnu" 4 (foto diapit teks).
- Foto: grayscale(1) + mask radial vignette + glow radial warna aksen.

## 6. Komponen Kunci
- **Topbar** fixed blur: logo ">_ rizky.cpp", status `[ 2026 ]`, nav mono, pill WhatsApp, toggle ☾/☀.
- **Explorer** (kanan, ≥1280px): baris file dengan tipe (File/Folder/Markdown/Script/Data/Shell),
  baris aktif border aksen; footer 6 dot section + % scroll; bisa ditutup (fab pembuka).
- **Toolbar** (kiri, ≥1100px): ikon cursor/terminal/braces/branch/bug/cpu + 4 swatch aksen.
- **Flip card**: tinggi 320px, perspective 1200px, rotateY 180°, 700ms cubic-bezier(.2,.7,.2,1);
  depan: ikon+nama+level; belakang: poin detail + progress bar (skills) / quote + link (hobi).
- **Terminal**: header 3 dot + judul `rizky@unila:~` + replay; body typing 24ms/char, cursor ▊ blink.
- **Timeline**: garis vertikal + dot aksen; chip status `running ▸` / `completed ✓`.
- **Marquee**: strip mono uppercase ✦ pemisah aksen, 28s linear infinite, pause on hover.
- **Toast**: pill mono bottom-center, auto-hide 2.4s. **Status bar footer**: branch/UTF-8/Ln-Col live.

## 7. Logo
Monogram terminal: rounded-square outline + chevron `>` warna aksen + underscore `_`
(berkedip di loader). Dipakai di topbar, loader, favicon (data-URI SVG), fallback foto.

## 8. Motion
150ms (hover) / 300ms (UI) / 700ms (flip & reveal); easing cubic-bezier(.2,.7,.2,1);
reveal translateY 26px stagger 80ms; float pill ±6px 6s; parallax foto ±8px (rAF);
semua dimatikan pada prefers-reduced-motion.

## 9. Breakpoint
≥1280 explorer tampil · ≥1100 toolbar tampil · ≤900 nav→hamburger, meta hero ringkas ·
≤640 grid 1 kolom, pill hero mengecil, panel chrome disembunyikan.

## 10. Aksesibilitas
Skip-link, focus-visible ring aksen, aria-pressed pada toggle & flip card,
alt foto deskriptif, kontras teks ≥ 4.5:1, target sentuh ≥ 40px.