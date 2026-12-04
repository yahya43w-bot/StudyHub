import { ArrowLeft, BookOpen, CheckCircle2, FileText, HelpCircle, Languages } from 'lucide-react';

interface AboutDeveloperViewProps {
  subjectsCount: number;
  pastPapersCount: number;
  onNavigateTab: (tab: 'dashboard' | 'subjects' | 'mcqs' | 'papers' | 'english') => void;
}

export function AboutDeveloperView({
  subjectsCount,
  pastPapersCount,
  onNavigateTab,
}: AboutDeveloperViewProps) {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onNavigateTab('dashboard')}
          className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shrink-0"
          aria-label="Back to dashboard"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
            About the Developer
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            StudyHub – SSC &amp; HSS Notes
          </h1>
        </div>
      </div>

      {/* Primary Developer Attribution Card */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div
            aria-hidden="true"
            className="w-16 h-16 rounded-2xl bg-blue-600 text-white font-display text-xl font-bold flex items-center justify-center shrink-0"
          >
            YA
          </div>
          <div className="space-y-1">
            <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
              Platform Creator &amp; Lead Developer
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Created &amp; Developed By: Yahya Ahmad
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              StudyHub – SSC &amp; HSS Notes · Educational Platform
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Purpose &amp; Mission
          </h3>
          <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed max-w-prose">
            &ldquo;This application is designed to help SSC and HSS students access important notes, study materials, MCQs, past papers, and examination preparation resources in one place.&rdquo;
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 pt-2">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-1.5">
            <p className="text-sm font-semibold text-slate-900 dark:text-white inline-flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              Structured Curriculum Coverage
            </p>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed tabular-nums">
              {subjectsCount} subjects organized across SSC Part 1, SSC Part 2, HSS Part 1, and HSS Part 2 with chapter-wise notes, formulas, and solved numericals.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-1.5">
            <p className="text-sm font-semibold text-slate-900 dark:text-white inline-flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              Interactive Assessment &amp; Past Papers
            </p>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed tabular-nums">
              Chapter-wise and mixed MCQ practice tests with instant explanations, paired with {pastPapersCount} solved, unsolved, and model board papers.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-1.5">
            <p className="text-sm font-semibold text-slate-900 dark:text-white inline-flex items-center gap-2">
              <Languages className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              Dedicated English Learning Hub
            </p>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Grammar rules, 12 tenses, active and passive voice, direct and indirect speech, essays, formal applications, translation, and vocabulary.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-1.5">
            <p className="text-sm font-semibold text-slate-900 dark:text-white inline-flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              Offline PDFs &amp; Progress Tracking
            </p>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Export chapter notes and board papers as PDF files, save materials for offline reading, bookmark priority chapters, and switch between light and dark themes.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => onNavigateTab('subjects')}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
          >
            <BookOpen className="w-4 h-4" />
            Browse Study Notes
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab('mcqs')}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
          >
            <HelpCircle className="w-4 h-4" />
            Practice MCQs
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab('papers')}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
          >
            <FileText className="w-4 h-4" />
            View Past Papers
          </button>
        </div>
      </section>
    </div>
  );
}
