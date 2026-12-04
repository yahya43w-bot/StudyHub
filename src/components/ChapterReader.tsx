import { useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  Download,
  FileDown,
  HardDriveDownload,
  HelpCircle,
} from 'lucide-react';
import type { Chapter, Subject } from '../types.ts';
import { exportChapterPdf } from '../lib/pdfExport.ts';
import { DiagramVisuals } from './DiagramVisuals.tsx';

type SectionKey =
  | 'all'
  | 'notes'
  | 'definitions'
  | 'short'
  | 'long'
  | 'formulas'
  | 'numericals'
  | 'diagrams'
  | 'revision'
  | 'exam';

interface ChapterReaderProps {
  subject: Subject;
  chapters: Chapter[];
  activeChapter: Chapter | null;
  bookmarkedIds: number[];
  completedIds: number[];
  offlineChapterIds: number[];
  onBack: () => void;
  onSelectChapter: (chapter: Chapter) => void;
  onToggleBookmark: (chapterId: number) => void;
  onToggleComplete: (chapterId: number, completed: boolean) => void;
  onSaveOffline: (chapter: Chapter) => void;
  onPracticeMcqs: (subject: Subject, chapter: Chapter) => void;
}

const SECTION_TABS: { key: SectionKey; label: string }[] = [
  { key: 'all', label: 'All Sections' },
  { key: 'notes', label: 'Complete Notes' },
  { key: 'definitions', label: 'Definitions' },
  { key: 'formulas', label: 'Formulas' },
  { key: 'short', label: 'Short Q&A' },
  { key: 'long', label: 'Long Q&A' },
  { key: 'numericals', label: 'Numericals' },
  { key: 'diagrams', label: 'Diagrams' },
  { key: 'revision', label: 'Quick Revision' },
  { key: 'exam', label: 'Exam Focus' },
];

export function ChapterReader({
  subject,
  chapters,
  activeChapter,
  bookmarkedIds,
  completedIds,
  offlineChapterIds,
  onBack,
  onSelectChapter,
  onToggleBookmark,
  onToggleComplete,
  onSaveOffline,
  onPracticeMcqs,
}: ChapterReaderProps) {
  const [sectionFilter, setSectionFilter] = useState<SectionKey>('all');

  const show = (key: SectionKey) => sectionFilter === 'all' || sectionFilter === key;

  const isBookmarked = activeChapter ? bookmarkedIds.includes(activeChapter.id) : false;
  const isCompleted = activeChapter ? completedIds.includes(activeChapter.id) : false;
  const isOfflineSaved = activeChapter ? offlineChapterIds.includes(activeChapter.id) : false;

  return (
    <div className="space-y-6">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shrink-0"
            aria-label="Back to subjects"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="min-w-0">
            <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
              {subject.class_level} · {subject.code}
            </p>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white truncate">
              {subject.name}
            </h1>
          </div>
        </div>

        {activeChapter && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleBookmark(activeChapter.id)}
              className={`min-h-[44px] px-3.5 py-2 rounded-xl border text-xs font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                isBookmarked
                  ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
              {isBookmarked ? 'Bookmarked' : 'Bookmark'}
            </button>

            <button
              type="button"
              onClick={() => onSaveOffline(activeChapter)}
              className={`min-h-[44px] px-3.5 py-2 rounded-xl border text-xs font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                isOfflineSaved
                  ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <HardDriveDownload className="w-4 h-4" />
              {isOfflineSaved ? 'Saved Offline' : 'Save Offline'}
            </button>

            <button
              type="button"
              onClick={() => exportChapterPdf({ ...activeChapter, subject_name: subject.name, class_level: subject.class_level })}
              className="min-h-[44px] px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4" />
              Download PDF
            </button>

            {activeChapter.has_pdf_attachment && (
              <a
                href={`/api/chapters/${activeChapter.id}/pdf`}
                download
                className="min-h-[44px] px-3.5 py-2 rounded-xl border border-blue-600 text-blue-600 dark:text-blue-400 text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-blue-50 dark:hover:bg-blue-950/40 transition-colors whitespace-nowrap shrink-0"
              >
                <FileDown className="w-4 h-4" />
                Attached PDF
              </a>
            )}
          </div>
        )}
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Chapter List */}
        <aside className="lg:col-span-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-2">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 px-2 pb-1">
            Chapters ({chapters.length})
          </p>
          {chapters.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400 px-2 py-4">
              No chapters uploaded for this subject yet.
            </p>
          ) : (
            chapters.map((ch) => {
              const selected = activeChapter?.id === ch.id;
              const done = completedIds.includes(ch.id);
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => {
                    onSelectChapter(ch);
                    setSectionFilter('all');
                  }}
                  className={`w-full text-left p-3 rounded-xl border transition-colors flex items-start justify-between gap-2 ${
                    selected
                      ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/50 text-blue-900 dark:text-blue-100'
                      : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/70 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-blue-600 dark:text-blue-400 tabular-nums">
                      Chapter {ch.chapter_number}
                    </p>
                    <p className="text-sm font-semibold leading-snug mt-0.5">{ch.title}</p>
                  </div>
                  {done && <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1" />}
                </button>
              );
            })
          )}
        </aside>

        {/* Active Chapter Content */}
        <div className="lg:col-span-9 space-y-6">
          {!activeChapter ? (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center">
              <p className="text-base font-semibold text-slate-900 dark:text-white">
                Select a chapter to begin studying
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Complete curriculum notes, solved numericals, and board questions will load here.
              </p>
            </div>
          ) : (
            <>
              {/* Chapter Title & Completion Controls */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1.5 max-w-3xl">
                    <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 tabular-nums">
                      Chapter {activeChapter.chapter_number} · {subject.class_level} {subject.name}
                    </p>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white text-balance">
                      {activeChapter.title}
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {activeChapter.overview}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onToggleComplete(activeChapter.id, !isCompleted)}
                      className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 border transition-colors whitespace-nowrap ${
                        isCompleted
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      {isCompleted ? 'Completed' : 'Mark Complete'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onPracticeMcqs(subject, activeChapter)}
                      className="min-h-[44px] px-4 py-2 rounded-xl border border-blue-600 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                    >
                      <HelpCircle className="w-4 h-4" />
                      Chapter MCQs
                    </button>
                  </div>
                </div>

                {/* Section Filter Bar */}
                <div className="flex items-center gap-1.5 overflow-x-auto pt-2 pb-1">
                  {SECTION_TABS.map((tab) => (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setSectionFilter(tab.key)}
                      className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        sectionFilter === tab.key
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 1. Complete Notes */}
              {show('notes') && (
                <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    1. Chapter-Wise Complete Notes
                  </h3>
                  <div className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7 whitespace-pre-line max-w-prose">
                    {activeChapter.complete_notes}
                  </div>
                </section>
              )}

              {/* 2. Important Definitions */}
              {show('definitions') && activeChapter.definitions.length > 0 && (
                <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    2. Important Definitions
                  </h3>
                  <dl className="divide-y divide-slate-100 dark:divide-slate-800">
                    {activeChapter.definitions.map((def, idx) => (
                      <div key={idx} className="py-3 first:pt-0 last:pb-0">
                        <dt className="text-sm font-semibold text-blue-700 dark:text-blue-400">
                          {def.term}
                        </dt>
                        <dd className="text-sm text-slate-700 dark:text-slate-300 mt-1 leading-relaxed">
                          {def.definition}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </section>
              )}

              {/* 3. Important Formulas */}
              {show('formulas') && activeChapter.formulas.length > 0 && (
                <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    3. Important Formulas &amp; Rules
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {activeChapter.formulas.map((f, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-1.5"
                      >
                        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                          {f.name}
                        </p>
                        <p className="font-mono text-sm sm:text-base font-semibold text-blue-700 dark:text-blue-300 break-words">
                          {f.expression}
                        </p>
                        <p className="text-xs text-slate-600 dark:text-slate-400">{f.variables}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* 4. Diagrams */}
              {show('diagrams') && (activeChapter.diagram_url || activeChapter.diagram_svg_type || activeChapter.diagram_caption) && (
                <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    4. Important Diagram &amp; Visual Reference
                  </h3>
                  <DiagramVisuals
                    imageUrl={activeChapter.diagram_url}
                    svgType={activeChapter.diagram_svg_type}
                    caption={activeChapter.diagram_caption}
                  />
                </section>
              )}

              {/* 5. Short Questions & Answers */}
              {show('short') && activeChapter.short_questions.length > 0 && (
                <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    5. Short Questions &amp; Answers
                  </h3>
                  <div className="divide-y divide-slate-100 dark:divide-slate-800">
                    {activeChapter.short_questions.map((sq, idx) => (
                      <div key={idx} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">
                          Q{idx + 1}. {sq.question}
                          {sq.marks && (
                            <span className="ml-2 text-xs font-normal text-slate-500 dark:text-slate-400 tabular-nums">
                              ({sq.marks} Marks)
                            </span>
                          )}
                        </p>
                        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                          {sq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* 6. Long Questions & Answers */}
              {show('long') && activeChapter.long_questions.length > 0 && (
                <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    6. Long Questions &amp; Structured Solutions
                  </h3>
                  <div className="divide-y divide-slate-100 dark:divide-slate-800">
                    {activeChapter.long_questions.map((lq, idx) => (
                      <div key={idx} className="py-4 first:pt-0 last:pb-0 space-y-2">
                        <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                          Q{idx + 1}. {lq.question}
                          {lq.marks && (
                            <span className="ml-2 text-xs font-normal text-slate-500 dark:text-slate-400 tabular-nums">
                              ({lq.marks} Marks)
                            </span>
                          )}
                        </p>
                        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                          {lq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* 7. Solved Numerical Problems */}
              {show('numericals') && activeChapter.numericals.length > 0 && (
                <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    7. Solved Numerical &amp; Applied Problems
                  </h3>
                  <div className="space-y-4">
                    {activeChapter.numericals.map((num, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-2"
                      >
                        <p className="text-sm font-bold text-slate-900 dark:text-white">
                          Problem {idx + 1}: {num.title}
                        </p>
                        <p className="text-sm text-slate-700 dark:text-slate-300">{num.problem}</p>
                        <div className="grid sm:grid-cols-2 gap-2 text-xs pt-1">
                          <div>
                            <span className="font-semibold text-slate-500 dark:text-slate-400">Given: </span>
                            <span className="font-mono text-slate-800 dark:text-slate-200">{num.given}</span>
                          </div>
                          <div>
                            <span className="font-semibold text-slate-500 dark:text-slate-400">Formula: </span>
                            <span className="font-mono text-blue-700 dark:text-blue-300">{num.formula}</span>
                          </div>
                        </div>
                        <p className="text-sm text-slate-700 dark:text-slate-300 pt-1">
                          <span className="font-semibold">Solution: </span>
                          {num.solution}
                        </p>
                        <p className="text-sm font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                          Result: {num.result}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* 8. Key Points for Quick Revision */}
              {show('revision') && activeChapter.key_points.length > 0 && (
                <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    8. Key Points for Quick Revision
                  </h3>
                  <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
                    {activeChapter.key_points.map((pt, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {pt}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* 9. Exam-Focused Questions */}
              {show('exam') && activeChapter.exam_questions.length > 0 && (
                <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    9. High-Yield Exam-Focused Questions
                  </h3>
                  <ol className="space-y-2 text-sm text-slate-700 dark:text-slate-300 list-decimal pl-5">
                    {activeChapter.exam_questions.map((eq, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {eq}
                      </li>
                    ))}
                  </ol>
                </section>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
