import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import {
  SEED_ENGLISH_RESOURCES,
  SEED_PAST_PAPERS,
  SEED_STUDY_TIPS,
} from './seedAssessmentsAndEnglish.ts';
import { SEED_MCQS } from './seedMcqs.ts';
import { SEED_CHAPTERS, SEED_SUBJECTS } from './seedSubjectsAndChapters.ts';

const dataDir = path.resolve(process.cwd(), 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'studyhub.db');
export const db = new DatabaseSync(dbPath);

db.exec('PRAGMA journal_mode = WAL;');
db.exec('PRAGMA foreign_keys = ON;');

export function initDatabase(): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'student',
      class_level TEXT NOT NULL DEFAULT 'SSC-1',
      status TEXT NOT NULL DEFAULT 'active',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS admin_config (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS subjects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      class_level TEXT NOT NULL,
      name TEXT NOT NULL,
      code TEXT NOT NULL,
      icon_key TEXT NOT NULL DEFAULT 'book',
      description TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS chapters (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      subject_id INTEGER NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
      chapter_number INTEGER NOT NULL,
      title TEXT NOT NULL,
      overview TEXT NOT NULL,
      complete_notes TEXT NOT NULL,
      definitions_json TEXT NOT NULL DEFAULT '[]',
      short_questions_json TEXT NOT NULL DEFAULT '[]',
      long_questions_json TEXT NOT NULL DEFAULT '[]',
      formulas_json TEXT NOT NULL DEFAULT '[]',
      numericals_json TEXT NOT NULL DEFAULT '[]',
      key_points_json TEXT NOT NULL DEFAULT '[]',
      exam_questions_json TEXT NOT NULL DEFAULT '[]',
      diagram_url TEXT,
      diagram_caption TEXT,
      diagram_svg_type TEXT,
      pdf_attachment_name TEXT,
      pdf_attachment_data TEXT,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS mcqs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      subject_id INTEGER NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
      chapter_id INTEGER REFERENCES chapters(id) ON DELETE SET NULL,
      question TEXT NOT NULL,
      option_a TEXT NOT NULL,
      option_b TEXT NOT NULL,
      option_c TEXT NOT NULL,
      option_d TEXT NOT NULL,
      correct_index INTEGER NOT NULL,
      explanation TEXT NOT NULL,
      difficulty TEXT NOT NULL DEFAULT 'medium',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS past_papers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      class_level TEXT NOT NULL,
      subject_name TEXT NOT NULL,
      board TEXT NOT NULL,
      year INTEGER NOT NULL,
      paper_type TEXT NOT NULL,
      title TEXT NOT NULL,
      duration_minutes INTEGER NOT NULL DEFAULT 180,
      total_marks INTEGER NOT NULL DEFAULT 75,
      sections_json TEXT NOT NULL DEFAULT '[]',
      repeated_questions_json TEXT NOT NULL DEFAULT '[]',
      pdf_attachment_name TEXT,
      pdf_attachment_data TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS english_resources (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category TEXT NOT NULL,
      title TEXT NOT NULL,
      summary TEXT NOT NULL,
      sections_json TEXT NOT NULL DEFAULT '[]',
      examples_json TEXT NOT NULL DEFAULT '[]',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS study_tips (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      tip_text TEXT NOT NULL,
      category TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS user_bookmarks (
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      chapter_id INTEGER NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      PRIMARY KEY (user_id, chapter_id)
    );

    CREATE TABLE IF NOT EXISTS user_favorites (
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      subject_id INTEGER NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      PRIMARY KEY (user_id, subject_id)
    );

    CREATE TABLE IF NOT EXISTS user_progress (
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      chapter_id INTEGER NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
      completed INTEGER NOT NULL DEFAULT 0,
      last_viewed_at TEXT NOT NULL DEFAULT (datetime('now')),
      PRIMARY KEY (user_id, chapter_id)
    );

    CREATE TABLE IF NOT EXISTS quiz_attempts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      subject_id INTEGER REFERENCES subjects(id) ON DELETE SET NULL,
      chapter_id INTEGER REFERENCES chapters(id) ON DELETE SET NULL,
      mode TEXT NOT NULL,
      score INTEGER NOT NULL,
      total INTEGER NOT NULL,
      percentage REAL NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  const subjectCount = db.prepare('SELECT COUNT(*) as cnt FROM subjects').get() as { cnt: number };
  if (subjectCount.cnt === 0) {
    seedInitialCurriculum();
  }
}

function seedInitialCurriculum(): void {
  const insertSubject = db.prepare(
    `INSERT INTO subjects (class_level, name, code, icon_key, description, sort_order)
     VALUES (?, ?, ?, ?, ?, ?)`
  );

  const subjectIdMap = new Map<string, number>();

  for (const s of SEED_SUBJECTS) {
    const info = insertSubject.run(
      s.class_level,
      s.name,
      s.code,
      s.icon_key,
      s.description,
      s.sort_order
    );
    subjectIdMap.set(`${s.class_level}::${s.name}`, Number(info.lastInsertRowid));
  }

  const insertChapter = db.prepare(
    `INSERT INTO chapters (
      subject_id, chapter_number, title, overview, complete_notes,
      definitions_json, short_questions_json, long_questions_json,
      formulas_json, numericals_json, key_points_json, exam_questions_json,
      diagram_url, diagram_caption, diagram_svg_type
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );

  const chapterIdMap = new Map<string, number>();

  for (const ch of SEED_CHAPTERS) {
    const subjectId = subjectIdMap.get(`${ch.class_level}::${ch.subject_name}`);
    if (!subjectId) continue;

    const info = insertChapter.run(
      subjectId,
      ch.chapter_number,
      ch.title,
      ch.overview,
      ch.complete_notes,
      JSON.stringify(ch.definitions),
      JSON.stringify(ch.short_questions),
      JSON.stringify(ch.long_questions),
      JSON.stringify(ch.formulas),
      JSON.stringify(ch.numericals),
      JSON.stringify(ch.key_points),
      JSON.stringify(ch.exam_questions),
      ch.diagram_url ?? null,
      ch.diagram_caption ?? null,
      ch.diagram_svg_type ?? null
    );
    chapterIdMap.set(`${subjectId}::${ch.chapter_number}`, Number(info.lastInsertRowid));
  }

  const insertMcq = db.prepare(
    `INSERT INTO mcqs (
      subject_id, chapter_id, question, option_a, option_b, option_c, option_d,
      correct_index, explanation, difficulty
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );

  for (const m of SEED_MCQS) {
    const subjectId = subjectIdMap.get(`${m.class_level}::${m.subject_name}`);
    if (!subjectId) continue;
    const chapterId = m.chapter_number
      ? chapterIdMap.get(`${subjectId}::${m.chapter_number}`) ?? null
      : null;

    insertMcq.run(
      subjectId,
      chapterId,
      m.question,
      m.option_a,
      m.option_b,
      m.option_c,
      m.option_d,
      m.correct_index,
      m.explanation,
      m.difficulty
    );
  }

  const insertPaper = db.prepare(
    `INSERT INTO past_papers (
      class_level, subject_name, board, year, paper_type, title,
      duration_minutes, total_marks, sections_json, repeated_questions_json
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );

  for (const p of SEED_PAST_PAPERS) {
    insertPaper.run(
      p.class_level,
      p.subject_name,
      p.board,
      p.year,
      p.paper_type,
      p.title,
      p.duration_minutes,
      p.total_marks,
      JSON.stringify(p.sections),
      JSON.stringify(p.repeated_questions)
    );
  }

  const insertEnglish = db.prepare(
    `INSERT INTO english_resources (category, title, summary, sections_json, examples_json)
     VALUES (?, ?, ?, ?, ?)`
  );

  for (const e of SEED_ENGLISH_RESOURCES) {
    insertEnglish.run(
      e.category,
      e.title,
      e.summary,
      JSON.stringify(e.sections),
      JSON.stringify(e.examples)
    );
  }

  const insertTip = db.prepare(
    `INSERT INTO study_tips (title, tip_text, category) VALUES (?, ?, ?)`
  );

  for (const t of SEED_STUDY_TIPS) {
    insertTip.run(t.title, t.tip_text, t.category);
  }
}
