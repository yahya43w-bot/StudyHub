import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import { createServer as createViteServer } from 'vite';
import {
  getUserFromHeader,
  hashPassword,
  isAdminClaimed,
  isEnvPasscodeConfigured,
  requireAdmin,
  requireAuth,
  signToken,
  verifyEnvAdminPasscode,
  verifyPassword,
  type AuthedRequest,
} from './server/auth.ts';
import { db, initDatabase } from './server/db.ts';
import type { ClassLevel, UserProfile } from './src/types.ts';

initDatabase();

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '8mb' }));

const VALID_CLASS_LEVELS = new Set<ClassLevel>(['SSC-1', 'SSC-2', 'HSS-1', 'HSS-2']);
const VALID_PAPER_TYPES = new Set(['solved', 'unsolved', 'model']);
const VALID_DIFFICULTIES = new Set(['easy', 'medium', 'hard']);

function parseJsonField<T>(raw: string | null | undefined, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 160;
}

function validatePdfPayload(
  name: unknown,
  data: unknown
): { valid: boolean; name: string | null; data: string | null; error?: string } {
  if (!name && !data) return { valid: true, name: null, data: null };
  if (typeof name !== 'string' || typeof data !== 'string') {
    return { valid: false, name: null, data: null, error: 'Invalid PDF file payload.' };
  }
  const cleanName = name.replace(/[^a-zA-Z0-9._\-\s]/g, '').trim().slice(0, 120);
  if (!cleanName.toLowerCase().endsWith('.pdf')) {
    return { valid: false, name: null, data: null, error: 'Only .pdf files are permitted.' };
  }
  const prefix = 'data:application/pdf;base64,';
  if (!data.startsWith(prefix)) {
    return { valid: false, name: null, data: null, error: 'PDF payload must be base64 application/pdf.' };
  }
  const base64Body = data.slice(prefix.length);
  if (base64Body.length > 7_000_000) {
    return { valid: false, name: null, data: null, error: 'PDF file must be under 5 MB.' };
  }
  const headerBytes = Buffer.from(base64Body.slice(0, 12), 'base64').toString('utf8');
  if (!headerBytes.startsWith('%PDF-')) {
    return { valid: false, name: null, data: null, error: 'Uploaded file is not a valid PDF document.' };
  }
  return { valid: true, name: cleanName, data };
}

function mapChapterRow(row: Record<string, unknown>) {
  return {
    id: Number(row.id),
    subject_id: Number(row.subject_id),
    chapter_number: Number(row.chapter_number),
    title: String(row.title),
    overview: String(row.overview),
    complete_notes: String(row.complete_notes),
    definitions: parseJsonField(row.definitions_json as string, []),
    short_questions: parseJsonField(row.short_questions_json as string, []),
    long_questions: parseJsonField(row.long_questions_json as string, []),
    formulas: parseJsonField(row.formulas_json as string, []),
    numericals: parseJsonField(row.numericals_json as string, []),
    key_points: parseJsonField(row.key_points_json as string, []),
    exam_questions: parseJsonField(row.exam_questions_json as string, []),
    diagram_url: (row.diagram_url as string | null) ?? null,
    diagram_caption: (row.diagram_caption as string | null) ?? null,
    diagram_svg_type: (row.diagram_svg_type as string | null) ?? null,
    pdf_attachment_name: (row.pdf_attachment_name as string | null) ?? null,
    has_pdf_attachment: Boolean(row.pdf_attachment_data),
    updated_at: row.updated_at ? String(row.updated_at) : undefined,
    subject_name: row.subject_name ? String(row.subject_name) : undefined,
    class_level: row.class_level ? (String(row.class_level) as ClassLevel) : undefined,
  };
}

function mapPastPaperRow(row: Record<string, unknown>) {
  return {
    id: Number(row.id),
    class_level: String(row.class_level) as ClassLevel,
    subject_name: String(row.subject_name),
    board: String(row.board),
    year: Number(row.year),
    paper_type: String(row.paper_type) as 'solved' | 'unsolved' | 'model',
    title: String(row.title),
    duration_minutes: Number(row.duration_minutes),
    total_marks: Number(row.total_marks),
    sections: parseJsonField(row.sections_json as string, []),
    repeated_questions: parseJsonField(row.repeated_questions_json as string, []),
    pdf_attachment_name: (row.pdf_attachment_name as string | null) ?? null,
    has_pdf_attachment: Boolean(row.pdf_attachment_data),
    created_at: row.created_at ? String(row.created_at) : undefined,
  };
}

// ---------- Health ----------
app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

// ---------- Authentication ----------
app.get('/api/auth/status', (req, res) => {
  const user = getUserFromHeader(req);
  res.json({
    user,
    adminClaimed: isAdminClaimed(),
    envPasscodeConfigured: isEnvPasscodeConfigured(),
  });
});

app.post('/api/auth/register', (req, res) => {
  const { name, email, password, class_level } = req.body ?? {};
  if (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 80) {
    res.status(400).json({ error: 'Name must be between 2 and 80 characters.' });
    return;
  }
  if (typeof email !== 'string' || !isValidEmail(email.trim().toLowerCase())) {
    res.status(400).json({ error: 'Please provide a valid email address.' });
    return;
  }
  if (typeof password !== 'string' || password.length < 6 || password.length > 128) {
    res.status(400).json({ error: 'Password must be at least 6 characters.' });
    return;
  }
  const level: ClassLevel = VALID_CLASS_LEVELS.has(class_level) ? class_level : 'SSC-1';
  const cleanEmail = email.trim().toLowerCase();

  const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(cleanEmail);
  if (existing) {
    res.status(409).json({ error: 'An account with this email already exists.' });
    return;
  }

  const passwordHash = hashPassword(password);
  const info = db
    .prepare(
      `INSERT INTO users (name, email, password_hash, role, class_level, status)
       VALUES (?, ?, ?, 'student', ?, 'active')`
    )
    .run(name.trim(), cleanEmail, passwordHash, level);

  const user = db
    .prepare(
      `SELECT id, name, email, role, class_level, status, created_at FROM users WHERE id = ?`
    )
    .get(Number(info.lastInsertRowid)) as unknown as UserProfile;

  const token = signToken(user.id, 'student');
  res.status(201).json({ token, user });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body ?? {};
  if (typeof email !== 'string' || typeof password !== 'string') {
    res.status(400).json({ error: 'Email and password are required.' });
    return;
  }
  const cleanEmail = email.trim().toLowerCase();
  const row = db
    .prepare(
      `SELECT id, name, email, password_hash, role, class_level, status, created_at
       FROM users WHERE email = ?`
    )
    .get(cleanEmail) as (UserProfile & { password_hash: string }) | undefined;

  if (!row || !verifyPassword(password, row.password_hash)) {
    res.status(401).json({ error: 'Invalid email or password.' });
    return;
  }
  if (row.status !== 'active') {
    res.status(403).json({ error: 'This account is suspended. Contact an administrator.' });
    return;
  }

  const user: UserProfile = {
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    class_level: row.class_level,
    status: row.status,
    created_at: row.created_at,
  };
  const token = signToken(user.id, user.role);
  res.json({ token, user });
});

// One-time atomic first-run admin setup when ADMIN_PASSCODE env is not configured
app.post('/api/auth/admin/claim', (req, res) => {
  if (isEnvPasscodeConfigured()) {
    res.status(403).json({ error: 'Server ADMIN_PASSCODE is configured. Use passcode sign-in.' });
    return;
  }
  if (isAdminClaimed()) {
    res.status(409).json({ error: 'Administrator account has already been claimed. Please sign in.' });
    return;
  }

  const { name, email, password } = req.body ?? {};
  if (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 80) {
    res.status(400).json({ error: 'Admin name must be 2–80 characters.' });
    return;
  }
  if (typeof email !== 'string' || !isValidEmail(email.trim().toLowerCase())) {
    res.status(400).json({ error: 'Valid admin email is required.' });
    return;
  }
  if (typeof password !== 'string' || password.length < 8 || password.length > 128) {
    res.status(400).json({ error: 'Admin password must be at least 8 characters.' });
    return;
  }

  const cleanEmail = email.trim().toLowerCase();
  const passwordHash = hashPassword(password);

  db.exec('BEGIN IMMEDIATE');
  try {
    const countRow = db.prepare(`SELECT COUNT(*) as cnt FROM users WHERE role = 'admin'`).get() as { cnt: number };
    if (countRow.cnt > 0) {
      db.exec('ROLLBACK');
      res.status(409).json({ error: 'Administrator account already claimed.' });
      return;
    }

    const existingUser = db.prepare('SELECT id FROM users WHERE email = ?').get(cleanEmail) as { id: number } | undefined;
    let adminId: number;
    if (existingUser) {
      db.prepare(`UPDATE users SET name = ?, password_hash = ?, role = 'admin', status = 'active' WHERE id = ?`).run(
        name.trim(),
        passwordHash,
        existingUser.id
      );
      adminId = existingUser.id;
    } else {
      const info = db
        .prepare(
          `INSERT INTO users (name, email, password_hash, role, class_level, status)
           VALUES (?, ?, ?, 'admin', 'HSS-2', 'active')`
        )
        .run(name.trim(), cleanEmail, passwordHash);
      adminId = Number(info.lastInsertRowid);
    }
    db.exec('COMMIT');

    const user = db
      .prepare(`SELECT id, name, email, role, class_level, status, created_at FROM users WHERE id = ?`)
      .get(adminId) as unknown as UserProfile;
    const token = signToken(user.id, 'admin');
    res.status(201).json({ token, user, adminClaimed: true });
  } catch (err) {
    db.exec('ROLLBACK');
    res.status(500).json({ error: 'Failed to claim administrator account.' });
  }
});

// Env-configured passcode login (when ADMIN_PASSCODE is set in Secrets/env)
app.post('/api/auth/admin/passcode', (req, res) => {
  if (!isEnvPasscodeConfigured()) {
    res.status(400).json({ error: 'ADMIN_PASSCODE is not configured on the server.' });
    return;
  }
  const { passcode } = req.body ?? {};
  if (typeof passcode !== 'string' || !verifyEnvAdminPasscode(passcode)) {
    res.status(401).json({ error: 'Invalid administrator passcode.' });
    return;
  }

  let adminUser = db
    .prepare(`SELECT id, name, email, role, class_level, status, created_at FROM users WHERE role = 'admin' LIMIT 1`)
    .get() as unknown as UserProfile | undefined;

  if (!adminUser) {
    const info = db
      .prepare(
        `INSERT INTO users (name, email, password_hash, role, class_level, status)
         VALUES ('StudyHub Admin', 'admin@studyhub.local', ?, 'admin', 'HSS-2', 'active')`
      )
      .run(hashPassword(passcode));
    adminUser = db
      .prepare(`SELECT id, name, email, role, class_level, status, created_at FROM users WHERE id = ?`)
      .get(Number(info.lastInsertRowid)) as unknown as UserProfile;
  }

  const token = signToken(adminUser.id, 'admin');
  res.json({ token, user: adminUser });
});

// ---------- Public Curriculum Endpoints ----------
app.get('/api/subjects', (req, res) => {
  const classLevel = typeof req.query.class_level === 'string' ? req.query.class_level : '';
  let rows: unknown[];
  if (VALID_CLASS_LEVELS.has(classLevel as ClassLevel)) {
    rows = db
      .prepare(
        `SELECT s.*, (SELECT COUNT(*) FROM chapters c WHERE c.subject_id = s.id) as chapters_count
         FROM subjects s WHERE s.class_level = ? ORDER BY s.sort_order ASC, s.id ASC`
      )
      .all(classLevel);
  } else {
    rows = db
      .prepare(
        `SELECT s.*, (SELECT COUNT(*) FROM chapters c WHERE c.subject_id = s.id) as chapters_count
         FROM subjects s ORDER BY s.class_level ASC, s.sort_order ASC, s.id ASC`
      )
      .all();
  }
  res.json({ subjects: rows });
});

app.get('/api/subjects/:id/chapters', (req, res) => {
  const subjectId = Number(req.params.id);
  if (!Number.isInteger(subjectId) || subjectId <= 0) {
    res.status(400).json({ error: 'Invalid subject ID.' });
    return;
  }
  const rows = db
    .prepare(
      `SELECT c.*, s.name as subject_name, s.class_level
       FROM chapters c
       JOIN subjects s ON s.id = c.subject_id
       WHERE c.subject_id = ?
       ORDER BY c.chapter_number ASC, c.id ASC`
    )
    .all(subjectId) as Record<string, unknown>[];

  res.json({ chapters: rows.map(mapChapterRow) });
});

app.get('/api/chapters/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid chapter ID.' });
    return;
  }
  const row = db
    .prepare(
      `SELECT c.*, s.name as subject_name, s.class_level
       FROM chapters c
       JOIN subjects s ON s.id = c.subject_id
       WHERE c.id = ?`
    )
    .get(id) as Record<string, unknown> | undefined;

  if (!row) {
    res.status(404).json({ error: 'Chapter not found.' });
    return;
  }
  res.json({ chapter: mapChapterRow(row) });
});

app.get('/api/chapters/:id/pdf', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid chapter ID.' });
    return;
  }
  const row = db
    .prepare('SELECT pdf_attachment_name, pdf_attachment_data FROM chapters WHERE id = ?')
    .get(id) as { pdf_attachment_name: string | null; pdf_attachment_data: string | null } | undefined;

  if (!row || !row.pdf_attachment_data) {
    res.status(404).json({ error: 'No uploaded PDF attachment for this chapter.' });
    return;
  }
  const base64 = row.pdf_attachment_data.replace(/^data:application\/pdf;base64,/, '');
  const buffer = Buffer.from(base64, 'base64');
  const filename = (row.pdf_attachment_name || 'chapter-notes.pdf').replace(/"/g, '');
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
  res.send(buffer);
});

app.get('/api/search', (req, res) => {
  const q = typeof req.query.q === 'string' ? req.query.q.trim() : '';
  if (q.length < 2) {
    res.json({ chapters: [], pastPapers: [] });
    return;
  }
  const pattern = `%${q}%`;
  const chapterRows = db
    .prepare(
      `SELECT c.*, s.name as subject_name, s.class_level
       FROM chapters c
       JOIN subjects s ON s.id = c.subject_id
       WHERE c.title LIKE ? OR c.overview LIKE ? OR c.complete_notes LIKE ? OR s.name LIKE ?
       LIMIT 24`
    )
    .all(pattern, pattern, pattern, pattern) as Record<string, unknown>[];

  const paperRows = db
    .prepare(
      `SELECT * FROM past_papers
       WHERE title LIKE ? OR subject_name LIKE ? OR board LIKE ?
       LIMIT 12`
    )
    .all(pattern, pattern, pattern) as Record<string, unknown>[];

  res.json({
    chapters: chapterRows.map(mapChapterRow),
    pastPapers: paperRows.map(mapPastPaperRow),
  });
});

app.get('/api/mcqs', (req, res) => {
  const classLevel = typeof req.query.class_level === 'string' ? req.query.class_level : '';
  const subjectId = req.query.subject_id ? Number(req.query.subject_id) : 0;
  const chapterId = req.query.chapter_id ? Number(req.query.chapter_id) : 0;
  const random = req.query.random === '1';
  const limit = Math.min(Math.max(Number(req.query.limit) || 50, 1), 100);

  const conditions: string[] = [];
  const params: (string | number)[] = [];

  if (VALID_CLASS_LEVELS.has(classLevel as ClassLevel)) {
    conditions.push('s.class_level = ?');
    params.push(classLevel);
  }
  if (Number.isInteger(subjectId) && subjectId > 0) {
    conditions.push('m.subject_id = ?');
    params.push(subjectId);
  }
  if (Number.isInteger(chapterId) && chapterId > 0) {
    conditions.push('m.chapter_id = ?');
    params.push(chapterId);
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  const orderClause = random ? 'ORDER BY RANDOM()' : 'ORDER BY m.id ASC';
  params.push(limit);

  const rows = db
    .prepare(
      `SELECT m.*, s.name as subject_name, s.class_level, c.title as chapter_title
       FROM mcqs m
       JOIN subjects s ON s.id = m.subject_id
       LEFT JOIN chapters c ON c.id = m.chapter_id
       ${whereClause}
       ${orderClause}
       LIMIT ?`
    )
    .all(...params);

  res.json({ mcqs: rows });
});

app.get('/api/past-papers', (req, res) => {
  const classLevel = typeof req.query.class_level === 'string' ? req.query.class_level : '';
  const paperType = typeof req.query.paper_type === 'string' ? req.query.paper_type : '';

  const conditions: string[] = [];
  const params: string[] = [];
  if (VALID_CLASS_LEVELS.has(classLevel as ClassLevel)) {
    conditions.push('class_level = ?');
    params.push(classLevel);
  }
  if (VALID_PAPER_TYPES.has(paperType)) {
    conditions.push('paper_type = ?');
    params.push(paperType);
  }
  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  const rows = db
    .prepare(`SELECT * FROM past_papers ${whereClause} ORDER BY year DESC, id DESC`)
    .all(...params) as Record<string, unknown>[];

  res.json({ pastPapers: rows.map(mapPastPaperRow) });
});

app.get('/api/past-papers/:id/pdf', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid paper ID.' });
    return;
  }
  const row = db
    .prepare('SELECT pdf_attachment_name, pdf_attachment_data FROM past_papers WHERE id = ?')
    .get(id) as { pdf_attachment_name: string | null; pdf_attachment_data: string | null } | undefined;

  if (!row || !row.pdf_attachment_data) {
    res.status(404).json({ error: 'No uploaded PDF attachment for this paper.' });
    return;
  }
  const base64 = row.pdf_attachment_data.replace(/^data:application\/pdf;base64,/, '');
  const buffer = Buffer.from(base64, 'base64');
  const filename = (row.pdf_attachment_name || 'past-paper.pdf').replace(/"/g, '');
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
  res.send(buffer);
});

app.get('/api/english', (req, res) => {
  const category = typeof req.query.category === 'string' ? req.query.category : '';
  const rows = category
    ? db.prepare('SELECT * FROM english_resources WHERE category = ? ORDER BY id ASC').all(category)
    : db.prepare('SELECT * FROM english_resources ORDER BY id ASC').all();

  const mapped = (rows as Record<string, unknown>[]).map((r) => ({
    id: Number(r.id),
    category: String(r.category),
    title: String(r.title),
    summary: String(r.summary),
    sections: parseJsonField(r.sections_json as string, []),
    examples: parseJsonField(r.examples_json as string, []),
  }));
  res.json({ resources: mapped });
});

app.get('/api/tips', (_req, res) => {
  const tips = db.prepare('SELECT * FROM study_tips ORDER BY id ASC').all();
  res.json({ tips });
});

// ---------- Authenticated Student State ----------
app.get('/api/user/state', requireAuth, (req: AuthedRequest, res) => {
  const userId = req.user!.id;
  const bookmarks = db
    .prepare('SELECT chapter_id FROM user_bookmarks WHERE user_id = ? ORDER BY created_at DESC')
    .all(userId) as { chapter_id: number }[];
  const favorites = db
    .prepare('SELECT subject_id FROM user_favorites WHERE user_id = ? ORDER BY created_at DESC')
    .all(userId) as { subject_id: number }[];
  const progress = db
    .prepare(
      `SELECT p.chapter_id, p.completed, p.last_viewed_at, c.title, s.name as subject_name, s.class_level, s.id as subject_id
       FROM user_progress p
       JOIN chapters c ON c.id = p.chapter_id
       JOIN subjects s ON s.id = c.subject_id
       WHERE p.user_id = ?
       ORDER BY p.last_viewed_at DESC`
    )
    .all(userId);
  const attempts = db
    .prepare(
      `SELECT q.*, s.name as subject_name
       FROM quiz_attempts q
       LEFT JOIN subjects s ON s.id = q.subject_id
       WHERE q.user_id = ?
       ORDER BY q.created_at DESC
       LIMIT 30`
    )
    .all(userId);

  res.json({
    bookmarks: bookmarks.map((b) => b.chapter_id),
    favorites: favorites.map((f) => f.subject_id),
    progress,
    attempts,
  });
});

app.post('/api/user/bookmarks/:chapterId', requireAuth, (req: AuthedRequest, res) => {
  const chapterId = Number(req.params.chapterId);
  if (!Number.isInteger(chapterId) || chapterId <= 0) {
    res.status(400).json({ error: 'Invalid chapter ID.' });
    return;
  }
  const userId = req.user!.id;
  const exists = db
    .prepare('SELECT 1 FROM user_bookmarks WHERE user_id = ? AND chapter_id = ?')
    .get(userId, chapterId);
  if (exists) {
    db.prepare('DELETE FROM user_bookmarks WHERE user_id = ? AND chapter_id = ?').run(userId, chapterId);
    res.json({ bookmarked: false });
  } else {
    db.prepare('INSERT INTO user_bookmarks (user_id, chapter_id) VALUES (?, ?)').run(userId, chapterId);
    res.json({ bookmarked: true });
  }
});

app.post('/api/user/favorites/:subjectId', requireAuth, (req: AuthedRequest, res) => {
  const subjectId = Number(req.params.subjectId);
  if (!Number.isInteger(subjectId) || subjectId <= 0) {
    res.status(400).json({ error: 'Invalid subject ID.' });
    return;
  }
  const userId = req.user!.id;
  const exists = db
    .prepare('SELECT 1 FROM user_favorites WHERE user_id = ? AND subject_id = ?')
    .get(userId, subjectId);
  if (exists) {
    db.prepare('DELETE FROM user_favorites WHERE user_id = ? AND subject_id = ?').run(userId, subjectId);
    res.json({ favorited: false });
  } else {
    db.prepare('INSERT INTO user_favorites (user_id, subject_id) VALUES (?, ?)').run(userId, subjectId);
    res.json({ favorited: true });
  }
});

app.post('/api/user/progress/:chapterId', requireAuth, (req: AuthedRequest, res) => {
  const chapterId = Number(req.params.chapterId);
  if (!Number.isInteger(chapterId) || chapterId <= 0) {
    res.status(400).json({ error: 'Invalid chapter ID.' });
    return;
  }
  const userId = req.user!.id;
  const completedFlag = req.body?.completed;
  const existing = db
    .prepare('SELECT completed FROM user_progress WHERE user_id = ? AND chapter_id = ?')
    .get(userId, chapterId) as { completed: number } | undefined;

  if (existing) {
    const nextCompleted = typeof completedFlag === 'boolean' ? (completedFlag ? 1 : 0) : existing.completed;
    db.prepare(
      `UPDATE user_progress SET completed = ?, last_viewed_at = datetime('now') WHERE user_id = ? AND chapter_id = ?`
    ).run(nextCompleted, userId, chapterId);
    res.json({ completed: Boolean(nextCompleted) });
  } else {
    const nextCompleted = completedFlag === true ? 1 : 0;
    db.prepare(
      `INSERT INTO user_progress (user_id, chapter_id, completed, last_viewed_at) VALUES (?, ?, ?, datetime('now'))`
    ).run(userId, chapterId, nextCompleted);
    res.json({ completed: Boolean(nextCompleted) });
  }
});

app.post('/api/user/quiz-attempts', requireAuth, (req: AuthedRequest, res) => {
  const { subject_id, chapter_id, mode, score, total } = req.body ?? {};
  const validMode = mode === 'chapter' || mode === 'subject' || mode === 'random' ? mode : 'random';
  const sNum = Number(score);
  const tNum = Number(total);
  if (!Number.isFinite(sNum) || !Number.isFinite(tNum) || tNum <= 0 || sNum < 0 || sNum > tNum) {
    res.status(400).json({ error: 'Invalid quiz score payload.' });
    return;
  }
  const percentage = Math.round((sNum / tNum) * 1000) / 10;
  const info = db
    .prepare(
      `INSERT INTO quiz_attempts (user_id, subject_id, chapter_id, mode, score, total, percentage)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      req.user!.id,
      subject_id ? Number(subject_id) : null,
      chapter_id ? Number(chapter_id) : null,
      validMode,
      sNum,
      tNum,
      percentage
    );
  res.status(201).json({ id: Number(info.lastInsertRowid), percentage });
});

// ---------- Admin Endpoints (Protected) ----------
app.get('/api/admin/overview', requireAdmin, (_req, res) => {
  const counts = {
    subjects: (db.prepare('SELECT COUNT(*) as c FROM subjects').get() as { c: number }).c,
    chapters: (db.prepare('SELECT COUNT(*) as c FROM chapters').get() as { c: number }).c,
    mcqs: (db.prepare('SELECT COUNT(*) as c FROM mcqs').get() as { c: number }).c,
    pastPapers: (db.prepare('SELECT COUNT(*) as c FROM past_papers').get() as { c: number }).c,
    students: (db.prepare(`SELECT COUNT(*) as c FROM users WHERE role = 'student'`).get() as { c: number }).c,
    quizAttempts: (db.prepare('SELECT COUNT(*) as c FROM quiz_attempts').get() as { c: number }).c,
  };
  res.json({ counts });
});

app.post('/api/admin/subjects', requireAdmin, (req, res) => {
  const { class_level, name, code, icon_key, description, sort_order } = req.body ?? {};
  if (!VALID_CLASS_LEVELS.has(class_level)) {
    res.status(400).json({ error: 'Invalid class level.' });
    return;
  }
  if (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 80) {
    res.status(400).json({ error: 'Subject name must be 2–80 characters.' });
    return;
  }
  const cleanCode = typeof code === 'string' && code.trim() ? code.trim().slice(0, 20) : 'SUB-1';
  const cleanIcon = typeof icon_key === 'string' && icon_key.trim() ? icon_key.trim().slice(0, 30) : 'book';
  const cleanDesc = typeof description === 'string' && description.trim() ? description.trim().slice(0, 300) : 'Curriculum subject notes and resources.';
  const order = Number.isFinite(Number(sort_order)) ? Number(sort_order) : 12;

  const info = db
    .prepare(
      `INSERT INTO subjects (class_level, name, code, icon_key, description, sort_order)
       VALUES (?, ?, ?, ?, ?, ?)`
    )
    .run(class_level, name.trim(), cleanCode, cleanIcon, cleanDesc, order);

  const subject = db
    .prepare(`SELECT *, 0 as chapters_count FROM subjects WHERE id = ?`)
    .get(Number(info.lastInsertRowid));
  res.status(201).json({ subject });
});

app.put('/api/admin/subjects/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid subject ID.' });
    return;
  }
  const { class_level, name, code, icon_key, description, sort_order } = req.body ?? {};
  if (!VALID_CLASS_LEVELS.has(class_level)) {
    res.status(400).json({ error: 'Invalid class level.' });
    return;
  }
  if (typeof name !== 'string' || name.trim().length < 2) {
    res.status(400).json({ error: 'Valid subject name required.' });
    return;
  }
  db.prepare(
    `UPDATE subjects SET class_level = ?, name = ?, code = ?, icon_key = ?, description = ?, sort_order = ? WHERE id = ?`
  ).run(
    class_level,
    name.trim().slice(0, 80),
    String(code || 'SUB').trim().slice(0, 20),
    String(icon_key || 'book').trim().slice(0, 30),
    String(description || '').trim().slice(0, 300),
    Number(sort_order) || 1,
    id
  );
  const subject = db
    .prepare(`SELECT s.*, (SELECT COUNT(*) FROM chapters c WHERE c.subject_id = s.id) as chapters_count FROM subjects s WHERE s.id = ?`)
    .get(id);
  res.json({ subject });
});

app.delete('/api/admin/subjects/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid subject ID.' });
    return;
  }
  db.prepare('DELETE FROM subjects WHERE id = ?').run(id);
  res.json({ deleted: true });
});

app.post('/api/admin/chapters', requireAdmin, (req, res) => {
  const {
    subject_id,
    chapter_number,
    title,
    overview,
    complete_notes,
    definitions,
    short_questions,
    long_questions,
    formulas,
    numericals,
    key_points,
    exam_questions,
    diagram_caption,
    pdf_attachment_name,
    pdf_attachment_data,
  } = req.body ?? {};

  const sid = Number(subject_id);
  if (!Number.isInteger(sid) || sid <= 0) {
    res.status(400).json({ error: 'Valid subject is required.' });
    return;
  }
  if (typeof title !== 'string' || title.trim().length < 2) {
    res.status(400).json({ error: 'Chapter title is required.' });
    return;
  }
  const pdfCheck = validatePdfPayload(pdf_attachment_name, pdf_attachment_data);
  if (!pdfCheck.valid) {
    res.status(400).json({ error: pdfCheck.error });
    return;
  }

  const info = db
    .prepare(
      `INSERT INTO chapters (
        subject_id, chapter_number, title, overview, complete_notes,
        definitions_json, short_questions_json, long_questions_json,
        formulas_json, numericals_json, key_points_json, exam_questions_json,
        diagram_caption, pdf_attachment_name, pdf_attachment_data
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      sid,
      Number(chapter_number) || 1,
      title.trim().slice(0, 140),
      String(overview || '').trim().slice(0, 600),
      String(complete_notes || '').trim(),
      JSON.stringify(Array.isArray(definitions) ? definitions : []),
      JSON.stringify(Array.isArray(short_questions) ? short_questions : []),
      JSON.stringify(Array.isArray(long_questions) ? long_questions : []),
      JSON.stringify(Array.isArray(formulas) ? formulas : []),
      JSON.stringify(Array.isArray(numericals) ? numericals : []),
      JSON.stringify(Array.isArray(key_points) ? key_points : []),
      JSON.stringify(Array.isArray(exam_questions) ? exam_questions : []),
      typeof diagram_caption === 'string' ? diagram_caption.trim().slice(0, 200) : null,
      pdfCheck.name,
      pdfCheck.data
    );

  const row = db
    .prepare(
      `SELECT c.*, s.name as subject_name, s.class_level
       FROM chapters c JOIN subjects s ON s.id = c.subject_id WHERE c.id = ?`
    )
    .get(Number(info.lastInsertRowid)) as Record<string, unknown>;
  res.status(201).json({ chapter: mapChapterRow(row) });
});

app.put('/api/admin/chapters/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid chapter ID.' });
    return;
  }
  const existing = db.prepare('SELECT * FROM chapters WHERE id = ?').get(id) as Record<string, unknown> | undefined;
  if (!existing) {
    res.status(404).json({ error: 'Chapter not found.' });
    return;
  }

  const {
    chapter_number,
    title,
    overview,
    complete_notes,
    definitions,
    short_questions,
    long_questions,
    formulas,
    numericals,
    key_points,
    exam_questions,
    pdf_attachment_name,
    pdf_attachment_data,
  } = req.body ?? {};

  const pdfCheck =
    pdf_attachment_data !== undefined
      ? validatePdfPayload(pdf_attachment_name, pdf_attachment_data)
      : {
          valid: true,
          name: (existing.pdf_attachment_name as string | null) ?? null,
          data: (existing.pdf_attachment_data as string | null) ?? null,
        };

  if (!pdfCheck.valid) {
    res.status(400).json({ error: pdfCheck.error });
    return;
  }

  db.prepare(
    `UPDATE chapters SET
      chapter_number = ?, title = ?, overview = ?, complete_notes = ?,
      definitions_json = ?, short_questions_json = ?, long_questions_json = ?,
      formulas_json = ?, numericals_json = ?, key_points_json = ?, exam_questions_json = ?,
      pdf_attachment_name = ?, pdf_attachment_data = ?, updated_at = datetime('now')
     WHERE id = ?`
  ).run(
    Number(chapter_number) || Number(existing.chapter_number),
    typeof title === 'string' && title.trim() ? title.trim().slice(0, 140) : String(existing.title),
    typeof overview === 'string' ? overview.trim().slice(0, 600) : String(existing.overview),
    typeof complete_notes === 'string' ? complete_notes.trim() : String(existing.complete_notes),
    Array.isArray(definitions) ? JSON.stringify(definitions) : String(existing.definitions_json),
    Array.isArray(short_questions) ? JSON.stringify(short_questions) : String(existing.short_questions_json),
    Array.isArray(long_questions) ? JSON.stringify(long_questions) : String(existing.long_questions_json),
    Array.isArray(formulas) ? JSON.stringify(formulas) : String(existing.formulas_json),
    Array.isArray(numericals) ? JSON.stringify(numericals) : String(existing.numericals_json),
    Array.isArray(key_points) ? JSON.stringify(key_points) : String(existing.key_points_json),
    Array.isArray(exam_questions) ? JSON.stringify(exam_questions) : String(existing.exam_questions_json),
    pdfCheck.name,
    pdfCheck.data,
    id
  );

  const updated = db
    .prepare(
      `SELECT c.*, s.name as subject_name, s.class_level
       FROM chapters c JOIN subjects s ON s.id = c.subject_id WHERE c.id = ?`
    )
    .get(id) as Record<string, unknown>;
  res.json({ chapter: mapChapterRow(updated) });
});

app.delete('/api/admin/chapters/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid chapter ID.' });
    return;
  }
  db.prepare('DELETE FROM chapters WHERE id = ?').run(id);
  res.json({ deleted: true });
});

app.post('/api/admin/mcqs', requireAdmin, (req, res) => {
  const {
    subject_id,
    chapter_id,
    question,
    option_a,
    option_b,
    option_c,
    option_d,
    correct_index,
    explanation,
    difficulty,
  } = req.body ?? {};

  const sid = Number(subject_id);
  const cIdx = Number(correct_index);
  if (!Number.isInteger(sid) || sid <= 0) {
    res.status(400).json({ error: 'Valid subject is required.' });
    return;
  }
  if (
    typeof question !== 'string' ||
    !question.trim() ||
    typeof option_a !== 'string' ||
    typeof option_b !== 'string' ||
    typeof option_c !== 'string' ||
    typeof option_d !== 'string'
  ) {
    res.status(400).json({ error: 'Question and all four options are required.' });
    return;
  }
  if (!Number.isInteger(cIdx) || cIdx < 0 || cIdx > 3) {
    res.status(400).json({ error: 'Correct option index must be between 0 and 3.' });
    return;
  }
  const diff = VALID_DIFFICULTIES.has(difficulty) ? difficulty : 'medium';
  const cid = chapter_id ? Number(chapter_id) : null;

  const info = db
    .prepare(
      `INSERT INTO mcqs (subject_id, chapter_id, question, option_a, option_b, option_c, option_d, correct_index, explanation, difficulty)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      sid,
      cid,
      question.trim(),
      option_a.trim(),
      option_b.trim(),
      option_c.trim(),
      option_d.trim(),
      cIdx,
      String(explanation || 'Verified curriculum answer.').trim(),
      diff
    );
  const mcq = db
    .prepare(
      `SELECT m.*, s.name as subject_name, s.class_level
       FROM mcqs m JOIN subjects s ON s.id = m.subject_id WHERE m.id = ?`
    )
    .get(Number(info.lastInsertRowid));
  res.status(201).json({ mcq });
});

app.delete('/api/admin/mcqs/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid MCQ ID.' });
    return;
  }
  db.prepare('DELETE FROM mcqs WHERE id = ?').run(id);
  res.json({ deleted: true });
});

app.post('/api/admin/past-papers', requireAdmin, (req, res) => {
  const {
    class_level,
    subject_name,
    board,
    year,
    paper_type,
    title,
    duration_minutes,
    total_marks,
    sections,
    repeated_questions,
    pdf_attachment_name,
    pdf_attachment_data,
  } = req.body ?? {};

  if (!VALID_CLASS_LEVELS.has(class_level)) {
    res.status(400).json({ error: 'Valid class level is required.' });
    return;
  }
  if (typeof title !== 'string' || title.trim().length < 3) {
    res.status(400).json({ error: 'Paper title is required.' });
    return;
  }
  const pdfCheck = validatePdfPayload(pdf_attachment_name, pdf_attachment_data);
  if (!pdfCheck.valid) {
    res.status(400).json({ error: pdfCheck.error });
    return;
  }

  const pType = VALID_PAPER_TYPES.has(paper_type) ? paper_type : 'solved';
  const info = db
    .prepare(
      `INSERT INTO past_papers (
        class_level, subject_name, board, year, paper_type, title,
        duration_minutes, total_marks, sections_json, repeated_questions_json,
        pdf_attachment_name, pdf_attachment_data
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      class_level,
      String(subject_name || 'General').trim().slice(0, 80),
      String(board || 'Federal Board (FBISE)').trim().slice(0, 80),
      Number(year) || 2025,
      pType,
      title.trim().slice(0, 140),
      Number(duration_minutes) || 180,
      Number(total_marks) || 75,
      JSON.stringify(Array.isArray(sections) ? sections : []),
      JSON.stringify(Array.isArray(repeated_questions) ? repeated_questions : []),
      pdfCheck.name,
      pdfCheck.data
    );
  const row = db.prepare('SELECT * FROM past_papers WHERE id = ?').get(Number(info.lastInsertRowid)) as Record<
    string,
    unknown
  >;
  res.status(201).json({ pastPaper: mapPastPaperRow(row) });
});

app.delete('/api/admin/past-papers/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid paper ID.' });
    return;
  }
  db.prepare('DELETE FROM past_papers WHERE id = ?').run(id);
  res.json({ deleted: true });
});

app.get('/api/admin/students', requireAdmin, (_req, res) => {
  const students = db
    .prepare(
      `SELECT u.id, u.name, u.email, u.role, u.class_level, u.status, u.created_at,
        (SELECT COUNT(*) FROM quiz_attempts q WHERE q.user_id = u.id) as quiz_count,
        (SELECT COUNT(*) FROM user_progress p WHERE p.user_id = u.id AND p.completed = 1) as completed_chapters
       FROM users u
       ORDER BY u.role ASC, u.created_at DESC`
    )
    .all();
  res.json({ students });
});

app.patch('/api/admin/students/:id', requireAdmin, (req: AuthedRequest, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid user ID.' });
    return;
  }
  if (id === req.user!.id && req.body?.status === 'suspended') {
    res.status(400).json({ error: 'You cannot suspend your own active admin session.' });
    return;
  }
  const { status, class_level } = req.body ?? {};
  const existing = db.prepare('SELECT status, class_level FROM users WHERE id = ?').get(id) as
    | { status: string; class_level: string }
    | undefined;
  if (!existing) {
    res.status(404).json({ error: 'User not found.' });
    return;
  }
  const nextStatus = status === 'active' || status === 'suspended' ? status : existing.status;
  const nextLevel = VALID_CLASS_LEVELS.has(class_level) ? class_level : existing.class_level;
  db.prepare('UPDATE users SET status = ?, class_level = ? WHERE id = ?').run(nextStatus, nextLevel, id);
  res.json({ updated: true, status: nextStatus, class_level: nextLevel });
});

app.delete('/api/admin/students/:id', requireAdmin, (req: AuthedRequest, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid user ID.' });
    return;
  }
  if (id === req.user!.id) {
    res.status(400).json({ error: 'You cannot delete your own active admin account.' });
    return;
  }
  db.prepare('DELETE FROM users WHERE id = ?').run(id);
  res.json({ deleted: true });
});

// ---------- Vite / Production Static Mounting ----------
async function startServer() {
  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Production build missing. Run npm run build.');
      }
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`StudyHub server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
