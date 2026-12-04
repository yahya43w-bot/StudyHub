import { useMemo, useState } from 'react';
import { Download, FileDown, HardDriveDownload } from 'lucide-react';
import { exportPastPaperPdf } from '../lib/pdfExport.ts';
import type { ClassLevel, PastPaper } from '../types.ts';

interface PastPapersViewProps {
  papers: PastPaper[];
  selectedPaper: PastPaper | null;
  offlinePaperIds: number[];
  onSelectPaper: (paper: PastPaper | null) => void;
  onSaveOfflinePaper: (paper: PastPaper) => void;
}

export function PastPapersView({
  papers,
  selectedPaper,
  offlinePaperIds,
  onSelectPaper,
  onSaveOfflinePaper,
}: PastPapersViewProps) {
  const [classFilter, setClassFilter] = useState<ClassLevel | 'ALL'>('ALL');
  const [typeFilter, setTypeFilter] = useState<'ALL' | 'solved' | 'unsolved' | 'model'>('ALL');

  const filtered = useMemo(() => {
    return papers.filter((p) => {
      if (classFilter !== 'ALL' && p.class_level !== classFilter) return false;
      if (typeFilter !== 'ALL' && p.paper_type !== typeFilter) return false;
      return true;
    });
  }, [papers, classFilter, typeFilter]);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Board Past Papers &amp; Model Papers
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Solved, unsolved, and model board examinations for SSC &amp; HSS along with high-frequency repeated questions.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {(['ALL', 'SSC-1', 'SSC-2', 'HSS-1', 'HSS-2'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setClassFilter(lvl)}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                classFilter === lvl
                  ? 'bg-blue-600 text-white'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              {lvl === 'ALL' ? 'All Classes' : lvl}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(['ALL', 'solved', 'unsolved', 'model'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTypeFilter(t)}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap shrink-0 ${
                typeFilter === t
                  ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {t === 'ALL' ? 'All Types' : t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Papers List */}
        <div className="lg:col-span-5 space-y-3">
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                No past papers match these filters.
              </p>
            </div>
          ) : (
            filtered.map((paper) => {
              const active = selectedPaper?.id === paper.id;
              return (
                <button
                  key={paper.id}
                  type="button"
                  onClick={() => onSelectPaper(paper)}
                  className={`w-full text-left rounded-xl border p-4 transition-colors space-y-1.5 ${
                    active
                      ? 'border-blue-600 bg-blue-50/60 dark:bg-blue-950/50'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-400'
                  }`}
                >
                  <p className="text-xs font-medium text-blue-600 dark:text-blue-400 tabular-nums">
                    {paper.class_level} · {paper.subject_name} · {paper.year} ·{' '}
                    <span className="capitalize">{paper.paper_type}</span>
                  </p>
                  <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                    {paper.title}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {paper.board} · {paper.total_marks} Marks · {paper.duration_minutes} mins
                  </p>
                </button>
              );
            })
          )}
        </div>

        {/* Selected Paper Viewer */}
        <div className="lg:col-span-7">
          {!selectedPaper ? (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center">
              <p className="text-base font-semibold text-slate-900 dark:text-white">
                Select a board paper to view questions &amp; solutions
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Includes Section A, B, C, repeated board questions, and PDF export.
              </p>
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 tabular-nums">
                    {selectedPaper.class_level} · {selectedPaper.board} · {selectedPaper.year}
                  </p>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                    {selectedPaper.title}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    Time Allowed: {selectedPaper.duration_minutes} mins · Maximum Marks: {selectedPaper.total_marks}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onSaveOfflinePaper(selectedPaper)}
                    className={`min-h-[42px] px-3.5 py-2 rounded-xl border text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap ${
                      offlinePaperIds.includes(selectedPaper.id)
                        ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    <HardDriveDownload className="w-4 h-4" />
                    {offlinePaperIds.includes(selectedPaper.id) ? 'Saved Offline' : 'Save Offline'}
                  </button>
                  <button
                    type="button"
                    onClick={() => exportPastPaperPdf(selectedPaper)}
                    className="min-h-[42px] px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <Download className="w-4 h-4" />
                    Download PDF
                  </button>
                  {selectedPaper.has_pdf_attachment && (
                    <a
                      href={`/api/past-papers/${selectedPaper.id}/pdf`}
                      download
                      className="min-h-[42px] px-3.5 py-2 rounded-xl border border-blue-600 text-blue-600 dark:text-blue-400 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
                    >
                      <FileDown className="w-4 h-4" />
                      Uploaded PDF
                    </a>
                  )}
                </div>
              </div>

              {selectedPaper.sections.map((sec, idx) => (
                <section key={idx} className="space-y-3">
                  <div>
                    <h3 className="text-base font-bold text-blue-700 dark:text-blue-400">
                      {sec.section}: {sec.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{sec.instructions}</p>
                  </div>
                  <div className="space-y-3">
                    {sec.questions.map((q, qIdx) => (
                      <div
                        key={qIdx}
                        className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-1.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-semibold text-slate-900 dark:text-white">
                            {qIdx + 1}. {q.q}
                          </p>
                          <span className="text-xs font-mono text-slate-500 dark:text-slate-400 shrink-0 tabular-nums">
                            [{q.marks}m]
                          </span>
                        </div>
                        {q.answer && (
                          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed pt-1">
                            <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                              Solution:{' '}
                            </span>
                            {q.answer}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              ))}

              {selectedPaper.repeated_questions.length > 0 && (
                <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-2">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    Important Repeated Board Questions
                  </h3>
                  <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    {selectedPaper.repeated_questions.map((rq, i) => (
                      <li key={i}>{rq}</li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
