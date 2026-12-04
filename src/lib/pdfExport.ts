import { jsPDF } from 'jspdf';
import type { Chapter, PastPaper } from '../types.ts';

const OFFLINE_CHAPTERS_KEY = 'studyhub_offline_chapters_v1';
const OFFLINE_PAPERS_KEY = 'studyhub_offline_papers_v1';

export function exportChapterPdf(chapter: Chapter): void {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 44;
  const maxWidth = pageWidth - margin * 2;
  let y = 52;

  const ensureSpace = (needed = 36) => {
    if (y + needed > pageHeight - 48) {
      doc.addPage();
      y = 52;
    }
  };

  const addHeading = (text: string) => {
    ensureSpace(44);
    y += 10;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(29, 78, 216);
    doc.text(text, margin, y);
    y += 6;
    doc.setDrawColor(219, 234, 254);
    doc.line(margin, y, pageWidth - margin, y);
    y += 14;
  };

  const addParagraph = (text: string, boldPrefix?: string) => {
    doc.setFontSize(10);
    doc.setTextColor(30, 41, 59);
    const fullText = boldPrefix ? `${boldPrefix} ${text}` : text;
    const lines = doc.splitTextToSize(fullText, maxWidth) as string[];
    for (const line of lines) {
      ensureSpace(18);
      doc.setFont('helvetica', 'normal');
      doc.text(line, margin, y);
      y += 14;
    }
    y += 4;
  };

  // Document Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(15, 23, 42);
  doc.text(`StudyHub — ${chapter.class_level || ''} ${chapter.subject_name || ''}`.trim(), margin, y);
  y += 20;

  doc.setFontSize(13);
  doc.setTextColor(37, 99, 235);
  const titleLines = doc.splitTextToSize(
    `Chapter ${chapter.chapter_number}: ${chapter.title}`,
    maxWidth
  ) as string[];
  for (const line of titleLines) {
    doc.text(line, margin, y);
    y += 17;
  }

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(71, 85, 105);
  addParagraph(chapter.overview);

  addHeading('1. Complete Study Notes');
  addParagraph(chapter.complete_notes);

  if (chapter.definitions.length > 0) {
    addHeading('2. Important Definitions');
    chapter.definitions.forEach((d) => addParagraph(d.definition, `${d.term}:`));
  }

  if (chapter.formulas.length > 0) {
    addHeading('3. Important Formulas & Equations');
    chapter.formulas.forEach((f) =>
      addParagraph(`${f.expression} (${f.variables})`, `${f.name}:`)
    );
  }

  if (chapter.short_questions.length > 0) {
    addHeading('4. Short Questions & Answers');
    chapter.short_questions.forEach((sq, i) => {
      addParagraph(sq.question, `Q${i + 1}.`);
      addParagraph(sq.answer, 'Ans:');
    });
  }

  if (chapter.long_questions.length > 0) {
    addHeading('5. Long Questions & Answers');
    chapter.long_questions.forEach((lq, i) => {
      addParagraph(lq.question, `Q${i + 1}.`);
      addParagraph(lq.answer, 'Solution:');
    });
  }

  if (chapter.numericals.length > 0) {
    addHeading('6. Solved Numerical Problems');
    chapter.numericals.forEach((n, i) => {
      addParagraph(`${n.title} — ${n.problem}`, `Problem ${i + 1}:`);
      addParagraph(`Given: ${n.given} | Formula: ${n.formula}`);
      addParagraph(`${n.solution} (Result: ${n.result})`, 'Answer:');
    });
  }

  if (chapter.key_points.length > 0) {
    addHeading('7. Key Points for Quick Revision');
    chapter.key_points.forEach((kp) => addParagraph(`• ${kp}`));
  }

  if (chapter.exam_questions.length > 0) {
    addHeading('8. Exam-Focused Questions');
    chapter.exam_questions.forEach((eq, i) => addParagraph(`${i + 1}. ${eq}`));
  }

  const safeTitle = chapter.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 48);
  doc.save(`StudyHub-Ch${chapter.chapter_number}-${safeTitle}.pdf`);
}

export function exportPastPaperPdf(paper: PastPaper): void {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 44;
  const maxWidth = pageWidth - margin * 2;
  let y = 52;

  const ensureSpace = (needed = 30) => {
    if (y + needed > pageHeight - 48) {
      doc.addPage();
      y = 52;
    }
  };

  const addLine = (text: string, bold = false, size = 10, color: [number, number, number] = [30, 41, 59]) => {
    doc.setFont('helvetica', bold ? 'bold' : 'normal');
    doc.setFontSize(size);
    doc.setTextColor(color[0], color[1], color[2]);
    const lines = doc.splitTextToSize(text, maxWidth) as string[];
    for (const line of lines) {
      ensureSpace(18);
      doc.text(line, margin, y);
      y += size + 4;
    }
    y += 4;
  };

  addLine(`StudyHub Past Paper — ${paper.class_level} ${paper.subject_name}`, true, 15, [15, 23, 42]);
  addLine(paper.title, true, 12, [29, 78, 216]);
  addLine(
    `${paper.board} · Year ${paper.year} · Time: ${paper.duration_minutes} mins · Total Marks: ${paper.total_marks}`,
    false,
    10,
    [71, 85, 105]
  );
  y += 8;

  for (const sec of paper.sections) {
    ensureSpace(36);
    addLine(`${sec.section}: ${sec.title}`, true, 12, [29, 78, 216]);
    addLine(sec.instructions, false, 9, [100, 116, 139]);
    sec.questions.forEach((q, idx) => {
      addLine(`${idx + 1}. ${q.q} [${q.marks} Marks]`, true, 10);
      if (q.answer) {
        addLine(`Answer: ${q.answer}`, false, 10, [51, 65, 85]);
      }
    });
    y += 6;
  }

  if (paper.repeated_questions.length > 0) {
    addLine('Important Repeated Board Questions', true, 12, [29, 78, 216]);
    paper.repeated_questions.forEach((rq) => addLine(`• ${rq}`, false, 10));
  }

  const safeTitle = paper.subject_name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  doc.save(`StudyHub-${paper.class_level}-${safeTitle}-${paper.year}.pdf`);
}

export function getOfflineChapters(): Chapter[] {
  try {
    const raw = localStorage.getItem(OFFLINE_CHAPTERS_KEY);
    return raw ? (JSON.parse(raw) as Chapter[]) : [];
  } catch {
    return [];
  }
}

export function saveOfflineChapter(chapter: Chapter): Chapter[] {
  const existing = getOfflineChapters().filter((c) => c.id !== chapter.id);
  const next = [chapter, ...existing];
  localStorage.setItem(OFFLINE_CHAPTERS_KEY, JSON.stringify(next));
  return next;
}

export function removeOfflineChapter(chapterId: number): Chapter[] {
  const next = getOfflineChapters().filter((c) => c.id !== chapterId);
  localStorage.setItem(OFFLINE_CHAPTERS_KEY, JSON.stringify(next));
  return next;
}

export function getOfflinePapers(): PastPaper[] {
  try {
    const raw = localStorage.getItem(OFFLINE_PAPERS_KEY);
    return raw ? (JSON.parse(raw) as PastPaper[]) : [];
  } catch {
    return [];
  }
}

export function saveOfflinePaper(paper: PastPaper): PastPaper[] {
  const existing = getOfflinePapers().filter((p) => p.id !== paper.id);
  const next = [paper, ...existing];
  localStorage.setItem(OFFLINE_PAPERS_KEY, JSON.stringify(next));
  return next;
}

export function removeOfflinePaper(paperId: number): PastPaper[] {
  const next = getOfflinePapers().filter((p) => p.id !== paperId);
  localStorage.setItem(OFFLINE_PAPERS_KEY, JSON.stringify(next));
  return next;
}
