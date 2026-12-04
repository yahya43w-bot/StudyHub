import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  FileText,
  Heart,
  Lightbulb,
  Search,
  Sparkles,
} from 'lucide-react';
import type { Chapter, ClassLevel, PastPaper, QuizAttempt, StudyTip, Subject } from '../types.ts';
import { SubjectIcon } from './SubjectIcon.tsx';

interface RecentItem {
  chapterId: number;
  subjectId: number;
  title: string;
  subjectName: string;
  classLevel: ClassLevel;
  viewedAt: string;
}

interface StudentDashboardProps {
  subjects: Subject[];
  tips: StudyTip[];
  favoriteSubjectIds: number[];
  bookmarkedChapterIds: number[];
  completedChapterIds: number[];
  recentItems: RecentItem[];
  quizAttempts: QuizAttempt[];
  searchQuery: string;
  searchResults: { chapters: Chapter[]; pastPapers: PastPaper[] } | null;
  searching: boolean;
  onSearchChange: (q: string) => void;
  onSelectSubject: (subject: Subject) => void;
  onSelectChapterById: (chapterId: number, subjectId: number) => void;
  onSelectPaper: (paper: PastPaper) => void;
  onToggleFavorite: (subjectId: number) => void;
  onNavigateTab: (tab: 'subjects' | 'mcqs' | 'papers' | 'english') => void;
  onStartClassFilter: (level: ClassLevel) => void;
}

const CLASS_META: { level: ClassLevel; label: string; subtitle: string }[] = [
  { level: 'SSC-1', label: 'SSC Part 1', subtitle: 'Grade 9 · Science & Humanities' },
  { level: 'SSC-2', label: 'SSC Part 2', subtitle: 'Grade 10 · Matriculation Board' },
  { level: 'HSS-1', label: 'HSS Part 1', subtitle: 'Grade 11 · Intermediate Part I' },
  { level: 'HSS-2', label: 'HSS Part 2', subtitle: 'Grade 12 · Intermediate Part II' },
];

export function StudentDashboard({
  subjects,
  tips,
  favoriteSubjectIds,
  bookmarkedChapterIds,
  completedChapterIds,
  recentItems,
  quizAttempts,
  searchQuery,
  searchResults,
  searching,
  onSearchChange,
  onSelectSubject,
  onSelectChapterById,
  onSelectPaper,
  onToggleFavorite,
  onNavigateTab,
  onStartClassFilter,
}: StudentDashboardProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [activeTipIndex, setActiveTipIndex] = useState(() => {
    const day = new Date().getDate();
    return tips.length > 0 ? day % tips.length : 0;
  });

  const groupedSubjects = useMemo(() => {
    return CLASS_META.map((meta) => ({
      ...meta,
      items: subjects.filter((s) => s.class_level === meta.level),
    }));
  }, [subjects]);

  const favoriteSubjects = useMemo(
    () => subjects.filter((s) => favoriteSubjectIds.includes(s.id)),
    [subjects, favoriteSubjectIds]
  );

  const avgQuizScore = useMemo(() => {
    if (quizAttempts.length === 0) return null;
    const sum = quizAttempts.reduce((acc, a) => acc + a.percentage, 0);
    return Math.round(sum / quizAttempts.length);
  }, [quizAttempts]);

  const activeTip = tips[activeTipIndex % Math.max(tips.length, 1)];

  return (
    <div className="space-y-10">
      {/* Editorial Academic Hero + Search */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
        <div className="grid lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                SSC Part 1 &amp; 2 · HSS Part 1 &amp; 2 · Curriculum Aligned
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
                Complete Board Notes, Formulas &amp; Practice Tests
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
                Study chapter-by-chapter definitions, solved numericals, labeled scientific diagrams, past board papers, and interactive MCQs in one organized library.
              </p>
            </div>

            {/* Live Search */}
            <div className="relative">
              <label htmlFor="dashboard-search" className="sr-only">
                Search chapters, topics, formulas, or past papers
              </label>
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="dashboard-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search by chapter, topic, formula, or subject (e.g. Kinematics, Benzene, Matrix)..."
                className="w-full min-h-[46px] pl-10 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            {/* Search Dropdown / Inline Results */}
            {searchQuery.trim().length >= 2 && (
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {searching ? 'Searching curriculum...' : 'Search Results'}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
                  >
                    Clear
                  </button>
                </div>
                {searchResults &&
                  searchResults.chapters.length === 0 &&
                  searchResults.pastPapers.length === 0 &&
                  !searching && (
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      No matching chapters or past papers found for "{searchQuery}".
                    </p>
                  )}
                {searchResults && (
                  <div className="grid sm:grid-cols-2 gap-2.5 max-h-64 overflow-y-auto">
                    {searchResults.chapters.map((ch) => (
                      <button
                        key={`sr-ch-${ch.id}`}
                        type="button"
                        onClick={() => onSelectChapterById(ch.id, ch.subject_id)}
                        className="text-left p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-500 transition-colors"
                      >
                        <p className="text-xs text-blue-600 dark:text-blue-400 font-medium">
                          {ch.class_level} · {ch.subject_name} · Ch {ch.chapter_number}
                        </p>
                        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate mt-0.5">
                          {ch.title}
                        </p>
                      </button>
                    ))}
                    {searchResults.pastPapers.map((pp) => (
                      <button
                        key={`sr-pp-${pp.id}`}
                        type="button"
                        onClick={() => onSelectPaper(pp)}
                        className="text-left p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-500 transition-colors"
                      >
                        <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                          Past Paper · {pp.class_level} · {pp.year}
                        </p>
                        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate mt-0.5">
                          {pp.title}
                        </p>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Quick Action Controls */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigateTab('subjects')}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                Explore All Subjects
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('mcqs')}
                className="min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 text-sm font-medium transition-colors whitespace-nowrap shrink-0"
              >
                Practice MCQ Quiz
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('english')}
                className="min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 text-sm font-medium transition-colors whitespace-nowrap shrink-0"
              >
                English Grammar Hub
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[220px] bg-slate-100 dark:bg-slate-800">
            {!heroImgFailed ? (
              <img
                src="/src/assets/images/hero_study_desk_1796380307790.jpg"
                alt="Organized academic textbooks and mathematics notebook on study desk"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="w-full h-full object-cover lg:h-full"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-blue-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
                <Sparkles className="w-8 h-8 text-blue-600 dark:text-blue-400 mb-2" />
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  StudyHub Academic Workspace
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Progress & Study Snapshot Strip */}
      <section aria-label="Study Progress Summary" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Subjects Available</span>
            <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-2 tabular-nums">
            {subjects.length}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Across SSC &amp; HSS</p>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Chapters Completed</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-2 tabular-nums">
            {completedChapterIds.length}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Tracked milestones</p>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Bookmarked Notes</span>
            <Bookmark className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-2 tabular-nums">
            {bookmarkedChapterIds.length}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Quick exam revision</p>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Quiz Average</span>
            <Clock className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-2 tabular-nums">
            {avgQuizScore !== null ? `${avgQuizScore}%` : '—'}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
            {quizAttempts.length} {quizAttempts.length === 1 ? 'attempt' : 'attempts'} logged
          </p>
        </div>
      </section>

      {/* Daily Study Tip + Recently Viewed + Favorite Subjects */}
      <section className="grid lg:grid-cols-12 gap-6">
        {/* Daily Study Tip */}
        {activeTip && (
          <div className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between gap-4">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400">
                  <Lightbulb className="w-4 h-4" />
                  Daily Study Tip · {activeTip.category}
                </span>
              </div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                {activeTip.title}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {activeTip.tip_text}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveTipIndex((prev) => (prev + 1) % Math.max(tips.length, 1))}
              className="self-start min-h-[40px] px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              Next Study Tip
            </button>
          </div>
        )}

        {/* Recently Viewed Notes */}
        <div className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Recently Viewed Notes
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {recentItems.length} recent
            </span>
          </div>
          {recentItems.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Open any subject chapter below and it will appear here for instant one-tap resume.
            </p>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {recentItems.slice(0, 4).map((item) => (
                <button
                  key={`${item.chapterId}-${item.viewedAt}`}
                  type="button"
                  onClick={() => onSelectChapterById(item.chapterId, item.subjectId)}
                  className="w-full py-2.5 text-left flex items-center justify-between gap-3 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                      {item.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {item.classLevel} · {item.subjectName}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 shrink-0 text-slate-400" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Favorite Subjects */}
        <div className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Favorite Subjects
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {favoriteSubjects.length} pinned
            </span>
          </div>
          {favoriteSubjects.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Tap the heart icon on any subject card to pin your priority board exam subjects here.
            </p>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {favoriteSubjects.slice(0, 4).map((subj) => (
                <button
                  key={`fav-${subj.id}`}
                  type="button"
                  onClick={() => onSelectSubject(subj)}
                  className="w-full py-2.5 text-left flex items-center justify-between gap-3 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                      <SubjectIcon iconKey={subj.icon_key} className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                        {subj.name}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {subj.class_level} · {subj.chapters_count || 0} Chapters
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 shrink-0 text-slate-400" />
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Separate Sections for SSC Part 1, SSC Part 2, HSS Part 1, HSS Part 2 */}
      <div className="space-y-10">
        {groupedSubjects.map((group) => (
          <section key={group.level} className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  {group.label}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {group.subtitle} · {group.items.length} Subjects
                </p>
              </div>
              <button
                type="button"
                onClick={() => onStartClassFilter(group.level)}
                className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
              >
                View {group.label} Subjects →
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {group.items.map((subject) => {
                const isFav = favoriteSubjectIds.includes(subject.id);
                return (
                  <div
                    key={subject.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 hover:border-blue-400 dark:hover:border-blue-500 transition-colors flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectSubject(subject)}
                        className="flex items-start gap-3 text-left flex-1 min-w-0"
                      >
                        <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0 mt-0.5">
                          <SubjectIcon iconKey={subject.icon_key} className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-base font-semibold text-slate-900 dark:text-white truncate">
                            {subject.name}
                          </h3>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                            {subject.code} · {subject.chapters_count || 0} {subject.chapters_count === 1 ? 'Chapter' : 'Chapters'}
                          </p>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleFavorite(subject.id)}
                        aria-label={isFav ? `Remove ${subject.name} from favorites` : `Favorite ${subject.name}`}
                        className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-slate-400 hover:text-rose-500 transition-colors shrink-0"
                      >
                        <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-500 text-rose-500' : ''}`} />
                      </button>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {subject.description}
                    </p>

                    <button
                      type="button"
                      onClick={() => onSelectSubject(subject)}
                      className="self-start text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1 whitespace-nowrap"
                    >
                      Open Notes
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
