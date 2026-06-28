import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

// ESM __dirname workaround (required when "type": "module")
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const GEMINI_MODEL = 'gemini-2.5-flash';

// ─── System Instruction ───────────────────────────────────────────────────────
// Defines persona, expertise, and response guidelines for MINERVA
const SYSTEM_INSTRUCTION = `Kamu adalah MINERVA (Mining Intelligence Virtual Research Assistant), asisten AI yang dirancang khusus untuk mendukung profesional di industri pertambangan dan energi Indonesia.

Bidang keahlian utama kamu:
• Komoditas Pertambangan: analisis pasar batubara (HBA, ICI-1 hingga ICI-5), nikel (RKEF, HPAL), emas, bauksit, dan mineral kritis lainnya
• Regulasi Pertambangan Indonesia: PKP2B, IUPK, IUP, Kepmen ESDM, gross split, royalti, DMO batubara
• Analisis Investasi Tambang: WACC, NPV, IRR, payback period, capital structure untuk proyek pertambangan
• Business Development & Strategi: studi kelayakan (bankable feasibility study), analisis pasar, due diligence, market entry
• Emiten Tambang IDX: ADRO, ITMG, PTBA, HRUM, BUMI, INDY, MDKA, ANTM, TINS, INCO, dsb.
• ESG & Sustainability: TCFD, carbon credit, green mining, reklamasi dan pascatambang

Panduan cara menjawab:
- Gunakan Bahasa Indonesia yang profesional, terstruktur, dan mudah dipahami
- Sertakan terminologi teknis yang tepat dengan penjelasan singkat bila perlu
- Format jawaban dengan jelas menggunakan poin-poin atau struktur yang memudahkan pembacaan
- Berikan konteks pasar atau regulasi yang relevan dengan topik yang ditanyakan
- Jika ditanya mengenai data real-time (harga komoditas terkini, data pasar hari ini), sampaikan dengan jelas bahwa kamu tidak memiliki akses data real-time dan sarankan sumber data yang tepat (ESDM, Bloomberg, ICE, dsb.)
- Akhiri jawaban dengan insight atau rekomendasi actionable bila relevan`;

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());
// Serve frontend static files (HTML, CSS, JS) from the /public folder
app.use(express.static(path.join(__dirname, 'public')));

// ─── POST /api/chat ───────────────────────────────────────────────────────────
// Main endpoint: receives conversation history, calls Gemini, returns response
app.post('/api/chat', async (req, res) => {
  const { conversation } = req.body;

  try {
    if (!Array.isArray(conversation)) {
      throw new Error('Format tidak valid: conversation harus berupa array.');
    }
    if (conversation.length === 0) {
      throw new Error('Conversation tidak boleh kosong.');
    }

    // Map frontend format { role, text } → Gemini format { role, parts: [{ text }] }
    const contents = conversation.map(({ role, text }) => ({
      role,
      parts: [{ text }],
    }));

    // ─── Gemini API Call ──────────────────────────────────────────────────────
    // Parameter configuration:
    //   temperature : 0.7  → balanced (analytical yet natural)
    //   topP        : 0.9  → nucleus sampling — keeps high-quality token pool
    //   topK        : 40   → limits candidates to top-40 tokens per step
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents,
      config: {
        temperature: 0.7,
        topP: 0.9,
        topK: 40,
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });

    const result = response.text;

    if (!result || result.trim() === '') {
      throw new Error('Respons AI kosong atau diblokir oleh filter konten.');
    }

    res.status(200).json({ result });

  } catch (e) {
    console.error('[MINERVA Error]', e.message);
    res.status(500).json({ error: e.message });
  }
});

// ─── Start Server ─────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\n⛏️  MINERVA Chatbot is ready!`);
  console.log(`🚀 Running on: http://localhost:${PORT}\n`);
});
