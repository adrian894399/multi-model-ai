# Aplikasi Klien AI Multi-Model (Multi-Model AI)

Aplikasi mobile klien chat AI lintas penyedia (*multi-model*) berbasis **React Native (Expo)**, **TypeScript**, dan **Vercel AI SDK** dengan arsitektur **BYOK (*Bring Your Own Key*)** yang memungkinkan pengguna berpindah-pindah model AI dalam satu aplikasi, menyimpan *API Key* secara terenkripsi di perangkat (**`expo-secure-store`**), menyimpan riwayat percakapan secara *offline* di **SQLite (`expo-sqlite`)**, serta merender jawaban **Markdown** lengkap dengan tombol salin blok kode (**`expo-clipboard`**).

- **Nama:** Adrian Akbar Firdaus
- **NIM:** 41155050240017
- **Repository:** [multi-model-ai](https://github.com/adrian894399/multi-model-ai)

### Download Aplikasi (Android APK)

[![Download APK v1.0.0](https://img.shields.io/badge/Download_APK-v1.0.0_(Android)-2563eb?style=for-the-badge&logo=android&logoColor=white)](https://github.com/adrian894399/multi-model-ai/releases/download/v1.0.0/Multi-Model-AI-v1.0.0.apk)

- **Unduh Langsung APK:** [Multi-Model-AI-v1.0.0.apk (`v1.0.0`)](https://github.com/adrian894399/multi-model-ai/releases/download/v1.0.0/Multi-Model-AI-v1.0.0.apk)
- **Halaman GitHub Releases:** [Releases `v1.0.0`](https://github.com/adrian894399/multi-model-ai/releases/tag/v1.0.0)

---

## 1. Latar Belakang Aplikasi

Saat ini pengguna dan pengembang sering memanfaatkan lebih dari satu model kecerdasan buatan (*Large Language Model*)—seperti **ChatGPT (OpenAI)**, **Claude (Anthropic)**, **Gemini (Google)**, hingga model *open-weight* melalui **OpenRouter**—sesuai kelebihan masing-masing model. Menggunakan aplikasi terpisah untuk setiap penyedia membuat pengalaman berpindah konteks menjadi tidak efisien, sementara riwayat percakapan juga tersebar di banyak tempat.

**Multi-Model AI** dibangun untuk menyatukan akses berbagai model AI tersebut ke dalam satu aplikasi mobile yang ringan, privat, dan mudah digunakan:

- **Konsep BYOK (*Bring Your Own Key*) tanpa Server Perantara:** Pengguna memasukkan *API Key* milik sendiri sehingga permintaan dikirim langsung dari perangkat ke penyedia AI resmi tanpa melalui backend *proxy* pihak ketiga.
- **Penyimpanan Kunci Terenkripsi Native:** Setiap *API Key* disimpan menggunakan **`expo-secure-store`** (Android Keystore / iOS Keychain), bukan penyimpanan teks biasa, serta dilindungi fungsi sanitasi error agar token tidak pernah tampil di layar.
- **Riwayat Percakapan Persisten & Offline (SQLite):** Seluruh sesi percakapan (*threads*) dan isi pesan (*messages*) tersimpan lokal menggunakan **`expo-sqlite`** dengan relasi `FOREIGN KEY ... ON DELETE CASCADE` dan penamaan judul otomatis dari pesan pertama pengguna.
- **Rendering Markdown + Salin Kode:** Jawaban AI yang mengandung heading, daftar berpoin, cetak tebal, maupun potongan kode program ditampilkan rapi menggunakan **`react-native-markdown-display`**, dilengkapi tombol **Salin** di setiap blok kode via **`expo-clipboard`**.
- **Identitas & Watermark Pengembang:** Menyertakan watermark **`Adrian Akbar Firdaus - 41155050240017`** di layar chat utama, pengaturan API Keys, modal riwayat percakapan, serta *splash screen* kustom bertema gelap.

---

## 2. Teknologi, Alat, dan Library yang Digunakan

### A. Platform & Perangkat Pendukung
- **Expo Go** — Aplikasi klien Android/iOS untuk menjalankan dan menguji proyek secara cepat melalui QR Code (`npx expo start`).
- **Android SDK & Gradle** — Digunakan untuk mem-build APK *standalone* Android (**`Multi-Model-AI-v1.0.0.apk`**, ±25,7 MB, mendukung arsitektur `arm64-v8a`, `armeabi-v7a`, dan `x86_64`) dengan kompresi native library (`expo.useLegacyPackaging=true`) serta optimasi R8/ProGuard.
- **Node.js, npm / npx, & Metro Bundler** — Runtime dan bundler JavaScript/TypeScript.

### B. Framework, Bahasa, dan Library Utama

| Teknologi / Package | Versi | Kegunaan |
| :--- | :--- | :--- |
| **React Native** | `0.88.2` | Framework antarmuka aplikasi mobile lintas platform |
| **Expo** | `~58.1.4` | Toolchain, `expo/fetch`, konfigurasi native (`app.json`), dan runtime pengembangan |
| **React** | `19.3.0` | Library UI berbasis komponen fungsional & hooks (`useState`, `useEffect`, `useRef`) |
| **TypeScript** | `~6.0.3` | *Static typing* (*strict mode*) untuk keamanan tipe data pada model, thread, dan pesan |
| **ai (Vercel AI SDK)** | `^7.1.16` | Antarmuka terpadu (`generateText`) untuk berkomunikasi lintas penyedia model AI |
| **@ai-sdk/openai** | `^4.0.142` | Adapter provider **OpenAI (GPT-4o)** serta endpoint *OpenAI-compatible* (**OpenRouter**) |
| **@ai-sdk/anthropic** | `^4.0.126` | Adapter provider **Anthropic (Claude 3.5 Sonnet)** |
| **@ai-sdk/google** | `^4.0.147` | Adapter provider **Google AI (Gemini 3.5 Flash Lite)** |
| **expo-secure-store** | `~58.0.4` | Penyimpanan *API Key* terenkripsi tingkat sistem operasi (Android Keystore / iOS Keychain) |
| **expo-sqlite** | `~58.0.19` | Database relasional lokal (`ai_client.db`) untuk menyimpan tabel `threads` dan `messages` secara *offline* |
| **expo-clipboard** | `~58.0.4` | Menyalin potongan blok kode dari jawaban AI langsung ke clipboard perangkat |
| **react-native-markdown-display** | `^7.0.2` | Merender format Markdown (heading, list, bold, inline code, fenced code block) pada gelembung pesan AI |
| **react-native-safe-area-context** | `~5.11.1` | Menjaga tata letak UI aman dari status bar, *notch*, dan navigation bar perangkat |
| **web-streams-polyfill** | `^4.5.1` | Polyfill Web Streams (`TransformStream`, `TextDecoderStream`, `TextEncoderStream`) agar Vercel AI SDK v7 berjalan mulus di React Native Hermes |
| **@ungap/structured-clone** | `^1.4.0` | Polyfill `structuredClone` untuk runtime Hermes |
| **punycode** | `^2.3.1` | Dependensi pendukung *parser* URL di dalam `markdown-it` / `react-native-markdown-display` |
| **expo-status-bar** | `~58.0.6` | Pengaturan gaya status bar perangkat |

### C. Daftar Model AI & Status Akses API (Gratis vs Berbayar)

Aplikasi ini menyediakan **5 pilihan model** dari **4 penyedia (provider)** melalui konsep BYOK:

| Model di Aplikasi | ID Model API | Penyedia | Status Akses API | Sumber API Key |
| :--- | :--- | :--- | :---: | :--- |
| **Gemini 3.5 Flash Lite** | `gemini-3.5-flash-lite` | Google AI | **Gratis** *(Free Tier, tanpa kartu kredit)* | [aistudio.google.com/apikey](https://aistudio.google.com/apikey) |
| **OpenRouter Free** | `openrouter/free` | OpenRouter | **Gratis** *(Auto-router model gratis, tanpa kartu kredit)* | [openrouter.ai/keys](https://openrouter.ai/keys) |
| **Nemotron 3.5 (Free)** | `nvidia/nemotron-3.5-super-vl:free` | OpenRouter | **Gratis** *(Menggunakan API Key OpenRouter yang sama)* | [openrouter.ai/keys](https://openrouter.ai/keys) |
| **GPT-4o** | `gpt-4o` | OpenAI | **Berbayar** *(Wajib saldo billing API OpenAI)* | [platform.openai.com/api-keys](https://platform.openai.com/api-keys) |
| **Claude 3.5 Sonnet** | `claude-3-5-sonnet-latest` | Anthropic | **Berbayar** *(Wajib saldo billing API Anthropic)* | [console.anthropic.com/settings/keys](https://console.anthropic.com/settings/keys) |

> **Catatan Penting Mengenai Model GPT-4o & Claude 3.5 Sonnet:**
> Model **GPT-4o (OpenAI)** dan **Claude 3.5 Sonnet (Anthropic)** **bersifat berbayar** dan mengharuskan pengguna memiliki akun dengan **saldo / *billing* API aktif** di platform masing-masing (berbeda dengan langganan ChatGPT Plus / Claude Pro di web). Apabila belum memiliki API Key berbayar OpenAI atau Anthropic, aplikasi tetap dapat diuji dan digunakan sepenuhnya secara **gratis** menggunakan **Gemini 3.5 Flash Lite** (Google AI Studio) maupun **OpenRouter Free** & **Nemotron 3.5 (Free)** (OpenRouter). Integrasi SDK untuk GPT-4o dan Claude 3.5 Sonnet tetap terpasang lengkap dan langsung aktif begitu pengguna memasukkan API Key berbayar yang valid di menu **API Keys**.

### D. Arsitektur Keamanan & Penanganan Teknis
- **Enkripsi & Pembersihan Input Key:** Kunci dimasukkan menggunakan `secureTextEntry`, disimpan via `SecureStore.setItemAsync`, dan *state* input teks langsung dikosongkan setelah tersimpan.
- **Sanitasi Error (`sanitizeErrorMessage`):** Sebelum pesan kesalahan ditampilkan di dialog `Alert`, pola kunci sensitif (`sk-...`, `AIza...`, `Bearer ...`) otomatis disensor menjadi `[REDACTED]`.
- **Kompatibilitas Hermes & Vercel AI SDK v7:** Modul `src/polyfills.ts` dimuat pada baris pertama `index.ts` untuk menyediakan `TransformStream`, `TextDecoderStream`, `TextEncoderStream`, dan `structuredClone`, sementara permintaan HTTP menggunakan `expo/fetch` serta `.chat(modelId)` untuk kompatibilitas endpoint `/chat/completions` OpenRouter.
- **Normalisasi Riwayat Pesan (`normalizeMessages`):** Menggabungkan pesan berurutan dengan *role* yang sama sebelum dikirim ke API agar tidak ditolak oleh penyedia yang mewajibkan pola bergantian `user` / `assistant`.
- **Integritas Database SQLite:** Mengaktifkan `PRAGMA foreign_keys = ON` dan `PRAGMA journal_mode = WAL`, sehingga penghapusan satu *thread* otomatis menghapus seluruh pesannya (*cascade delete*).

### E. Struktur Proyek

```text
multi-model-ai/
├── App.tsx                           # Root navigasi ChatScreen, SettingsScreen, ThreadListModal, & inisialisasi SQLite
├── index.ts                          # Entry point Expo (memuat polyfills sebelum komponen utama)
├── app.json                          # Konfigurasi Expo, branding, splash screen, package Android, & plugin native
├── assets/
│   └── splash-custom.png             # Splash screen kustom tema gelap (#0f172a) dengan watermark pengembang
├── screenshots/                      # Dokumentasi 6 screenshot pengujian langsung APK Android
├── src/
│   ├── polyfills.ts                  # Polyfill Web Streams & structuredClone untuk React Native Hermes
│   ├── types/
│   │   ├── chat.ts                   # Tipe data AIProvider, Thread, dan Message
│   │   └── declarations.d.ts         # Deklarasi tipe modul polyfill
│   ├── constants/
│   │   └── models.ts                 # Daftar 5 model AI (AVAILABLE_MODELS) dan metadata 4 provider (PROVIDER_LIST)
│   ├── db/
│   │   └── database.ts               # Inisialisasi SQLite & CRUD tabel threads serta messages
│   ├── services/
│   │   ├── keyStorage.ts             # Wrapper expo-secure-store (simpan, baca, hapus, cek API Key)
│   │   └── aiClient.ts               # Router multi-model Vercel AI SDK, normalisasi pesan, & sanitasi error
│   ├── components/
│   │   ├── MarkdownMessage.tsx       # Renderer Markdown + komponen CodeBlock dengan tombol Salin
│   │   └── ThreadListModal.tsx       # Modal daftar riwayat percakapan SQLite (buat baru, pilih, hapus)
│   └── screens/
│       ├── ChatScreen.tsx            # Layar chat utama, switcher 5 model, daftar pesan, & input kirim
│       └── SettingsScreen.tsx        # Layar pengaturan API Keys (BYOK) dengan badge GRATIS & status tersimpan
├── package.json                      # Daftar dependensi dan skrip npm
├── tsconfig.json                     # Konfigurasi TypeScript (strict mode)
└── README.md                         # Dokumentasi proyek
```

---

## 3. Cara Menjalankan dan Memakai Aplikasi

### A. Install Langsung via File APK (Direkomendasikan untuk HP Android)
Anda dapat langsung memasang aplikasi di HP Android tanpa perlu Node.js, laptop, ataupun Expo Go:
1. Unduh file **`Multi-Model-AI-v1.0.0.apk`** melalui tautan berikut:
   - Link langsung: [Download `Multi-Model-AI-v1.0.0.apk`](https://github.com/adrian894399/multi-model-ai/releases/download/v1.0.0/Multi-Model-AI-v1.0.0.apk)
   - Atau melalui halaman **[Releases](https://github.com/adrian894399/multi-model-ai/releases)** pada repository GitHub ini.
2. Buka file APK di HP Android (minimal **Android 7.0 / API 24**, mendukung `arm64-v8a`, `armeabi-v7a`, dan `x86_64`).
3. Ketuk **Instal** *(aktifkan izin **Instal dari sumber tidak dikenal / Unknown sources** apabila diminta)*.
4. Buka aplikasi **Multi-Model AI • by Adrian Akbar Firdaus** langsung dari layar utama HP.

### B. Menjalankan dari Source Code (Pengembangan / Expo Go)
1. Clone repository lalu masuk ke folder proyek:
   ```bash
   git clone https://github.com/adrian894399/multi-model-ai.git
   cd multi-model-ai
   ```
2. Install seluruh dependensi:
   ```bash
   npm install
   ```
3. Jalankan server pengembangan Expo:
   - **Di HP fisik dengan Expo Go (jaringan Wi-Fi yang sama):**
     ```bash
     npx expo start
     ```
   - **Jika HP menggunakan data seluler (`4G/5G`) atau berbeda jaringan Wi-Fi:**
     ```bash
     npx expo start --tunnel
     ```
   - **Menjalankan sebagai build native Android (memerlukan Android SDK):**
     ```bash
     npx expo run:android
     ```

> **Catatan Windows PowerShell:** Apabila muncul error *Execution Policy* terkait `npm.ps1` / `npx.ps1`, gunakan perintah `npm.cmd` dan `npx.cmd`, atau jalankan melalui **Command Prompt (CMD)**.

### C. Panduan Memakai Aplikasi
1. **Menyiapkan API Key (Minimal 1 Provider):**
   - **Gratis (Direkomendasikan untuk langsung mencoba):**
     - **Google AI (Gemini 3.5 Flash Lite):** Buka [aistudio.google.com/apikey](https://aistudio.google.com/apikey) → login akun Google → klik **Create API Key** → salin key berawalan `AIza...`.
     - **OpenRouter (OpenRouter Free & Nemotron 3.5 Free):** Buka [openrouter.ai/keys](https://openrouter.ai/keys) → login → klik **Create Key** → salin key berawalan `sk-or-...` *(1 key dapat langsung digunakan untuk 2 model gratis sekaligus)*.
   - **Berbayar (Opsional, bila memiliki saldo billing API):**
     - **OpenAI (GPT-4o):** Memerlukan API Key berbayar (`sk-...`) dengan saldo aktif dari [platform.openai.com/api-keys](https://platform.openai.com/api-keys).
     - **Anthropic (Claude 3.5 Sonnet):** Memerlukan API Key berbayar (`sk-ant-...`) dengan saldo aktif dari [console.anthropic.com/settings/keys](https://console.anthropic.com/settings/keys).
2. **Menyimpan API Key di Aplikasi:**
   - Pada layar chat utama, ketuk tombol **`API Keys`** di kanan atas.
   - Tempelkan API Key pada kolom provider yang sesuai, lalu tekan **`Simpan`**. Status akan berubah menjadi badge hijau **`Tersimpan`** (terenkripsi di `expo-secure-store`).
   - Ketuk **`Kembali`** untuk masuk kembali ke layar chat.
3. **Memilih Model & Memulai Percakapan:**
   - Pilih model yang diinginkan pada deretan tombol *pill* di bawah header (misalnya **`Gemini 3.5 Flash Lite`** atau **`OpenRouter Free`**).
   - Ketik pertanyaan di kolom input bawah lalu tekan **`Kirim`**. Jika API Key untuk provider yang dipilih belum diatur, aplikasi akan menampilkan peringatan keamanan BYOK secara otomatis.
   - Jawaban AI tampil dalam format Markdown; ketuk tombol **`Salin`** di sudut kanan atas blok kode untuk menyalin potongan kode ke clipboard.
4. **Mengelola Riwayat Percakapan (SQLite Offline):**
   - Ketuk tombol **`Riwayat`** di kanan atas untuk melihat daftar percakapan yang tersimpan lokal.
   - Tekan **`+ Percakapan Baru`** untuk membuat *thread* kosong baru, ketuk judul percakapan untuk membuka kembali obrolan lama, atau ketuk **`Hapus`** untuk menghapus *thread* beserta seluruh pesannya.

---

## 4. Hasil Screenshot Aplikasi

Berikut dokumentasi lengkap hasil pengujian langsung APK **`Multi-Model-AI-v1.0.0.apk`** di perangkat Android:

| 1. Splash Screen & Branding Kustom | 2. Halaman Chat Utama & Pilihan 5 Model |
| :---: | :---: |
| <img src="./screenshots/01-splash-screen.png" alt="Splash Screen Multi-Model AI" width="250" /> | <img src="./screenshots/02-halaman-chat-awal.png" alt="Halaman Chat Utama Multi-Model AI" width="250" /> |
| *Splash screen tema gelap (`#0f172a`) bertuliskan **Multi-Model AI** (`GPT-4o • Claude • Gemini • OpenRouter`) dan watermark **CRAFTED BY Adrian Akbar Firdaus (41155050240017)**.* | *Antarmuka chat utama dengan tombol **Riwayat**, **API Keys**, watermark pengembang, serta 5 pilihan model (**GPT-4o**, **Claude 3.5 Sonnet**, **Gemini 3.5 Flash Lite**, **OpenRouter Free**, dan **Nemotron 3.5 (Free)**).* |

| 3. Pengaturan API Keys (Provider Gratis) | 4. Pengaturan API Keys (OpenAI & Anthropic Berbayar) |
| :---: | :---: |
| <img src="./screenshots/03-pengaturan-api-keys.png" alt="Pengaturan API Keys BYOK Provider Gratis" width="250" /> | <img src="./screenshots/04-api-keys-openai-claude.png" alt="Pengaturan API Keys OpenAI dan Anthropic Berbayar" width="250" /> |
| *Halaman **API Keys (BYOK)** dengan informasi enkripsi `expo-secure-store` serta kartu provider **Google AI** dan **OpenRouter** berlabel **GRATIS**.* | *Kartu pengaturan API Key untuk **OpenAI (GPT-4o)** dan **Anthropic (Claude 3.5 Sonnet)** yang ditandai jelas membutuhkan saldo **berbayar / billing API**.* |

| 5. Validasi Keamanan BYOK | 6. Riwayat Percakapan Offline (SQLite) |
| :---: | :---: |
| <img src="./screenshots/05-validasi-byok-openai.png" alt="Validasi BYOK saat API Key belum diatur" width="250" /> | <img src="./screenshots/06-riwayat-percakapan-sqlite.png" alt="Modal Riwayat Percakapan SQLite" width="250" /> |
| *Validasi otomatis ketika mengirim pesan ke model yang API Key-nya belum disimpan: pesan tersimpan lokal dan muncul peringatan **Gagal Mengirim** agar mengatur key di **API Keys**.* | *Modal **Riwayat Percakapan** dari database lokal **SQLite** menampilkan tombol **+ Percakapan Baru**, judul otomatis dari pesan pertama (`Jelaskan React Native`), waktu, dan tombol **Hapus**.* |
