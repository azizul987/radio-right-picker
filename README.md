# Radio Right Picker

Radio Right Picker adalah browser extension sederhana yang digunakan untuk memilih radio button paling kanan pada setiap grup pertanyaan di halaman web.

Project ini dibuat sebagai latihan dasar pembuatan browser extension menggunakan HTML, CSS, JavaScript, dan Manifest V3.

## Fitur

- Mendeteksi semua input radio pada halaman aktif.
- Mengelompokkan radio button berdasarkan atribut `name`.
- Jika radio tidak memiliki `name`, extension akan mencoba mengelompokkan berdasarkan container terdekat.
- Memilih opsi radio yang posisinya paling kanan pada setiap grup.
- Menampilkan jumlah pertanyaan yang berhasil diisi.

## Struktur Project

```text
radio-right-picker/
├── manifest.json
├── popup.html
├── popup.js
└── README.md
```

## Teknologi yang Digunakan

- HTML
- CSS
- JavaScript
- Chrome Extension API
- Manifest V3

## Cara Menjalankan di Microsoft Edge

1. Buka Microsoft Edge.
2. Masuk ke halaman berikut:

```text
edge://extensions
```

3. Aktifkan **Developer mode**.
4. Klik **Load unpacked**.
5. Pilih folder project `radio-right-picker`.
6. Buka halaman web yang memiliki radio button.
7. Klik icon extension.
8. Klik tombol **Pilih Paling Kanan**.

## Cara Menjalankan di Google Chrome

1. Buka Google Chrome.
2. Masuk ke halaman berikut:

```text
chrome://extensions
```

3. Aktifkan **Developer mode**.
4. Klik **Load unpacked**.
5. Pilih folder project `radio-right-picker`.
6. Buka halaman web yang memiliki radio button.
7. Klik icon extension.
8. Klik tombol **Pilih Paling Kanan**.

## Cara Kerja

Extension ini berjalan dari popup. Saat tombol diklik, extension akan mengambil tab yang sedang aktif menggunakan:

```js
chrome.tabs.query()
```

Setelah itu, extension menjalankan script ke halaman aktif menggunakan:

```js
chrome.scripting.executeScript()
```

Script tersebut akan mencari semua elemen radio button:

```html
<input type="radio">
```

Setiap radio button akan dikelompokkan berdasarkan atribut `name`.

Contoh:

```html
<input type="radio" name="q1" value="a">
<input type="radio" name="q1" value="b">
<input type="radio" name="q1" value="c">
```

Ketiga radio di atas dianggap sebagai satu grup pertanyaan karena memiliki `name` yang sama, yaitu `q1`.

Setelah dikelompokkan, extension akan mencari radio button yang posisinya paling kanan secara visual. Radio yang paling kanan akan dipilih secara otomatis.

## Contoh Penggunaan

Misalnya terdapat form seperti ini:

```html
<p>Pertanyaan 1</p>
<label><input type="radio" name="q1" value="a"> A</label>
<label><input type="radio" name="q1" value="b"> B</label>
<label><input type="radio" name="q1" value="c"> C</label>

<p>Pertanyaan 2</p>
<label><input type="radio" name="q2" value="a"> A</label>
<label><input type="radio" name="q2" value="b"> B</label>
<label><input type="radio" name="q2" value="c"> C</label>
```

Extension akan memilih:

```text
q1 -> C
q2 -> C
```

Karena opsi `C` berada di posisi paling kanan pada masing-masing pertanyaan.

## File Penting

### manifest.json

File ini berisi konfigurasi utama extension, seperti nama extension, versi, permission, dan popup yang digunakan.

### popup.html

File ini berisi tampilan popup extension, yaitu halaman kecil yang muncul saat icon extension diklik.

### popup.js

File ini berisi logic utama extension untuk mencari, mengelompokkan, dan memilih radio button paling kanan.

## Instalasi Project

Clone repository:

```bash
git clone https://github.com/USERNAME/radio-right-picker.git
```

Masuk ke folder project:

```bash
cd radio-right-picker
```

Buka browser Edge atau Chrome, lalu load folder ini sebagai unpacked extension.

## Catatan Penggunaan

Extension ini dibuat untuk pembelajaran dan pengujian pada form milik sendiri atau form yang memang diizinkan untuk diuji.

Jangan gunakan extension ini untuk mengisi form, ujian, survei, atau sistem lain tanpa izin.

## Author

Dibuat sebagai project latihan browser extension sederhana.

## License

MIT License