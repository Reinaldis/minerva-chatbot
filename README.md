# ⛏️ MINERVA — Mining Intelligence Virtual Research Assistant

Chatbot AI berbasis **Google Gemini 2.5 Flash** yang dirancang khusus untuk profesional industri pertambangan dan energi Indonesia.

---

## 🎯 Use Case

MINERVA membantu pengguna mendapatkan analisis cepat seputar:

| Topik | Contoh Pertanyaan |
|---|---|
| **Komoditas** | HBA batubara, ICI-1 s/d ICI-5, harga nikel |
| **Regulasi** | PKP2B vs IUPK, gross split, royalti, DMO |
| **Investasi** | WACC, NPV, IRR, feasibility study |
| **Pasar / Emiten** | ADRO, ITMG, PTBA, HRUM, MDKA di IDX |
| **ESG** | Carbon credit, green mining, reklamasi |

---

## 🛠️ Tech Stack

- **Frontend**: HTML5 + CSS3 + Vanilla JavaScript
- **Backend**: Node.js + Express.js
- **AI Model**: Google Gemini 2.5 Flash (`@google/genai`)

---

## ⚙️ Konfigurasi Parameter Gemini

| Parameter | Value | Penjelasan |
|---|---|---|
| `temperature` | `0.7` | Balance antara analitis dan natural |
| `topP` | `0.9` | Nucleus sampling untuk kualitas respons |
| `topK` | `40` | Membatasi kandidat token per langkah |
| `systemInstruction` | MINERVA persona | Menetapkan keahlian dan gaya jawaban |

---

## 🚀 Cara Menjalankan (Step-by-Step)

### 1. Clone atau Download Project

```bash
git clone <your-repo-url>
cd minerva-chatbot
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Buat File `.env`

Buat file `.env` di root project (sejajar dengan `index.js`):

```
GEMINI_API_KEY=your_gemini_api_key_here
PORT=3000
```

> **Cara mendapatkan API Key**: kunjungi [https://aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)

### 4. Jalankan Server

```bash
node index.js
```

Output yang diharapkan:
```
⛏️  MINERVA Chatbot is ready!
🚀 Running on: http://localhost:3000
```

### 5. Buka di Browser

```
http://localhost:3000
```

---

## 📁 Struktur Folder

```
minerva-chatbot/
├── public/
│   ├── index.html      # Tampilan UI chatbot
│   ├── script.js       # Logic frontend (fetch ke API, conversation history)
│   └── style.css       # Styling chatbot (navy/teal/gold theme)
├── .env                # API Key — JANGAN commit ke GitHub!
├── .env.example        # Template .env (aman di-commit)
├── .gitignore          # Exclude node_modules, .env, package-lock.json
├── index.js            # Backend Express + Gemini AI integration
├── package.json        # Project dependencies
└── README.md           # Dokumentasi ini
```

---

## ✨ Fitur Utama

- ✅ **Multi-turn conversation** — chatbot mengingat konteks percakapan sebelumnya
- ✅ **System Instruction** — MINERVA dikonfigurasi sebagai spesialis pertambangan
- ✅ **Markdown rendering** — format **bold**, *italic*, dan `code` dari Gemini ditampilkan rapi
- ✅ **Suggestion chips** — 3 pertanyaan cepat untuk memulai percakapan
- ✅ **Input disabled state** — UI responsif saat menunggu respons AI
- ✅ **Error handling** — pesan error informatif di frontend dan backend

---

## 📤 Cara Upload ke GitHub

```bash
git init
git add .
git commit -m "Initial commit: MINERVA Mining Chatbot"
git branch -M main
git remote add origin https://github.com/yourusername/minerva-chatbot.git
git push -u origin main
```

---

## 📝 Lisensi

ISC — Hacktiv8 Final Project | AI Productivity and AI API Integration for Developers
