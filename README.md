# 📘 p8-live-grammar-checker

## Live Grammar Checker

Aplikasi pengecek grammar bahasa Inggris secara **real-time**
menggunakan **Google Gemini AI**.

------------------------------------------------------------------------

## 📚 Informasi Akademik

-   **Mata Kuliah:** Pemrograman Bergerak
-   **Dosen:** Rosidin, S. Kom., M. Kom.
-   **Studi Kasus 2:** Live Grammar Checker (Wajib menggunakan Observable + RxJS)

------------------------------------------------------------------------

## 🚀 Fitur Utama

-   Textarea untuk mengetik kalimat bahasa Inggris
-   Pengecekan grammar **otomatis tanpa tombol**
-   Deteksi status **Correct / Incorrect secara real-time**
-   Jika salah → tampilkan **koreksi dan saran perbaikan**
-   Optimasi request menggunakan:
    -   `debounceTime(1000)`
    -   `switchMap()`
    -   `distinctUntilChanged()`
    -   `finalize()`
-   Tampilan chat-like sederhana & mobile-first

------------------------------------------------------------------------

## 🛠 Teknologi yang Digunakan

-   Ionic 7+ (Standalone Components)
-   Angular 17+
-   RxJS
-   @angular/common/http
-   Google Gemini API (model: gemini-1.5-flash / gemini-2.5-flash)

------------------------------------------------------------------------

## ⚙️ Cara Menjalankan

### 1️⃣ Clone Repository

``` bash
git clone https://github.com/pemrograman-bergerak-ti22d/p8-live-grammar-checker.git
cd p8-live-grammar-checker
```

### 2️⃣ Install Dependencies

``` bash
npm install
```

### 3️⃣ Tambahkan API Key Gemini

1.  Dapatkan API key gratis di: https://aistudio.google.com/app/apikey
2.  Masukkan API key ke file `services/gemini.ts`
3.  ⚠️ Jangan commit API key ke GitHub!

### 4️⃣ Jalankan Aplikasi

``` bash
ionic serve
# atau
npm start
```

Pastikan koneksi internet aktif.

------------------------------------------------------------------------

## 🧠 Konsep Utama (Sesuai Tugas)

Aplikasi ini menggunakan pendekatan reactive programming dengan
Observable dan RxJS:

-   `debounceTime(1000)` → Menghindari request setiap huruf
-   `switchMap()` → Membatalkan request sebelumnya jika user masih
    mengetik
-   `distinctUntilChanged()` → Mencegah request jika teks sama
-   Prompt AI dirancang agar output selalu JSON valid:

``` json
{
  "status": "Correct" | "Incorrect",
  "correction": "Kalimat hasil perbaikan"
}
```

Cocok untuk demonstrasi asynchronous programming di Angular + Ionic.

------------------------------------------------------------------------

## 🖼️ Tampilan Aplikasi

Berikut contoh tampilan hasil pengecekan grammar secara real-time:
-   ❌ "She go to school yesterday" → Incorrect + koreksi
-   ✅ "She went to school yesterday"." → Correct

| Status Grammar          | Screenshot                                      | Keterangan                              |
|-------------------------|-------------------------------------------------|------------------------------------------|
| Correct                 | <img src="screenshots/correct.png" alt="Grammar Correct" width="320" /> | Kalimat benar, tidak ada koreksi        |
| Incorrect + Koreksi     | <img src="screenshots/incorrect.png" alt="Grammar Incorrect with Correction" width="320" /> | Kalimat salah, ditampilkan saran perbaikan |

------------------------------------------------------------------------

## 📌 Catatan Penting

-   Jangan upload API Key ke repository publik
-   Jika error di device asli → cek izin internet di
    `capacitor.config.ts`

------------------------------------------------------------------------

## 📜 Lisensi

Proyek akademik mata kuliah Pemrograman Bergerak.\
Bebas dijadikan referensi dengan mencantumkan sumber.
