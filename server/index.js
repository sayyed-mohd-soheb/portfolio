import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import multer from 'multer';
import crypto from 'crypto';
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
const SESSION_COOKIE = 'admin_session';
const TOKEN_SECRET =
  process.env.ADMIN_TOKEN_SECRET || crypto.randomBytes(32).toString('hex');

const uploadsDir = path.join(__dirname, 'uploads');
const dataDir = path.join(__dirname, 'data');
const jsonPath = path.join(dataDir, 'portfolio.json');

fs.mkdirSync(uploadsDir, { recursive: true });
fs.mkdirSync(dataDir, { recursive: true });

app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '5mb' }));
app.use('/uploads', express.static(uploadsDir));

// Simple in-memory rate limiter for /api/admin/login (max 5 failed attempts / 15 min)
const loginAttempts = new Map();
const MAX_ATTEMPTS = 5;
const LOCK_WINDOW_MS = 15 * 60 * 1000;

function parseCookies(req) {
  const header = req.headers.cookie || '';
  const out = {};
  header.split(';').forEach((part) => {
    const idx = part.indexOf('=');
    if (idx > 0) {
      const k = part.slice(0, idx).trim();
      const v = decodeURIComponent(part.slice(idx + 1).trim());
      out[k] = v;
    }
  });
  return out;
}

function signSessionToken(payloadObj) {
  const payload = Buffer.from(JSON.stringify(payloadObj)).toString('base64url');
  const sig = crypto
    .createHmac('sha256', TOKEN_SECRET)
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

function verifySessionToken(token) {
  if (!token || !token.includes('.')) return null;
  const [payload, sig] = token.split('.');
  const expectedSig = crypto
    .createHmac('sha256', TOKEN_SECRET)
    .update(payload)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf-8'));
    if (!parsed.exp || Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

function requireAdminAuth(req, res, next) {
  const cookies = parseCookies(req);
  const session = verifySessionToken(cookies[SESSION_COOKIE]);
  if (!session || session.role !== 'admin') {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  req.adminSession = session;
  next();
}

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

app.post('/api/admin/login', (req, res) => {
  const expectedCode = process.env.ADMIN_SECRET_CODE;
  if (!expectedCode) {
    return res.status(500).json({ error: 'Admin secret code is not configured on server' });
  }

  const clientIp = req.ip || 'local';
  const now = Date.now();
  const record = loginAttempts.get(clientIp);
  if (record && record.count >= MAX_ATTEMPTS && now < record.resetAt) {
    const minsLeft = Math.ceil((record.resetAt - now) / 60000);
    return res.status(429).json({
      error: `Too many failed attempts. Try again in ${minsLeft} minute(s).`,
    });
  }

  const submitted = String(req.body?.code || '');
  const subBuf = Buffer.from(submitted);
  const expBuf = Buffer.from(expectedCode);
  const isMatch =
    subBuf.length === expBuf.length && crypto.timingSafeEqual(subBuf, expBuf);

  if (!isMatch) {
    const nextCount = record && now < record.resetAt ? record.count + 1 : 1;
    loginAttempts.set(clientIp, {
      count: nextCount,
      resetAt: record && now < record.resetAt ? record.resetAt : now + LOCK_WINDOW_MS,
    });
    return res.status(401).json({ error: 'Invalid secret code' });
  }

  loginAttempts.delete(clientIp);
  const token = signSessionToken({
    role: 'admin',
    exp: now + 12 * 60 * 60 * 1000,
  });

  res.cookie(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'strict',
    path: '/',
    maxAge: 12 * 60 * 60 * 1000,
  });
  res.json({ ok: true });
});

app.get('/api/admin/session', (req, res) => {
  const cookies = parseCookies(req);
  const session = verifySessionToken(cookies[SESSION_COOKIE]);
  if (!session || session.role !== 'admin') {
    return res.status(401).json({ authenticated: false });
  }
  res.json({ authenticated: true });
});

app.post('/api/admin/logout', (_req, res) => {
  res.clearCookie(SESSION_COOKIE, { path: '/' });
  res.json({ ok: true });
});

app.get('/api/portfolio', async (_req, res) => {
  try {
    const data = await readPortfolio();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const VALID_CHANNELS = new Set([
  'email',
  'linkedin',
  'github',
  'whatsapp',
  'instagram',
  'phone',
]);

const handleTrackClick = async (req, res) => {
  try {
    const channel = String(req.body?.channel || '').toLowerCase();
    if (!VALID_CHANNELS.has(channel)) {
      return res.status(400).json({ error: 'Invalid channel' });
    }
    const data = await readPortfolio();
    const contacted = data.contacted || {
      clicks: { email: 0, linkedin: 0, github: 0, whatsapp: 0, instagram: 0, phone: 0 },
      messages: [],
    };
    contacted.clicks = {
      email: 0,
      linkedin: 0,
      github: 0,
      whatsapp: 0,
      instagram: 0,
      phone: 0,
      ...(contacted.clicks || {}),
    };
    contacted.clicks[channel] = (contacted.clicks[channel] || 0) + 1;
    await writePortfolio({ ...data, contacted });
    res.json({ ok: true, clicks: contacted.clicks });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

app.post('/api/analytics/click', handleTrackClick);
app.post('/api/contact/click', handleTrackClick);

app.post('/api/contact', async (req, res) => {
  try {
    const name = String(req.body?.name || '').trim();
    const email = String(req.body?.email || '').trim();
    const message = String(req.body?.message || '').trim();
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required' });
    }
    const data = await readPortfolio();
    const contacted = data.contacted || {
      clicks: { email: 0, linkedin: 0, github: 0, whatsapp: 0, instagram: 0, phone: 0 },
      messages: [],
    };
    const newMessage = {
      id: `msg-${Date.now()}`,
      name,
      email,
      message,
      read: false,
      createdAt: new Date().toLocaleString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    contacted.messages = [newMessage, ...(contacted.messages || [])];
    await writePortfolio({ ...data, contacted });
    res.status(201).json({ ok: true, message: newMessage });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/admin/contacted', requireAdminAuth, async (_req, res) => {
  try {
    const data = await readPortfolio();
    const contacted = data.contacted || {
      clicks: { email: 0, linkedin: 0, github: 0, whatsapp: 0, instagram: 0, phone: 0 },
      messages: [],
    };
    res.json(contacted);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.patch('/api/admin/contacted/messages/:id', requireAdminAuth, async (req, res) => {
  try {
    const data = await readPortfolio();
    const contacted = data.contacted || { clicks: {}, messages: [] };
    contacted.messages = (contacted.messages || []).map((m) =>
      m.id === req.params.id ? { ...m, read: Boolean(req.body?.read) } : m
    );
    await writePortfolio({ ...data, contacted });
    res.json(contacted);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/admin/contacted/messages/:id', requireAdminAuth, async (req, res) => {
  try {
    const data = await readPortfolio();
    const contacted = data.contacted || { clicks: {}, messages: [] };
    contacted.messages = (contacted.messages || []).filter((m) => m.id !== req.params.id);
    await writePortfolio({ ...data, contacted });
    res.json(contacted);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/portfolio', requireAdminAuth, async (req, res) => {
  try {
    const updated = await writePortfolio(req.body);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/portfolio/reset', requireAdminAuth, async (_req, res) => {
  try {
    const reset = await writePortfolio(defaultPortfolio);
    res.json(reset);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/upload', requireAdminAuth, upload.single('file'), async (req, res) => {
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

app.delete('/api/upload/:storedName', requireAdminAuth, (req, res) => {
  try {
    const safeFile = path.basename(req.params.storedName || '');
    if (!safeFile) {
      return res.status(400).json({ error: 'Invalid filename' });
    }
    const targetPath = path.join(uploadsDir, safeFile);
    if (fs.existsSync(targetPath)) {
      fs.unlinkSync(targetPath);
    }
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Portfolio API server running on http://localhost:${PORT}`);
  });
});
