import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import multer from 'multer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import Portfolio from './models/Portfolio.js';
import { defaultPortfolio } from './defaultPortfolio.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

const uploadsDir = path.join(__dirname, 'uploads');
const dataDir = path.join(__dirname, 'data');
const jsonPath = path.join(dataDir, 'portfolio.json');

fs.mkdirSync(uploadsDir, { recursive: true });
fs.mkdirSync(dataDir, { recursive: true });

app.use(cors());
app.use(express.json({ limit: '5mb' }));
app.use('/uploads', express.static(uploadsDir));

let useMongo = false;

async function connectDB() {
  if (!process.env.MONGO_URI) {
    console.log('MONGO_URI not set — using local JSON storage at server/data/portfolio.json');
    if (!fs.existsSync(jsonPath)) {
      fs.writeFileSync(jsonPath, JSON.stringify(defaultPortfolio, null, 2), 'utf-8');
    }
    return;
  }

  try {
    await mongoose.connect(process.env.MONGO_URI);
    useMongo = true;
    console.log('Connected to MongoDB');
  } catch (err) {
    console.error('MongoDB connection failed, falling back to local JSON:', err.message);
    if (!fs.existsSync(jsonPath)) {
      fs.writeFileSync(jsonPath, JSON.stringify(defaultPortfolio, null, 2), 'utf-8');
    }
  }
}

async function readPortfolio() {
  if (useMongo) {
    let doc = await Portfolio.findOne({ key: 'main' });
    if (!doc) {
      doc = await Portfolio.create({ key: 'main', data: defaultPortfolio });
    }
    return doc.data;
  }
  const raw = fs.readFileSync(jsonPath, 'utf-8');
  return JSON.parse(raw);
}

async function writePortfolio(newData) {
  if (useMongo) {
    const doc = await Portfolio.findOneAndUpdate(
      { key: 'main' },
      { data: newData },
      { upsert: true, new: true }
    );
    return doc.data;
  }
  fs.writeFileSync(jsonPath, JSON.stringify(newData, null, 2), 'utf-8');
  return newData;
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadsDir),
  filename: (_req, file, cb) => {
    const safeName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_');
    cb(null, `${Date.now()}-${safeName}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
});

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, storage: useMongo ? 'mongodb' : 'json' });
});

app.get('/api/portfolio', async (_req, res) => {
  try {
    const data = await readPortfolio();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/portfolio', async (req, res) => {
  try {
    const updated = await writePortfolio(req.body);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/portfolio/reset', async (_req, res) => {
  try {
    const reset = await writePortfolio(defaultPortfolio);
    res.json(reset);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/upload', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }
    const fileUrl = `/uploads/${req.file.filename}`;
    const sizeKB = `${Math.max(1, Math.round(req.file.size / 1024))} KB`;
    res.json({
      url: fileUrl,
      filename: req.file.originalname,
      storedName: req.file.filename,
      size: sizeKB,
      mimetype: req.file.mimetype,
      uploadedAt: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Portfolio API server running on http://localhost:${PORT}`);
  });
});
