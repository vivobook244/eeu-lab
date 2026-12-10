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

<!-- prettier-ignore-start -->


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



<div class="lesson-equation" tabindex="0" role="region" aria-label="Persamaan. Geser secara horizontal jika diperlukan.">
<math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" display="block" aria-label="perpindahan sama dengan posisi akhir dikurangi posisi awal"><mrow><mi>Δ</mi><mi>x</mi><mo>=</mo><mi>x</mi><mo>−</mo><msub><mi>x</mi><mn>0</mn></msub></mrow></math>
</div>



dengan:

- <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="posisi awal, x sub nol"><mrow><msub><mi>x</mi><mn>0</mn></msub></mrow></math>: posisi awal (m);
- <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="posisi, x"><mrow><mi>x</mi></mrow></math>: posisi akhir (m);
- <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="perubahan posisi, delta x"><mrow><mrow><mi>Δ</mi><mi>x</mi></mrow></mrow></math>: perpindahan (m).

Perpindahan dapat bernilai positif atau negatif. Jarak tempuh tidak negatif. Jika benda berbalik arah, jarak tempuh dapat lebih besar daripada besar perpindahannya. Pada GLB dengan kecepatan tetap, arah tidak berubah; karena itu jarak tempuh selama interval waktu <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="selang waktu, delta t"><mrow><mrow><mi>Δ</mi><mi>t</mi></mrow></mrow></math> sama dengan <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="besar kecepatan dikalikan selang waktu"><mrow><mrow><mo>|</mo><mi>v</mi><mo>|</mo><mi>Δ</mi><mi>t</mi></mrow></mrow></math>.

## 2. Kelajuan dan kecepatan bukan hal yang sama

Dalam percakapan sehari-hari, kelajuan dan kecepatan sering dianggap sama. Dalam fisika, keduanya berbeda:

- **Kelajuan** adalah besaran skalar: menyatakan seberapa cepat benda bergerak, tanpa arah.
- **Kecepatan** adalah besaran vektor: menyatakan laju perubahan posisi sekaligus arah gerak.

Untuk gerak satu dimensi, tanda kecepatan menunjukkan arah berdasarkan sumbu yang dipilih:

- <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="kecepatan lebih besar dari nol"><mrow><mrow><mi>v</mi><mo>&gt;</mo><mn>0</mn></mrow></mrow></math>: bergerak ke arah positif;
- <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="kecepatan lebih kecil dari nol"><mrow><mrow><mi>v</mi><mo>&lt;</mo><mn>0</mn></mrow></mrow></math>: bergerak ke arah negatif;
- <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="kecepatan sama dengan nol"><mrow><mrow><mi>v</mi><mo>=</mo><mn>0</mn></mrow></mrow></math>: posisi tidak berubah pada saat atau interval yang dimaksud.

Kelajuan sesaat adalah besar kecepatan:



<div class="lesson-equation" tabindex="0" role="region" aria-label="Persamaan. Geser secara horizontal jika diperlukan.">
<math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" display="block" aria-label="kelajuan sama dengan besar kecepatan"><mrow><mtext>kelajuan</mtext><mo>=</mo><mo>|</mo><mi>v</mi><mo>|</mo></mrow></math>
</div>



Satuan SI untuk posisi dan perpindahan adalah meter (m), waktu adalah sekon (s), sedangkan kecepatan dan kelajuan adalah meter per sekon (m/s).

## 3. Persamaan dasar GLB

Kecepatan rata-rata didefinisikan sebagai perpindahan dibagi selang waktu:



<div class="lesson-equation" tabindex="0" role="region" aria-label="Persamaan. Geser secara horizontal jika diperlukan.">
<math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" display="block" aria-label="kecepatan rata-rata sama dengan perpindahan dibagi selang waktu"><mrow><msub><mi>v</mi><mtext>rata-rata</mtext></msub><mo>=</mo><mfrac><mrow><mi>Δ</mi><mi>x</mi></mrow><mrow><mi>Δ</mi><mi>t</mi></mrow></mfrac></mrow></math>
</div>



Pada GLB, kecepatan tidak berubah. Dengan memilih waktu awal <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="waktu sama dengan nol"><mrow><mrow><mi>t</mi><mo>=</mo><mn>0</mn></mrow></mrow></math>, persamaan tersebut dapat ditulis:



<div class="lesson-equation" tabindex="0" role="region" aria-label="Persamaan. Geser secara horizontal jika diperlukan.">
<math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" display="block" aria-label="posisi pada waktu t sama dengan posisi awal ditambah kecepatan konstan dikalikan waktu yang telah berlalu"><mrow><mi>x</mi><mo>(</mo><mi>t</mi><mo>)</mo><mo>=</mo><msub><mi>x</mi><mn>0</mn></msub><mo>+</mo><mi>v</mi><mi>t</mi></mrow></math>
</div>



Keterangan:

- <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="posisi sebagai fungsi waktu"><mrow><mrow><mi>x</mi><mo>(</mo><mi>t</mi><mo>)</mo></mrow></mrow></math>: posisi pada waktu <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="waktu"><mrow><mi>t</mi></mrow></math>, dalam meter (m);
- <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="posisi awal, x sub nol"><mrow><msub><mi>x</mi><mn>0</mn></msub></mrow></math>: posisi saat pengamatan dimulai, dalam meter (m);
- <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="kecepatan"><mrow><mi>v</mi></mrow></math>: kecepatan konstan, dalam meter per sekon (m/s);
- <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="waktu"><mrow><mi>t</mi></mrow></math>: waktu yang telah berlalu sejak pengamatan dimulai, dalam sekon (s).

Perhatikan bahwa <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="waktu"><mrow><mi>t</mi></mrow></math> pada persamaan ini adalah waktu yang berlalu sejak kondisi awal ditetapkan. Jika pengamatan dimulai pada waktu kalender atau jam tertentu <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="waktu awal, t sub nol"><mrow><msub><mi>t</mi><mn>0</mn></msub></mrow></math>, gunakan bentuk yang lebih umum:



<div class="lesson-equation" tabindex="0" role="region" aria-label="Persamaan. Geser secara horizontal jika diperlukan.">
<math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" display="block" aria-label="posisi pada waktu t sama dengan posisi awal ditambah kecepatan konstan dikalikan selisih t dan waktu awal"><mrow><mi>x</mi><mo>(</mo><mi>t</mi><mo>)</mo><mo>=</mo><msub><mi>x</mi><mn>0</mn></msub><mo>+</mo><mi>v</mi><mo>(</mo><mi>t</mi><mo>−</mo><msub><mi>t</mi><mn>0</mn></msub><mo>)</mo></mrow></math>
</div>



Persamaan ini menyatakan bahwa posisi berubah secara linear terhadap waktu. Setiap selang waktu yang sama menghasilkan perpindahan yang sama selama kecepatan tetap.

### Mengapa percepatan GLB nol?

Percepatan menyatakan perubahan kecepatan terhadap waktu. Karena kecepatan GLB tetap, perubahan kecepatannya nol:



<div class="lesson-equation" tabindex="0" role="region" aria-label="Persamaan. Geser secara horizontal jika diperlukan.">
<math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" display="block" aria-label="percepatan sama dengan perubahan kecepatan dibagi selang waktu dan sama dengan nol meter per sekon kuadrat"><mrow><mi>a</mi><mo>=</mo><mfrac><mrow><mi>Δ</mi><mi>v</mi></mrow><mrow><mi>Δ</mi><mi>t</mi></mrow></mfrac><mo>=</mo><mn>0</mn><mspace width="0.2em"/><mfrac><mi>m</mi><msup><mi>s</mi><mn>2</mn></msup></mfrac></mrow></math>
</div>



Nolnya percepatan tidak berarti benda harus diam. Benda dapat terus bergerak dengan kecepatan konstan yang tidak nol. Benda diam merupakan kasus khusus dengan <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="kecepatan sama dengan nol"><mrow><mrow><mi>v</mi><mo>=</mo><mn>0</mn></mrow></mrow></math>.

## 4. Contoh terpandu: robot bergerak ke timur

Sebuah robot berada pada posisi awal 5 m. Robot bergerak lurus ke arah timur dengan kecepatan konstan +2 m/s. Tentukan posisi dan perpindahannya setelah 4 s.

**Langkah 1 — Tetapkan informasi dan tanda.**

- <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="posisi awal sama dengan lima meter"><mrow><mrow><msub><mi>x</mi><mn>0</mn></msub><mo>=</mo><mn>5</mn><mspace width="0.15em"/><mtext>m</mtext></mrow></mrow></math>
- <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="kecepatan sama dengan positif dua meter per sekon"><mrow><mrow><mi>v</mi><mo>=</mo><mo>+</mo><mn>2</mn><mspace width="0.15em"/><mfrac><mtext>m</mtext><mtext>s</mtext></mfrac></mrow></mrow></math>, karena timur dipilih sebagai arah positif
- <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="waktu yang berlalu sama dengan empat sekon"><mrow><mrow><mi>t</mi><mo>=</mo><mn>4</mn><mspace width="0.15em"/><mtext>s</mtext></mrow></mrow></math>

**Langkah 2 — Gunakan persamaan GLB.**



<div class="lesson-equation" tabindex="0" role="region" aria-label="Persamaan. Geser secara horizontal jika diperlukan.">
<math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" display="block" aria-label="posisi pada waktu t sama dengan posisi awal ditambah kecepatan dikalikan waktu; lima ditambah dua kali empat; sama dengan tiga belas meter"><mrow><mi>x</mi><mo>(</mo><mi>t</mi><mo>)</mo><mo>=</mo><msub><mi>x</mi><mn>0</mn></msub><mo>+</mo><mi>v</mi><mi>t</mi><mspace linebreak="newline"/><mo>=</mo><mn>5</mn><mo>+</mo><mo>(</mo><mn>2</mn><mo>)</mo><mo>(</mo><mn>4</mn><mo>)</mo><mspace linebreak="newline"/><mo>=</mo><mn>13</mn><mspace width="0.2em"/><mi>m</mi></mrow></math>
</div>



**Langkah 3 — Hitung perpindahan.**



<div class="lesson-equation" tabindex="0" role="region" aria-label="Persamaan. Geser secara horizontal jika diperlukan.">
<math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" display="block" aria-label="perpindahan sama dengan posisi akhir dikurangi posisi awal, tiga belas dikurangi lima, sama dengan positif delapan meter"><mrow><mi>Δ</mi><mi>x</mi><mo>=</mo><mi>x</mi><mo>−</mo><msub><mi>x</mi><mn>0</mn></msub><mo>=</mo><mn>13</mn><mo>−</mo><mn>5</mn><mo>=</mo><mo>+</mo><mn>8</mn><mspace width="0.2em"/><mi>m</mi></mrow></math>
</div>



Jadi, posisi akhir robot adalah **13 m** terhadap titik asal, dan perpindahannya adalah **+8 m**. Karena robot tidak berbalik arah, jarak tempuhnya juga 8 m.

### Bagaimana jika robot bergerak ke arah sebaliknya?

Sekarang sebuah robot lain mulai dari posisi 12 m dan bergerak dengan kecepatan konstan <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="negatif satu koma lima meter per sekon"><mrow><mrow><mo>−</mo><mn>1,5</mn><mspace width="0.15em"/><mfrac><mtext>m</mtext><mtext>s</mtext></mfrac></mrow></mrow></math> selama 4 s.



<div class="lesson-equation" tabindex="0" role="region" aria-label="Persamaan. Geser secara horizontal jika diperlukan.">
<math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" display="block" aria-label="posisi akhir sama dengan dua belas ditambah negatif satu koma lima kali empat, sama dengan enam meter"><mrow><mi>x</mi><mo>=</mo><mn>12</mn><mo>+</mo><mo>(</mo><mo>−</mo><mn>1,5</mn><mo>)</mo><mo>(</mo><mn>4</mn><mo>)</mo><mo>=</mo><mn>6</mn><mspace width="0.2em"/><mi>m</mi></mrow></math>
</div>



Perpindahannya:



<div class="lesson-equation" tabindex="0" role="region" aria-label="Persamaan. Geser secara horizontal jika diperlukan.">
<math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" display="block" aria-label="perpindahan sama dengan enam dikurangi dua belas, sama dengan negatif enam meter"><mrow><mi>Δ</mi><mi>x</mi><mo>=</mo><mn>6</mn><mo>−</mo><mn>12</mn><mo>=</mo><mo>−</mo><mn>6</mn><mspace width="0.2em"/><mi>m</mi></mrow></math>
</div>



Tanda negatif menunjukkan perpindahan ke arah negatif, bukan hasil yang salah. Besar perpindahan adalah 6 m dan jarak tempuhnya 6 m karena arah gerak tidak berubah.

## 5. Membaca grafik GLB

Grafik membantu kita melihat hubungan antarbesaran, bukan hanya memperoleh angka dari persamaan.

### Grafik posisi terhadap waktu (x–t)

Untuk GLB, grafik posisi terhadap waktu berupa garis lurus. Kemiringan atau gradien garis menyatakan kecepatan:



<div class="lesson-equation" tabindex="0" role="region" aria-label="Persamaan. Geser secara horizontal jika diperlukan.">
<math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" display="block" aria-label="kecepatan sama dengan perubahan posisi dibagi selang waktu"><mrow><mi>v</mi><mo>=</mo><mfrac><mrow><mi>Δ</mi><mi>x</mi></mrow><mrow><mi>Δ</mi><mi>t</mi></mrow></mfrac></mrow></math>
</div>



- Garis menanjak: kecepatan positif.
- Garis menurun: kecepatan negatif.
- Garis mendatar: kecepatan nol; benda diam terhadap kerangka acuan.

Semakin besar nilai mutlak gradien, semakin besar kelajuan benda. Garis yang lebih curam tidak selalu berarti arah positif: perhatikan apakah gradiennya positif atau negatif.

### Grafik kecepatan terhadap waktu (v–t)

Karena kecepatan GLB tetap, grafik kecepatan terhadap waktu berupa garis horizontal. Letaknya di atas sumbu waktu untuk kecepatan positif, di bawah sumbu waktu untuk kecepatan negatif, dan tepat pada sumbu waktu jika benda diam.

Perpindahan selama suatu interval waktu dapat dibaca sebagai luas bertanda di bawah grafik v–t. Untuk kecepatan konstan, luas bertanda itu sama dengan <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="kecepatan dikalikan selang waktu"><mrow><mrow><mi>v</mi><mi>Δ</mi><mi>t</mi></mrow></mrow></math>.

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
- Persamaan posisi GLB adalah <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="posisi pada waktu t sama dengan posisi awal ditambah kecepatan dikalikan waktu yang telah berlalu"><mrow><mrow><mi>x</mi><mo>(</mo><mi>t</mi><mo>)</mo><mo>=</mo><msub><mi>x</mi><mn>0</mn></msub><mo>+</mo><mi>v</mi><mi>t</mi></mrow></mrow></math>, jika waktu dihitung sejak kondisi awal.
- Gradien grafik posisi–waktu menunjukkan kecepatan. Grafik kecepatan–waktu GLB mendatar, dan grafik percepatan–waktu bernilai nol.

## 8. Uji pemahaman

Coba jawab tanpa melihat kembali contoh.

1. Sebuah benda berada di posisi <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="negatif tiga meter"><mrow><mrow><mo>−</mo><mn>3</mn><mspace width="0.15em"/><mtext>m</mtext></mrow></mrow></math>. Apakah tanda negatif tersebut otomatis berarti benda sedang bergerak ke arah negatif? Jelaskan.
2. Sebuah benda berpindah dari posisi 2 m ke posisi 11 m dalam 3 s dengan kecepatan tetap. Berapa perpindahan dan kecepatannya?
3. Jika grafik posisi–waktu berupa garis lurus menurun, apa yang dapat disimpulkan tentang tanda kecepatannya?
4. Dua benda bergerak pada lintasan lurus dengan kelajuan 4 m/s. Benda A memiliki kecepatan +4 m/s dan benda B memiliki kecepatan −4 m/s. Apa persamaan dan perbedaan gerak keduanya?
5. Mengapa benda yang bergerak dengan kecepatan tetap tidak harus memiliki posisi tetap?

**Tantangan penerapan:** Buat tabel posisi benda pada t = 0, 1, 2, 3, 4, dan 5 s untuk <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="posisi awal sama dengan negatif dua meter"><mrow><mrow><msub><mi>x</mi><mn>0</mn></msub><mo>=</mo><mo>−</mo><mn>2</mn><mspace width="0.15em"/><mtext>m</mtext></mrow></mrow></math> dan <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="kecepatan sama dengan positif satu koma lima meter per sekon"><mrow><mrow><mi>v</mi><mo>=</mo><mo>+</mo><mn>1,5</mn><mspace width="0.15em"/><mfrac><mtext>m</mtext><mtext>s</mtext></mfrac></mrow></mrow></math>. Dari tabel tersebut, jelaskan pola perubahan posisi dan prediksi bentuk grafik posisi–waktu.

---

## Referensi ilmiah

1. Moebs, W., Ling, S. J., & Sanny, J. (2016). _University Physics Volume 1_, Section 3.1: Position, Displacement, and Average Velocity. OpenStax. [Baca bagian 3.1](https://openstax.org/books/university-physics-volume-1/pages/3-1-position-displacement-and-average-velocity).
2. Moebs, W., Ling, S. J., & Sanny, J. (2016). _University Physics Volume 1_, Section 3.2: Instantaneous Velocity and Speed. OpenStax. [Baca bagian 3.2](https://openstax.org/books/university-physics-volume-1/pages/3-2-instantaneous-velocity-and-speed).
3. Moebs, W., Ling, S. J., & Sanny, J. (2016). _University Physics Volume 1_, Chapter 3 Key Equations. OpenStax. [Lihat persamaan kunci](https://openstax.org/books/university-physics-volume-1/pages/3-key-equations).

Materi ini merupakan penjelasan orisinal yang disusun dengan merujuk pada sumber di atas; bukan salinan teks atau gambar sumber.

<!-- prettier-ignore-end -->
