import { useState } from 'react';
import {
  Bell,
  Bookmark,
  CheckCircle2,
  Download,
  HardDrive,
  Trash2,
} from 'lucide-react';
import { exportChapterPdf, exportPastPaperPdf } from '../lib/pdfExport.ts';
import type { Chapter, PastPaper, QuizAttempt } from '../types.ts';

interface OfflineAndBookmarksViewProps {
  offlineChapters: Chapter[];
  offlinePapers: PastPaper[];
  bookmarkedChapters: Chapter[];
  completedChapterIds: number[];
  quizAttempts: QuizAttempt[];
  reminderEnabled: boolean;
  reminderTime: string;
  onToggleReminder: (enabled: boolean) => void;
  onChangeReminderTime: (time: string) => void;
  onSendTestNotification: () => void;
  onOpenOfflineChapter: (chapter: Chapter) => void;
  onRemoveOfflineChapter: (id: number) => void;
  onOpenOfflinePaper: (paper: PastPaper) => void;
  onRemoveOfflinePaper: (id: number) => void;
  onToggleBookmark: (chapterId: number) => void;
}

export function OfflineAndBookmarksView({
  offlineChapters,
  offlinePapers,
  bookmarkedChapters,
  completedChapterIds,
  quizAttempts,
  reminderEnabled,
  reminderTime,
  onToggleReminder,
  onChangeReminderTime,
  onSendTestNotification,
  onOpenOfflineChapter,
  onRemoveOfflineChapter,
  onOpenOfflinePaper,
  onRemoveOfflinePaper,
  onToggleBookmark,
}: OfflineAndBookmarksViewProps) {
  const [activeSubTab, setActiveSubTab] = useState<'offline' | 'bookmarks' | 'progress'>('offline');

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Offline Library, Bookmarks &amp; Study Progress
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Access saved notes and past papers without internet, manage bookmarked chapters, and schedule daily study reminders.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setActiveSubTab('offline')}
          className={`min-h-[42px] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap ${
            activeSubTab === 'offline'
              ? 'bg-blue-600 text-white'
              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
          }`}
        >
          <HardDrive className="w-4 h-4" />
          Offline Reading ({offlineChapters.length + offlinePapers.length})
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('bookmarks')}
          className={`min-h-[42px] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap ${
            activeSubTab === 'bookmarks'
              ? 'bg-blue-600 text-white'
              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
          }`}
        >
          <Bookmark className="w-4 h-4" />
          Bookmarked Notes ({bookmarkedChapters.length})
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('progress')}
          className={`min-h-[42px] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap ${
            activeSubTab === 'progress'
              ? 'bg-blue-600 text-white'
              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
          }`}
        >
          <Bell className="w-4 h-4" />
          Progress &amp; Reminders
        </button>
      </div>

      {/* Offline Reading */}
      {activeSubTab === 'offline' && (
        <div className="grid lg:grid-cols-2 gap-6">
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Saved Offline Chapters ({offlineChapters.length})
            </h2>
            {offlineChapters.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Tap "Save Offline" inside any chapter to store complete notes, formulas, and numericals locally on your device.
              </p>
            ) : (
              <div className="space-y-3">
                {offlineChapters.map((ch) => (
                  <div
                    key={ch.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 flex items-center justify-between gap-3"
                  >
                    <button
                      type="button"
                      onClick={() => onOpenOfflineChapter(ch)}
                      className="text-left min-w-0 flex-1"
                    >
                      <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                        {ch.class_level} · {ch.subject_name} · Ch {ch.chapter_number}
                      </p>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                        {ch.title}
                      </p>
                    </button>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => exportChapterPdf(ch)}
                        aria-label={`Download PDF for ${ch.title}`}
                        className="min-w-[40px] min-h-[40px] rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-blue-600"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveOfflineChapter(ch.id)}
                        aria-label={`Remove ${ch.title} from offline storage`}
                        className="min-w-[40px] min-h-[40px] rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 hover:text-rose-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Saved Offline Past Papers ({offlinePapers.length})
            </h2>
            {offlinePapers.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Save any solved or model board paper from the Past Papers tab for offline revision.
              </p>
            ) : (
              <div className="space-y-3">
                {offlinePapers.map((pp) => (
                  <div
                    key={pp.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 flex items-center justify-between gap-3"
                  >
                    <button
                      type="button"
                      onClick={() => onOpenOfflinePaper(pp)}
                      className="text-left min-w-0 flex-1"
                    >
                      <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                        {pp.class_level} · {pp.subject_name} · {pp.year}
                      </p>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                        {pp.title}
                      </p>
                    </button>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => exportPastPaperPdf(pp)}
                        aria-label={`Download PDF for ${pp.title}`}
                        className="min-w-[40px] min-h-[40px] rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-blue-600"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveOfflinePaper(pp.id)}
                        aria-label={`Remove ${pp.title} from offline storage`}
                        className="min-w-[40px] min-h-[40px] rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 hover:text-rose-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {/* Bookmarks */}
      {activeSubTab === 'bookmarks' && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Bookmarked Study Notes
          </h2>
          {bookmarkedChapters.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              No chapters bookmarked yet. Click Bookmark on any chapter to collect high-priority exam notes here.
            </p>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4">
              {bookmarkedChapters.map((ch) => (
                <div
                  key={ch.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 flex items-center justify-between gap-3"
                >
                  <button
                    type="button"
                    onClick={() => onOpenOfflineChapter(ch)}
                    className="text-left min-w-0 flex-1"
                  >
                    <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                      {ch.class_level} · {ch.subject_name} · Ch {ch.chapter_number}
                    </p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                      {ch.title}
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(ch.id)}
                    aria-label="Remove bookmark"
                    className="min-w-[40px] min-h-[40px] rounded-lg text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/50 flex items-center justify-center"
                  >
                    <Bookmark className="w-4 h-4 fill-current" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Progress & Notifications */}
      {activeSubTab === 'progress' && (
        <div className="grid lg:grid-cols-12 gap-6">
          <section className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Daily Educational Notifications
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Enable daily revision reminders and receive a study tip notification at your chosen study hour.
            </p>
            <div className="space-y-3">
              <label className="flex items-center justify-between gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-800 cursor-pointer">
                <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  Daily Study Reminder
                </span>
                <input
                  type="checkbox"
                  checked={reminderEnabled}
                  onChange={(e) => onToggleReminder(e.target.checked)}
                  className="w-5 h-5 accent-blue-600"
                />
              </label>

              <div className="space-y-1.5">
                <label htmlFor="reminder-time" className="block text-xs font-medium text-slate-500 dark:text-slate-400">
                  Preferred Daily Study Time
                </label>
                <input
                  id="reminder-time"
                  type="time"
                  value={reminderTime}
                  onChange={(e) => onChangeReminderTime(e.target.value)}
                  className="w-full min-h-[44px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 tabular-nums"
                />
              </div>

              <button
                type="button"
                onClick={onSendTestNotification}
                className="w-full min-h-[44px] px-4 py-2 rounded-xl border border-blue-600 text-blue-600 dark:text-blue-400 text-xs font-semibold hover:bg-blue-50 dark:hover:bg-blue-950/40 transition-colors"
              >
                Send Sample Study Reminder Now
              </button>
            </div>
          </section>

          <section className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Quiz Performance &amp; Chapter Completion
              </h2>
              <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1 tabular-nums">
                <CheckCircle2 className="w-4 h-4" />
                {completedChapterIds.length} Completed
              </span>
            </div>

            {quizAttempts.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Complete an MCQ practice test to log your score history and track subject readiness.
              </p>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {quizAttempts.map((att, idx) => (
                  <div key={att.id || idx} className="py-3 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {att.subject_name || 'Mixed Practice'} · <span className="capitalize">{att.mode}</span>
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                        {att.score} / {att.total} correct
                      </p>
                    </div>
                    <span className="text-sm font-bold text-blue-600 dark:text-blue-400 tabular-nums">
                      {att.percentage}%
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
