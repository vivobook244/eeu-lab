---
title: "Gerak Lurus Beraturan: Posisi dan Kecepatan Konstan"
description: Pelajari cara mendeskripsikan gerak satu dimensi dengan kecepatan tetap, menggunakan persamaan posisi, dan membaca grafik gerak.
locale: id
slug: glb-posisi-kecepatan-konstan
translationKey: uniform-linear-motion-foundations
topic: id/gerak-lurus-beraturan
audience: smp-sma
difficulty: introductory
order: 1
estimatedMinutes: 25
learningObjectives:
  - Menjelaskan syarat gerak lurus beraturan dalam satu dimensi.
  - Membedakan posisi, perpindahan, jarak tempuh, kelajuan, dan kecepatan.
  - Menggunakan x(t) = x₀ + vt untuk menentukan posisi benda.
  - Menafsirkan kemiringan grafik posisi terhadap waktu sebagai kecepatan.
  - Menentukan tanda kecepatan berdasarkan arah positif yang dipilih.
prerequisites: []
scientificReferences:
  - title: "University Physics Volume 1, Section 3.1: Position, Displacement, and Average Velocity"
    authors:
      - "William Moebs"
      - "Samuel J. Ling"
      - "Jeff Sanny"
    publisher: "OpenStax"
    year: 2016
    url: "https://openstax.org/books/university-physics-volume-1/pages/3-1-position-displacement-and-average-velocity"
    accessedAt: 2026-12-09
  - title: "University Physics Volume 1, Section 3.2: Instantaneous Velocity and Speed"
    authors:
      - "William Moebs"
      - "Samuel J. Ling"
      - "Jeff Sanny"
    publisher: "OpenStax"
    year: 2016
    url: "https://openstax.org/books/university-physics-volume-1/pages/3-2-instantaneous-velocity-and-speed"
    accessedAt: 2026-12-09
  - title: "University Physics Volume 1, Chapter 3 Key Equations"
    authors:
      - "William Moebs"
      - "Samuel J. Ling"
      - "Jeff Sanny"
    publisher: "OpenStax"
    year: 2016
    url: "https://openstax.org/books/university-physics-volume-1/pages/3-key-equations"
    accessedAt: 2026-12-09
scientificReview:
  status: not-reviewed
status: draft
---

# Gerak Lurus Beraturan: Posisi dan Kecepatan Konstan

## Pertanyaan pemantik: bagaimana memprediksi posisi benda yang bergerak?

Bayangkan sebuah robot bergerak di sepanjang lintasan lurus. Pada setiap detik, robot berpindah sejauh 2 meter ke arah timur. Jika pada awal pengamatan robot berada 5 meter di sebelah timur titik acuan, di manakah posisinya setelah 4 detik?

Kita dapat menjawabnya tanpa mengetahui massa robot atau gaya yang bekerja padanya. Kita cukup mendeskripsikan perubahan posisi terhadap waktu. Cara mendeskripsikan gerak tanpa membahas penyebabnya disebut **kinematika**.

Gerak Lurus Beraturan (GLB) adalah model gerak satu dimensi ketika **kecepatan tetap** selama interval pengamatan. Karena kecepatan mencakup besar dan arah, benda tidak hanya mempertahankan kelajuannya, tetapi juga bergerak dengan arah yang sama. Dalam model ini, percepatan bernilai nol.

## 1. Menentukan posisi dan arah gerak

Posisi menyatakan letak benda terhadap titik acuan pada suatu garis koordinat. Sebelum menghitung, tentukan:

1. titik asal atau origin, tempat koordinat bernilai nol;
2. sumbu yang digunakan untuk menggambarkan lintasan;
3. arah positif, misalnya ke timur atau ke kanan.

Arah yang berlawanan dengan pilihan tersebut menjadi arah negatif. Pilihan arah positif tidak mengubah gerak fisik benda; pilihan itu hanya menentukan tanda koordinat dan besaran vektor dalam perhitungan.

Posisi dapat bernilai positif, nol, atau negatif. Nilai posisi negatif tidak berarti benda bergerak dengan "kecepatan negatif"; nilai itu hanya menunjukkan bahwa benda berada di sisi negatif titik asal.

### Posisi berbeda dari perpindahan

- **Posisi** (`x`) adalah koordinat benda pada suatu saat.
- **Perpindahan** (`Δx`) adalah perubahan posisi dari awal ke akhir.
- **Jarak tempuh** adalah panjang seluruh lintasan yang dilalui, tanpa memperhatikan arah.

Perpindahan satu dimensi dihitung dengan:

\[
\Delta x = x - x_0
\]

dengan:

- \(x_0\): posisi awal (m);
- \(x\): posisi akhir (m);
- \(\Delta x\): perpindahan (m).

Perpindahan dapat bernilai positif atau negatif. Jarak tempuh tidak negatif. Jika benda berbalik arah, jarak tempuh dapat lebih besar daripada besar perpindahannya. Pada GLB dengan kecepatan tetap, arah tidak berubah; karena itu jarak tempuh selama interval waktu \(\Delta t\) sama dengan \(|v|\Delta t\).

## 2. Kelajuan dan kecepatan bukan hal yang sama

Dalam percakapan sehari-hari, kelajuan dan kecepatan sering dianggap sama. Dalam fisika, keduanya berbeda:

- **Kelajuan** adalah besaran skalar: menyatakan seberapa cepat benda bergerak, tanpa arah.
- **Kecepatan** adalah besaran vektor: menyatakan laju perubahan posisi sekaligus arah gerak.

Untuk gerak satu dimensi, tanda kecepatan menunjukkan arah berdasarkan sumbu yang dipilih:

- \(v > 0\): bergerak ke arah positif;
- \(v < 0\): bergerak ke arah negatif;
- \(v = 0\): posisi tidak berubah pada saat atau interval yang dimaksud.

Kelajuan sesaat adalah besar kecepatan:

\[
\text{kelajuan} = |v|
\]

Satuan SI untuk posisi dan perpindahan adalah meter (m), waktu adalah sekon (s), sedangkan kecepatan dan kelajuan adalah meter per sekon (m/s).

## 3. Persamaan dasar GLB

Kecepatan rata-rata didefinisikan sebagai perpindahan dibagi selang waktu:

\[
v_{\text{rata-rata}} = \frac{\Delta x}{\Delta t}
\]

Pada GLB, kecepatan tidak berubah. Dengan memilih waktu awal \(t=0\), persamaan tersebut dapat ditulis:

\[
\boxed{x(t)=x_0+vt}
\]

Keterangan:

- \(x(t)\): posisi pada waktu \(t\), dalam meter (m);
- \(x_0\): posisi saat pengamatan dimulai, dalam meter (m);
- \(v\): kecepatan konstan, dalam meter per sekon (m/s);
- \(t\): waktu yang telah berlalu sejak pengamatan dimulai, dalam sekon (s).

Perhatikan bahwa \(t\) pada persamaan ini adalah waktu yang berlalu sejak kondisi awal ditetapkan. Jika pengamatan dimulai pada waktu kalender atau jam tertentu \(t_0\), gunakan bentuk yang lebih umum:

\[
x(t)=x_0+v(t-t_0)
\]

Persamaan ini menyatakan bahwa posisi berubah secara linear terhadap waktu. Setiap selang waktu yang sama menghasilkan perpindahan yang sama selama kecepatan tetap.

### Mengapa percepatan GLB nol?

Percepatan menyatakan perubahan kecepatan terhadap waktu. Karena kecepatan GLB tetap, perubahan kecepatannya nol:

\[
a=\frac{\Delta v}{\Delta t}=0\ \text{m/s}^2
\]

Nolnya percepatan tidak berarti benda harus diam. Benda dapat terus bergerak dengan kecepatan konstan yang tidak nol. Benda diam merupakan kasus khusus dengan \(v=0\).

## 4. Contoh terpandu: robot bergerak ke timur

Sebuah robot berada pada posisi awal 5 m. Robot bergerak lurus ke arah timur dengan kecepatan konstan +2 m/s. Tentukan posisi dan perpindahannya setelah 4 s.

**Langkah 1 — Tetapkan informasi dan tanda.**

- \(x_0=5\ \text{m}\)
- \(v=+2\ \text{m/s}\), karena timur dipilih sebagai arah positif
- \(t=4\ \text{s}\)

**Langkah 2 — Gunakan persamaan GLB.**

\[
\begin{aligned}
x(t)&=x_0+vt\\
&=5+(2)(4)\\
&=13\ \text{m}
\end{aligned}
\]

**Langkah 3 — Hitung perpindahan.**

\[
\Delta x=x-x_0=13-5=+8\ \text{m}
\]

Jadi, posisi akhir robot adalah **13 m** terhadap titik asal, dan perpindahannya adalah **+8 m**. Karena robot tidak berbalik arah, jarak tempuhnya juga 8 m.

### Bagaimana jika robot bergerak ke arah sebaliknya?

Sekarang sebuah robot lain mulai dari posisi 12 m dan bergerak dengan kecepatan konstan \(-1{,}5\ \text{m/s}\) selama 4 s.

\[
x=12+(-1{,}5)(4)=6\ \text{m}
\]

Perpindahannya:

\[
\Delta x=6-12=-6\ \text{m}
\]

Tanda negatif menunjukkan perpindahan ke arah negatif, bukan hasil yang salah. Besar perpindahan adalah 6 m dan jarak tempuhnya 6 m karena arah gerak tidak berubah.

## 5. Membaca grafik GLB

Grafik membantu kita melihat hubungan antarbesaran, bukan hanya memperoleh angka dari persamaan.

### Grafik posisi terhadap waktu (x–t)

Untuk GLB, grafik posisi terhadap waktu berupa garis lurus. Kemiringan atau gradien garis menyatakan kecepatan:

\[
v=\frac{\Delta x}{\Delta t}
\]

- Garis menanjak: kecepatan positif.
- Garis menurun: kecepatan negatif.
- Garis mendatar: kecepatan nol; benda diam terhadap kerangka acuan.

Semakin besar nilai mutlak gradien, semakin besar kelajuan benda. Garis yang lebih curam tidak selalu berarti arah positif: perhatikan apakah gradiennya positif atau negatif.

### Grafik kecepatan terhadap waktu (v–t)

Karena kecepatan GLB tetap, grafik kecepatan terhadap waktu berupa garis horizontal. Letaknya di atas sumbu waktu untuk kecepatan positif, di bawah sumbu waktu untuk kecepatan negatif, dan tepat pada sumbu waktu jika benda diam.

Perpindahan selama suatu interval waktu dapat dibaca sebagai luas bertanda di bawah grafik v–t. Untuk kecepatan konstan, luas bertanda itu sama dengan \(v\Delta t\).

### Grafik percepatan terhadap waktu (a–t)

Grafik percepatan GLB berada pada nilai nol sepanjang interval pengamatan. Hal ini konsisten dengan kecepatan yang tidak berubah.

## 6. Batas model dan hal yang sering keliru

GLB adalah model ideal. Model ini sesuai ketika lintasan dapat dianggap lurus, gerak cukup dijelaskan dalam satu dimensi, dan kecepatan benda tetap pada interval yang dikaji. Dalam pengukuran nyata, gesekan, perubahan kondisi lintasan, keterbatasan alat ukur, atau gangguan lain dapat membuat data sedikit menyimpang dari model.

Periksa kembali beberapa kekeliruan berikut:

1. **Menganggap posisi sama dengan perpindahan.** Posisi bergantung pada titik asal; perpindahan adalah selisih posisi akhir dan awal.
2. **Menganggap jarak tempuh selalu sama dengan besar perpindahan.** Keduanya sama hanya jika lintasan yang ditempuh tidak berbalik arah.
3. **Menghilangkan tanda kecepatan.** Tanda positif atau negatif menyimpan informasi arah.
4. **Menganggap benda dengan kecepatan konstan pasti diam.** Kecepatan konstan dapat bernilai positif atau negatif, bukan hanya nol.
5. **Menganggap kelajuan konstan selalu berarti GLB.** Dalam definisi GLB satu dimensi, arah juga harus tetap. Gerak pada lintasan melengkung dengan kelajuan tetap bukan GLB satu dimensi.

## 7. Ringkasan

- GLB adalah gerak satu dimensi dengan kecepatan tetap dan percepatan nol.
- Posisi menunjukkan letak terhadap titik acuan; perpindahan menunjukkan perubahan posisi; jarak tempuh mengukur panjang lintasan.
- Kecepatan memiliki arah, sedangkan kelajuan adalah besar kecepatan.
- Persamaan posisi GLB adalah \(x(t)=x_0+vt\), jika waktu dihitung sejak kondisi awal.
- Gradien grafik posisi–waktu menunjukkan kecepatan. Grafik kecepatan–waktu GLB mendatar, dan grafik percepatan–waktu bernilai nol.

## 8. Uji pemahaman

Coba jawab tanpa melihat kembali contoh.

1. Sebuah benda berada di posisi \(-3\ \text{m}\). Apakah tanda negatif tersebut otomatis berarti benda sedang bergerak ke arah negatif? Jelaskan.
2. Sebuah benda berpindah dari posisi 2 m ke posisi 11 m dalam 3 s dengan kecepatan tetap. Berapa perpindahan dan kecepatannya?
3. Jika grafik posisi–waktu berupa garis lurus menurun, apa yang dapat disimpulkan tentang tanda kecepatannya?
4. Dua benda bergerak pada lintasan lurus dengan kelajuan 4 m/s. Benda A memiliki kecepatan +4 m/s dan benda B memiliki kecepatan −4 m/s. Apa persamaan dan perbedaan gerak keduanya?
5. Mengapa benda yang bergerak dengan kecepatan tetap tidak harus memiliki posisi tetap?

**Tantangan penerapan:** Buat tabel posisi benda pada t = 0, 1, 2, 3, 4, dan 5 s untuk \(x_0=-2\ \text{m}\) dan \(v=+1{,}5\ \text{m/s}\). Dari tabel tersebut, jelaskan pola perubahan posisi dan prediksi bentuk grafik posisi–waktu.

---

## Referensi ilmiah

1. Moebs, W., Ling, S. J., & Sanny, J. (2016). _University Physics Volume 1_, Section 3.1: Position, Displacement, and Average Velocity. OpenStax. [Baca bagian 3.1](https://openstax.org/books/university-physics-volume-1/pages/3-1-position-displacement-and-average-velocity).
2. Moebs, W., Ling, S. J., & Sanny, J. (2016). _University Physics Volume 1_, Section 3.2: Instantaneous Velocity and Speed. OpenStax. [Baca bagian 3.2](https://openstax.org/books/university-physics-volume-1/pages/3-2-instantaneous-velocity-and-speed).
3. Moebs, W., Ling, S. J., & Sanny, J. (2016). _University Physics Volume 1_, Chapter 3 Key Equations. OpenStax. [Lihat persamaan kunci](https://openstax.org/books/university-physics-volume-1/pages/3-key-equations).

Materi ini merupakan penjelasan orisinal yang disusun dengan merujuk pada sumber di atas; bukan salinan teks atau gambar sumber.
