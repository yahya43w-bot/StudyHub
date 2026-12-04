import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Play,
  RotateCcw,
  Shuffle,
  XCircle,
} from 'lucide-react';
import { api } from '../lib/api.ts';
import type { Chapter, ClassLevel, McqQuestion, Subject } from '../types.ts';

interface McqPracticeViewProps {
  subjects: Subject[];
  initialSubjectId?: number | null;
  initialChapterId?: number | null;
  onAttemptSaved: (attempt: { mode: 'chapter' | 'subject' | 'random'; score: number; total: number; percentage: number; subject_name?: string }) => void;
  isAuthenticated: boolean;
}

export function McqPracticeView({
  subjects,
  initialSubjectId,
  initialChapterId,
  onAttemptSaved,
  isAuthenticated,
}: McqPracticeViewProps) {
  const [mode, setMode] = useState<'chapter' | 'subject' | 'random'>(
    initialChapterId ? 'chapter' : initialSubjectId ? 'subject' : 'random'
  );
  const [classFilter, setClassFilter] = useState<ClassLevel | ''>('');
  const [selectedSubjectId, setSelectedSubjectId] = useState<number>(initialSubjectId || 0);
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [selectedChapterId, setSelectedChapterId] = useState<number>(initialChapterId || 0);
  const [questionCount, setQuestionCount] = useState<number>(10);

  const [questions, setQuestions] = useState<McqQuestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const filteredSubjects = useMemo(() => {
    if (!classFilter) return subjects;
    return subjects.filter((s) => s.class_level === classFilter);
  }, [subjects, classFilter]);

  useEffect(() => {
    if (selectedSubjectId > 0) {
      api
        .getSubjectChapters(selectedSubjectId)
        .then((res) => setChapters(res.chapters))
        .catch(() => setChapters([]));
    } else {
      setChapters([]);
      setSelectedChapterId(0);
    }
  }, [selectedSubjectId]);

  useEffect(() => {
    if (initialSubjectId && initialChapterId) {
      setMode('chapter');
      setSelectedSubjectId(initialSubjectId);
      setSelectedChapterId(initialChapterId);
      void startQuiz('chapter', '', initialSubjectId, initialChapterId, 10);
    }
  }, [initialSubjectId, initialChapterId]);

  async function startQuiz(
    targetMode = mode,
    targetClass = classFilter,
    targetSubjectId = selectedSubjectId,
    targetChapterId = selectedChapterId,
    limit = questionCount
  ) {
    setLoading(true);
    setError(null);
    try {
      const res = await api.getMcqs({
        class_level: targetClass || undefined,
        subject_id: targetMode !== 'random' && targetSubjectId > 0 ? targetSubjectId : undefined,
        chapter_id: targetMode === 'chapter' && targetChapterId > 0 ? targetChapterId : undefined,
        random: targetMode === 'random',
        limit,
      });
      if (res.mcqs.length === 0) {
        setError('No MCQs match this filter yet. Try choosing another subject or Random Practice Test.');
        setQuestions([]);
        setQuizStarted(false);
      } else {
        setQuestions(res.mcqs);
        setActiveIndex(0);
        setSelectedAnswers({});
        setQuizFinished(false);
        setQuizStarted(true);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load MCQs.');
    } finally {
      setLoading(false);
    }
  }

  function handleSelectOption(mcqId: number, optionIndex: number) {
    if (selectedAnswers[mcqId] !== undefined || quizFinished) return;
    setSelectedAnswers((prev) => ({ ...prev, [mcqId]: optionIndex }));
  }

  async function handleFinishQuiz() {
    const score = questions.reduce(
      (acc, q) => (selectedAnswers[q.id] === q.correct_index ? acc + 1 : acc),
      0
    );
    const total = questions.length;
    const percentage = total > 0 ? Math.round((score / total) * 1000) / 10 : 0;
    setQuizFinished(true);

    const subj = subjects.find((s) => s.id === selectedSubjectId);
    onAttemptSaved({
      mode,
      score,
      total,
      percentage,
      subject_name: subj?.name || (classFilter || 'Mixed Practice'),
    });

    if (isAuthenticated) {
      try {
        await api.saveQuizAttempt({
          subject_id: selectedSubjectId > 0 ? selectedSubjectId : null,
          chapter_id: selectedChapterId > 0 ? selectedChapterId : null,
          mode,
          score,
          total,
        });
      } catch {
        // Non-blocking sync
      }
    }
  }

  const currentMcq = questions[activeIndex];
  const answeredCount = Object.keys(selectedAnswers).length;
  const correctCount = questions.reduce(
    (acc, q) => (selectedAnswers[q.id] === q.correct_index ? acc + 1 : acc),
    0
  );
  const finalPct = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          MCQs &amp; Online Practice Tests
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Practice chapter-wise MCQs, subject quizzes, or timed mixed tests with instant feedback and detailed explanations.
        </p>
      </div>

      {/* Configuration Panel */}
      {!quizStarted && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
          {/* Mode Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'random', label: 'Random Practice Test' },
                { id: 'subject', label: 'Subject-Wise Quiz' },
                { id: 'chapter', label: 'Chapter-Wise MCQs' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMode(tab.id)}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  mode === tab.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="mcq-class" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                Class Level
              </label>
              <select
                id="mcq-class"
                value={classFilter}
                onChange={(e) => {
                  setClassFilter(e.target.value as ClassLevel | '');
                  setSelectedSubjectId(0);
                  setSelectedChapterId(0);
                }}
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
              >
                <option value="">All Classes (SSC &amp; HSS)</option>
                <option value="SSC-1">SSC Part 1 (9th)</option>
                <option value="SSC-2">SSC Part 2 (10th)</option>
                <option value="HSS-1">HSS Part 1 (11th)</option>
                <option value="HSS-2">HSS Part 2 (12th)</option>
              </select>
            </div>

            {mode !== 'random' && (
              <div className="space-y-1.5">
                <label htmlFor="mcq-subject" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Subject
                </label>
                <select
                  id="mcq-subject"
                  value={selectedSubjectId}
                  onChange={(e) => setSelectedSubjectId(Number(e.target.value))}
                  className="w-full min-h-[44px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
                >
                  <option value={0}>Select Subject</option>
                  {filteredSubjects.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.class_level} — {s.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {mode === 'chapter' && (
              <div className="space-y-1.5">
                <label htmlFor="mcq-chapter" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Chapter
                </label>
                <select
                  id="mcq-chapter"
                  value={selectedChapterId}
                  onChange={(e) => setSelectedChapterId(Number(e.target.value))}
                  className="w-full min-h-[44px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
                >
                  <option value={0}>All Chapters in Subject</option>
                  {chapters.map((c) => (
                    <option key={c.id} value={c.id}>
                      Ch {c.chapter_number}: {c.title}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="space-y-1.5">
              <label htmlFor="mcq-count" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                Questions Limit
              </label>
              <select
                id="mcq-count"
                value={questionCount}
                onChange={(e) => setQuestionCount(Number(e.target.value))}
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
              >
                <option value={5}>5 Questions (Quick Warmup)</option>
                <option value={10}>10 Questions (Standard)</option>
                <option value={20}>20 Questions (Extended)</option>
                <option value={40}>40 Questions (Full Bank)</option>
              </select>
            </div>
          </div>

          {error && (
            <p className="text-sm text-rose-600 dark:text-rose-400 font-medium">{error}</p>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              disabled={loading}
              onClick={() => void startQuiz()}
              className="min-h-[46px] px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              {mode === 'random' ? <Shuffle className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {loading ? 'Loading MCQs...' : 'Start Practice Test'}
            </button>
          </div>
        </div>
      )}

      {/* Active Quiz Stage */}
      {quizStarted && !quizFinished && currentMcq && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div className="space-y-0.5">
              <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                {currentMcq.class_level} · {currentMcq.subject_name}
                {currentMcq.chapter_title ? ` · ${currentMcq.chapter_title}` : ''}
              </p>
              <p className="text-sm font-semibold text-slate-900 dark:text-white tabular-nums">
                Question {activeIndex + 1} of {questions.length} · Answered {answeredCount}/{questions.length}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setQuizStarted(false)}
              className="min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              Change Filter
            </button>
          </div>

          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">
            {currentMcq.question}
          </h2>

          <div className="grid gap-3">
            {[
              currentMcq.option_a,
              currentMcq.option_b,
              currentMcq.option_c,
              currentMcq.option_d,
            ].map((opt, idx) => {
              const userChoice = selectedAnswers[currentMcq.id];
              const isAnswered = userChoice !== undefined;
              const isSelected = userChoice === idx;
              const isCorrectOption = currentMcq.correct_index === idx;

              let btnClasses =
                'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 hover:border-blue-500';
              if (isAnswered) {
                if (isCorrectOption) {
                  btnClasses =
                    'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-100';
                } else if (isSelected && !isCorrectOption) {
                  btnClasses =
                    'border-rose-600 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-100';
                } else {
                  btnClasses =
                    'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 opacity-75';
                }
              }

              const letter = String.fromCharCode(65 + idx);
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleSelectOption(currentMcq.id, idx)}
                  className={`w-full min-h-[52px] p-4 rounded-xl border text-left transition-colors flex items-center justify-between gap-3 ${btnClasses}`}
                >
                  <div className="flex items-start gap-3">
                    <span className="font-mono text-xs font-bold mt-0.5 shrink-0">{letter}.</span>
                    <span className="text-sm sm:text-base font-medium">{opt}</span>
                  </div>
                  {isAnswered && isCorrectOption && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300 shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                      Correct
                    </span>
                  )}
                  {isAnswered && isSelected && !isCorrectOption && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 dark:text-rose-300 shrink-0">
                      <XCircle className="w-4 h-4" />
                      Incorrect
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Feedback Explanation */}
          {selectedAnswers[currentMcq.id] !== undefined && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-1">
              <p className="text-xs font-bold text-slate-900 dark:text-white">
                {selectedAnswers[currentMcq.id] === currentMcq.correct_index
                  ? 'Correct Answer'
                  : `Incorrect — Correct Option: ${String.fromCharCode(65 + currentMcq.correct_index)}`}
              </p>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {currentMcq.explanation}
              </p>
            </div>
          )}

          {/* Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40"
            >
              Previous
            </button>

            <div className="flex items-center gap-2">
              {activeIndex < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setActiveIndex((i) => i + 1)}
                  className="min-h-[44px] px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold"
                >
                  Next Question
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => void handleFinishQuiz()}
                  className="min-h-[44px] px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
                >
                  Finish &amp; View Results
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Results & Answer Key Review */}
      {quizStarted && quizFinished && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 flex flex-wrap items-center justify-between gap-6">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                Practice Test Completed
              </p>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
                Score: {correctCount} / {questions.length} ({finalPct}%)
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {finalPct >= 80
                  ? 'Excellent mastery. Keep revising key formulas and past papers.'
                  : finalPct >= 60
                  ? 'Good progress. Review the explanations below for missed concepts.'
                  : 'Review the chapter notes and definitions, then retake this quiz.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => void startQuiz()}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                Retake Quiz
              </button>
              <button
                type="button"
                onClick={() => setQuizStarted(false)}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                New Topic
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Detailed Answer Key &amp; Explanations
            </h3>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {questions.map((q, idx) => {
                const chosen = selectedAnswers[q.id];
                const isCorrect = chosen === q.correct_index;
                const opts = [q.option_a, q.option_b, q.option_c, q.option_d];
                return (
                  <div key={q.id} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {idx + 1}. {q.question}
                      </p>
                      <span
                        className={`text-xs font-semibold shrink-0 ${
                          isCorrect
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-rose-600 dark:text-rose-400'
                        }`}
                      >
                        {isCorrect ? 'Correct' : 'Incorrect'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Your answer: {chosen !== undefined ? opts[chosen] : 'Unanswered'} · Correct answer:{' '}
                      <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                        {opts[q.correct_index]}
                      </span>
                    </p>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {q.explanation}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
