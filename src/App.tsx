import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Bell,
  BookOpen,
  FileText,
  HardDrive,
  HelpCircle,
  Home,
  Info,
  Languages,
  LogOut,
  Moon,
  Shield,
  Sun,
} from 'lucide-react';
import { AboutDeveloperView } from './components/AboutDeveloperView.tsx';
import { AdminPanelView } from './components/AdminPanelView.tsx';
import { AuthModal } from './components/AuthModal.tsx';
import { ChapterReader } from './components/ChapterReader.tsx';
import { EnglishHubView } from './components/EnglishHubView.tsx';
import { McqPracticeView } from './components/McqPracticeView.tsx';
import { OfflineAndBookmarksView } from './components/OfflineAndBookmarksView.tsx';
import { PastPapersView } from './components/PastPapersView.tsx';
import { StudentDashboard } from './components/StudentDashboard.tsx';
import { SubjectIcon } from './components/SubjectIcon.tsx';
import { api, setAuthToken } from './lib/api.ts';
import {
  getOfflineChapters,
  getOfflinePapers,
  removeOfflineChapter,
  removeOfflinePaper,
  saveOfflineChapter,
  saveOfflinePaper,
} from './lib/pdfExport.ts';
import type {
  Chapter,
  ClassLevel,
  EnglishResource,
  PastPaper,
  QuizAttempt,
  StudyTip,
  Subject,
  UserProfile,
} from './types.ts';

type MainTab = 'dashboard' | 'subjects' | 'mcqs' | 'papers' | 'english' | 'library' | 'admin' | 'about';

interface RecentItem {
  chapterId: number;
  subjectId: number;
  title: string;
  subjectName: string;
  classLevel: ClassLevel;
  viewedAt: string;
}

const LOCAL_FAV_KEY = 'studyhub_local_favs_v1';
const LOCAL_BOOKMARK_KEY = 'studyhub_local_bookmarks_v1';
const LOCAL_COMPLETED_KEY = 'studyhub_local_completed_v1';
const LOCAL_RECENT_KEY = 'studyhub_local_recent_v1';
const LOCAL_ATTEMPTS_KEY = 'studyhub_local_attempts_v1';
const LOCAL_THEME_KEY = 'studyhub_theme_v1';
const LOCAL_REMINDER_KEY = 'studyhub_reminder_v1';

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => localStorage.getItem(LOCAL_THEME_KEY) === 'dark');
  const [activeTab, setActiveTab] = useState<MainTab>('dashboard');
  const [subjectClassFilter, setSubjectClassFilter] = useState<ClassLevel>('SSC-1');

  // Data
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [pastPapers, setPastPapers] = useState<PastPaper[]>([]);
  const [englishResources, setEnglishResources] = useState<EnglishResource[]>([]);
  const [tips, setTips] = useState<StudyTip[]>([]);
  const [loadingInitial, setLoadingInitial] = useState(true);

  // Active Reader state
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [subjectChapters, setSubjectChapters] = useState<Chapter[]>([]);
  const [activeChapter, setActiveChapter] = useState<Chapter | null>(null);
  const [selectedPaper, setSelectedPaper] = useState<PastPaper | null>(null);
  const [mcqInitialFilter, setMcqInitialFilter] = useState<{ subjectId?: number; chapterId?: number }>({});

  // Search
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<{ chapters: Chapter[]; pastPapers: PastPaper[] } | null>(null);
  const [searching, setSearching] = useState(false);

  // Auth
  const [user, setUser] = useState<UserProfile | null>(null);
  const [adminClaimed, setAdminClaimed] = useState(false);
  const [envPasscodeConfigured, setEnvPasscodeConfigured] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register' | 'admin'>('login');

  // Student personal state (DB-synced when authenticated, localStorage fallback otherwise)
  const [favoriteIds, setFavoriteIds] = useState<number[]>(() => readJson(LOCAL_FAV_KEY, []));
  const [bookmarkedIds, setBookmarkedIds] = useState<number[]>(() => readJson(LOCAL_BOOKMARK_KEY, []));
  const [completedIds, setCompletedIds] = useState<number[]>(() => readJson(LOCAL_COMPLETED_KEY, []));
  const [recentItems, setRecentItems] = useState<RecentItem[]>(() => readJson(LOCAL_RECENT_KEY, []));
  const [quizAttempts, setQuizAttempts] = useState<QuizAttempt[]>(() => readJson(LOCAL_ATTEMPTS_KEY, []));
  const [bookmarkedChapterCache, setBookmarkedChapterCache] = useState<Record<number, Chapter>>({});

  // Offline storage
  const [offlineChapters, setOfflineChapters] = useState<Chapter[]>(() => getOfflineChapters());
  const [offlinePapers, setOfflinePapers] = useState<PastPaper[]>(() => getOfflinePapers());

  // Notifications & Daily Reminder
  const [reminderState, setReminderState] = useState<{ enabled: boolean; time: string }>(() =>
    readJson(LOCAL_REMINDER_KEY, { enabled: false, time: '18:00' })
  );
  const [toastNotification, setToastNotification] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem(LOCAL_THEME_KEY, 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem(LOCAL_THEME_KEY, 'light');
    }
  }, [darkMode]);

  const loadCurriculum = useCallback(async () => {
    try {
      const [subRes, paperRes, engRes, tipRes, authRes] = await Promise.all([
        api.getSubjects(),
        api.getPastPapers(),
        api.getEnglishResources(),
        api.getStudyTips(),
        api.getAuthStatus(),
      ]);
      setSubjects(subRes.subjects);
      setPastPapers(paperRes.pastPapers);
      setEnglishResources(engRes.resources);
      setTips(tipRes.tips);
      setAdminClaimed(authRes.adminClaimed);
      setEnvPasscodeConfigured(authRes.envPasscodeConfigured);
      if (authRes.user) setUser(authRes.user);
    } catch {
      // If completely offline, keep offline library accessible
    } finally {
      setLoadingInitial(false);
    }
  }, []);

  useEffect(() => {
    void loadCurriculum();
  }, [loadCurriculum]);

  // Sync user state on sign in
  useEffect(() => {
    if (!user) return;
    api
      .getUserState()
      .then((state) => {
        setBookmarkedIds(state.bookmarks);
        setFavoriteIds(state.favorites);
        setCompletedIds(state.progress.filter((p) => p.completed === 1).map((p) => p.chapter_id));
        setRecentItems(
          state.progress.map((p) => ({
            chapterId: p.chapter_id,
            subjectId: p.subject_id,
            title: p.title,
            subjectName: p.subject_name,
            classLevel: p.class_level,
            viewedAt: p.last_viewed_at,
          }))
        );
        setQuizAttempts(state.attempts);
      })
      .catch(() => {});
  }, [user]);

  // Search debounce
  useEffect(() => {
    const q = searchQuery.trim();
    if (q.length < 2) {
      setSearchResults(null);
      return;
    }
    const timer = window.setTimeout(() => {
      setSearching(true);
      api
        .search(q)
        .then((res) => setSearchResults(res))
        .catch(() => setSearchResults({ chapters: [], pastPapers: [] }))
        .finally(() => setSearching(false));
    }, 240);
    return () => window.clearTimeout(timer);
  }, [searchQuery]);

  // Fetch bookmarked chapter objects for Bookmarks drawer if missing
  useEffect(() => {
    bookmarkedIds.forEach((cid) => {
      if (!bookmarkedChapterCache[cid]) {
        const fromOffline = offlineChapters.find((c) => c.id === cid);
        if (fromOffline) {
          setBookmarkedChapterCache((prev) => ({ ...prev, [cid]: fromOffline }));
          return;
        }
        api
          .getChapter(cid)
          .then((res) => {
            setBookmarkedChapterCache((prev) => ({ ...prev, [cid]: res.chapter }));
          })
          .catch(() => {});
      }
    });
  }, [bookmarkedIds, bookmarkedChapterCache, offlineChapters]);

  function showToast(msg: string) {
    setToastNotification(msg);
    window.setTimeout(() => {
      setToastNotification((cur) => (cur === msg ? null : cur));
    }, 4500);
  }

  function recordRecentView(chapter: Chapter, subj?: Subject) {
    const entry: RecentItem = {
      chapterId: chapter.id,
      subjectId: chapter.subject_id,
      title: chapter.title,
      subjectName: subj?.name || chapter.subject_name || 'Subject',
      classLevel: subj?.class_level || chapter.class_level || 'SSC-1',
      viewedAt: new Date().toISOString(),
    };
    setRecentItems((prev) => {
      const next = [entry, ...prev.filter((i) => i.chapterId !== chapter.id)].slice(0, 10);
      localStorage.setItem(LOCAL_RECENT_KEY, JSON.stringify(next));
      return next;
    });
    if (user) {
      api.recordProgress(chapter.id).catch(() => {});
    }
  }

  async function handleSelectSubject(subject: Subject) {
    setSelectedSubject(subject);
    setActiveTab('subjects');
    try {
      const res = await api.getSubjectChapters(subject.id);
      setSubjectChapters(res.chapters);
      const first = res.chapters[0] || null;
      setActiveChapter(first);
      if (first) recordRecentView(first, subject);
    } catch {
      const offlineMatches = offlineChapters.filter((c) => c.subject_id === subject.id);
      setSubjectChapters(offlineMatches);
      setActiveChapter(offlineMatches[0] || null);
    }
  }

  async function handleSelectChapterById(chapterId: number, subjectId: number) {
    const subj = subjects.find((s) => s.id === subjectId);
    if (subj) setSelectedSubject(subj);
    setActiveTab('subjects');
    try {
      const res = await api.getSubjectChapters(subjectId);
      setSubjectChapters(res.chapters);
      const match = res.chapters.find((c) => c.id === chapterId) || res.chapters[0] || null;
      setActiveChapter(match);
      if (match) recordRecentView(match, subj);
    } catch {
      const offlineMatch = offlineChapters.find((c) => c.id === chapterId) || null;
      if (offlineMatch) {
        setSubjectChapters([offlineMatch]);
        setActiveChapter(offlineMatch);
      }
    }
  }

  function handleSelectChapter(chapter: Chapter) {
    setActiveChapter(chapter);
    recordRecentView(chapter, selectedSubject || undefined);
  }

  async function handleToggleFavorite(subjectId: number) {
    setFavoriteIds((prev) => {
      const next = prev.includes(subjectId) ? prev.filter((id) => id !== subjectId) : [...prev, subjectId];
      localStorage.setItem(LOCAL_FAV_KEY, JSON.stringify(next));
      return next;
    });
    if (user) {
      api.toggleFavorite(subjectId).catch(() => {});
    }
  }

  async function handleToggleBookmark(chapterId: number) {
    setBookmarkedIds((prev) => {
      const next = prev.includes(chapterId)
        ? prev.filter((id) => id !== chapterId)
        : [...prev, chapterId];
      localStorage.setItem(LOCAL_BOOKMARK_KEY, JSON.stringify(next));
      return next;
    });
    if (user) {
      api.toggleBookmark(chapterId).catch(() => {});
    }
  }

  async function handleToggleComplete(chapterId: number, completed: boolean) {
    setCompletedIds((prev) => {
      const next = completed
        ? Array.from(new Set([...prev, chapterId]))
        : prev.filter((id) => id !== chapterId);
      localStorage.setItem(LOCAL_COMPLETED_KEY, JSON.stringify(next));
      return next;
    });
    if (user) {
      api.recordProgress(chapterId, completed).catch(() => {});
    }
  }

  function handleSaveOfflineChapter(chapter: Chapter) {
    const enriched = selectedSubject
      ? { ...chapter, subject_name: selectedSubject.name, class_level: selectedSubject.class_level }
      : chapter;
    if (offlineChapters.some((c) => c.id === chapter.id)) {
      setOfflineChapters(removeOfflineChapter(chapter.id));
      showToast('Removed chapter from offline storage.');
    } else {
      setOfflineChapters(saveOfflineChapter(enriched));
      showToast('Saved chapter for offline reading.');
    }
  }

  function handleSaveOfflinePaper(paper: PastPaper) {
    if (offlinePapers.some((p) => p.id === paper.id)) {
      setOfflinePapers(removeOfflinePaper(paper.id));
      showToast('Removed past paper from offline storage.');
    } else {
      setOfflinePapers(saveOfflinePaper(paper));
      showToast('Saved past paper for offline reading.');
    }
  }

  function handleTriggerStudyNotification() {
    const tip = tips[new Date().getDate() % Math.max(tips.length, 1)];
    const body = tip ? `${tip.title}: ${tip.tip_text}` : 'Time for your daily 20-minute SSC/HSS revision block.';
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('StudyHub Daily Reminder', { body });
    }
    showToast(`Study Reminder: ${tip ? tip.title : 'Stay consistent with today’s chapter review!'}`);
  }

  function handleToggleReminder(enabled: boolean) {
    if (enabled && 'Notification' in window && Notification.permission === 'default') {
      void Notification.requestPermission();
    }
    const next = { ...reminderState, enabled };
    setReminderState(next);
    localStorage.setItem(LOCAL_REMINDER_KEY, JSON.stringify(next));
    showToast(enabled ? `Daily reminder scheduled for ${reminderState.time}.` : 'Daily reminder paused.');
  }

  const filteredClassSubjects = useMemo(
    () => subjects.filter((s) => s.class_level === subjectClassFilter),
    [subjects, subjectClassFilter]
  );

  const bookmarkedChapterList = useMemo(
    () => bookmarkedIds.map((id) => bookmarkedChapterCache[id]).filter(Boolean),
    [bookmarkedIds, bookmarkedChapterCache]
  );

  function handleLogout() {
    setAuthToken(null);
    setUser(null);
    if (activeTab === 'admin') setActiveTab('dashboard');
    showToast('Signed out.');
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Strictly Compliant 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <button
            type="button"
            onClick={() => {
              setSelectedSubject(null);
              setActiveTab('dashboard');
            }}
            className="font-display text-lg font-bold tracking-tight text-blue-700 dark:text-blue-400 whitespace-nowrap shrink-0"
          >
            StudyHub
          </button>

          {/* Zone 2: 5 Single-Line Navigation Links */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
            {(
              [
                { id: 'dashboard', label: 'Dashboard' },
                { id: 'subjects', label: 'Subjects' },
                { id: 'mcqs', label: 'MCQ Tests' },
                { id: 'papers', label: 'Past Papers' },
                { id: 'english', label: 'English Hub' },
              ] as const
            ).map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => {
                  if (link.id === 'subjects') setSelectedSubject(null);
                  setActiveTab(link.id);
                }}
                className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                  activeTab === link.id
                    ? 'border-blue-600 text-blue-600 dark:text-blue-400 font-semibold'
                    : 'border-transparent hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center shrink-0">
            {user ? (
              <button
                type="button"
                onClick={handleLogout}
                className="min-h-[40px] px-4 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <span className="max-w-[120px] truncate">{user.name}</span>
                <LogOut className="w-3.5 h-3.5 text-slate-500" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setAuthModalMode('login');
                  setAuthModalOpen(true);
                }}
                className="min-h-[40px] px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Workspace Utility Strip (Theme, Offline Library, Reminders, Admin Portal) */}
      <div className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
            SSC Part 1 &amp; 2 · HSS Part 1 &amp; 2 · StudyHub Notes
          </p>

          <div className="flex items-center gap-2 overflow-x-auto">
            <button
              type="button"
              onClick={() => setActiveTab('library')}
              className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
                activeTab === 'library'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <HardDrive className="w-3.5 h-3.5" />
              Offline &amp; Bookmarks ({offlineChapters.length + offlinePapers.length + bookmarkedIds.length})
            </button>

            <button
              type="button"
              onClick={handleTriggerStudyNotification}
              className="min-h-[36px] px-3 py-1 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
            >
              <Bell className="w-3.5 h-3.5" />
              Daily Tip
            </button>

            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="min-h-[36px] px-3 py-1 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
            >
              {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              {darkMode ? 'Light' : 'Dark'}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('about')}
              className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
                activeTab === 'about'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Info className="w-3.5 h-3.5" />
              About
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('admin')}
              className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
                activeTab === 'admin'
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              Admin Panel
            </button>
          </div>
        </div>
      </div>

      {/* Toast Notification Banner */}
      {toastNotification && (
        <div className="fixed bottom-20 lg:bottom-6 right-4 z-50 max-w-sm rounded-xl border border-blue-200 dark:border-blue-800 bg-white dark:bg-slate-900 shadow-lg px-4 py-3 text-xs font-medium text-slate-800 dark:text-slate-100">
          {toastNotification}
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-24 lg:pb-12">
        {loadingInitial ? (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-12 text-center">
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
              Loading SSC &amp; HSS curriculum library...
            </p>
          </div>
        ) : (
          <>
            {activeTab === 'dashboard' && (
              <StudentDashboard
                subjects={subjects}
                tips={tips}
                favoriteSubjectIds={favoriteIds}
                bookmarkedChapterIds={bookmarkedIds}
                completedChapterIds={completedIds}
                recentItems={recentItems}
                quizAttempts={quizAttempts}
                searchQuery={searchQuery}
                searchResults={searchResults}
                searching={searching}
                onSearchChange={setSearchQuery}
                onSelectSubject={(subj) => void handleSelectSubject(subj)}
                onSelectChapterById={(cId, sId) => void handleSelectChapterById(cId, sId)}
                onSelectPaper={(paper) => {
                  setSelectedPaper(paper);
                  setActiveTab('papers');
                }}
                onToggleFavorite={(sId) => void handleToggleFavorite(sId)}
                onNavigateTab={(tab) => {
                  if (tab === 'subjects') setSelectedSubject(null);
                  setActiveTab(tab);
                }}
                onStartClassFilter={(level) => {
                  setSubjectClassFilter(level);
                  setSelectedSubject(null);
                  setActiveTab('subjects');
                }}
              />
            )}

            {activeTab === 'subjects' && !selectedSubject && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                      Subjects &amp; Study Notes
                    </h1>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Choose your class level to browse complete chapter notes, formulas, numericals, and exam questions.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {(['SSC-1', 'SSC-2', 'HSS-1', 'HSS-2'] as const).map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setSubjectClassFilter(lvl)}
                        className={`min-h-[42px] px-4 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          subjectClassFilter === lvl
                            ? 'bg-blue-600 text-white'
                            : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {lvl === 'SSC-1'
                          ? 'SSC Part 1'
                          : lvl === 'SSC-2'
                          ? 'SSC Part 2'
                          : lvl === 'HSS-1'
                          ? 'HSS Part 1'
                          : 'HSS Part 2'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredClassSubjects.map((subject) => (
                    <button
                      key={subject.id}
                      type="button"
                      onClick={() => void handleSelectSubject(subject)}
                      className="text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 hover:border-blue-500 transition-colors space-y-3"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                          <SubjectIcon iconKey={subject.icon_key} className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <h2 className="text-base font-bold text-slate-900 dark:text-white truncate">
                            {subject.name}
                          </h2>
                          <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                            {subject.code} · {subject.chapters_count || 0} {subject.chapters_count === 1 ? 'Chapter' : 'Chapters'}
                          </p>
                        </div>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {subject.description}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'subjects' && selectedSubject && (
              <ChapterReader
                subject={selectedSubject}
                chapters={subjectChapters}
                activeChapter={activeChapter}
                bookmarkedIds={bookmarkedIds}
                completedIds={completedIds}
                offlineChapterIds={offlineChapters.map((c) => c.id)}
                onBack={() => setSelectedSubject(null)}
                onSelectChapter={handleSelectChapter}
                onToggleBookmark={(id) => void handleToggleBookmark(id)}
                onToggleComplete={(id, done) => void handleToggleComplete(id, done)}
                onSaveOffline={handleSaveOfflineChapter}
                onPracticeMcqs={(subj, ch) => {
                  setMcqInitialFilter({ subjectId: subj.id, chapterId: ch.id });
                  setActiveTab('mcqs');
                }}
              />
            )}

            {activeTab === 'mcqs' && (
              <McqPracticeView
                subjects={subjects}
                initialSubjectId={mcqInitialFilter.subjectId}
                initialChapterId={mcqInitialFilter.chapterId}
                isAuthenticated={Boolean(user)}
                onAttemptSaved={(att) => {
                  const newAttempt: QuizAttempt = {
                    id: Date.now(),
                    user_id: user?.id || 0,
                    subject_id: null,
                    chapter_id: null,
                    mode: att.mode,
                    score: att.score,
                    total: att.total,
                    percentage: att.percentage,
                    created_at: new Date().toISOString(),
                    subject_name: att.subject_name,
                  };
                  setQuizAttempts((prev) => {
                    const next = [newAttempt, ...prev].slice(0, 20);
                    localStorage.setItem(LOCAL_ATTEMPTS_KEY, JSON.stringify(next));
                    return next;
                  });
                }}
              />
            )}

            {activeTab === 'papers' && (
              <PastPapersView
                papers={pastPapers}
                selectedPaper={selectedPaper}
                offlinePaperIds={offlinePapers.map((p) => p.id)}
                onSelectPaper={setSelectedPaper}
                onSaveOfflinePaper={handleSaveOfflinePaper}
              />
            )}

            {activeTab === 'english' && <EnglishHubView resources={englishResources} />}

            {activeTab === 'library' && (
              <OfflineAndBookmarksView
                offlineChapters={offlineChapters}
                offlinePapers={offlinePapers}
                bookmarkedChapters={bookmarkedChapterList}
                completedChapterIds={completedIds}
                quizAttempts={quizAttempts}
                reminderEnabled={reminderState.enabled}
                reminderTime={reminderState.time}
                onToggleReminder={handleToggleReminder}
                onChangeReminderTime={(time) => {
                  const next = { ...reminderState, time };
                  setReminderState(next);
                  localStorage.setItem(LOCAL_REMINDER_KEY, JSON.stringify(next));
                }}
                onSendTestNotification={handleTriggerStudyNotification}
                onOpenOfflineChapter={(ch) => {
                  const subj = subjects.find((s) => s.id === ch.subject_id) || {
                    id: ch.subject_id,
                    class_level: ch.class_level || 'SSC-1',
                    name: ch.subject_name || 'Offline Subject',
                    code: 'OFFLINE',
                    icon_key: 'book',
                    description: 'Saved offline notes',
                    sort_order: 1,
                  };
                  setSelectedSubject(subj);
                  setSubjectChapters([ch]);
                  setActiveChapter(ch);
                  setActiveTab('subjects');
                }}
                onRemoveOfflineChapter={(id) => setOfflineChapters(removeOfflineChapter(id))}
                onOpenOfflinePaper={(pp) => {
                  setSelectedPaper(pp);
                  setActiveTab('papers');
                }}
                onRemoveOfflinePaper={(id) => setOfflinePapers(removeOfflinePaper(id))}
                onToggleBookmark={(id) => void handleToggleBookmark(id)}
              />
            )}

            {activeTab === 'admin' && (
              <AdminPanelView
                subjects={subjects}
                pastPapers={pastPapers}
                user={user}
                onRefreshCurriculum={loadCurriculum}
                onOpenAdminAuth={() => {
                  setAuthModalMode('admin');
                  setAuthModalOpen(true);
                }}
              />
            )}

            {activeTab === 'about' && (
              <AboutDeveloperView
                subjectsCount={subjects.length}
                pastPapersCount={pastPapers.length}
                onNavigateTab={(tab) => {
                  if (tab === 'subjects') setSelectedSubject(null);
                  setActiveTab(tab);
                }}
              />
            )}
          </>
        )}
      </main>

      {/* App Footer with Developer Credit & Copyright */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 pb-20 lg:pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600 dark:text-slate-400">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1">
            <span className="font-medium text-slate-800 dark:text-slate-200">
              Developed with ❤️ by Yahya Ahmad
            </span>
            <span aria-hidden="true">·</span>
            <span>© 2026 StudyHub. All Rights Reserved.</span>
          </div>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => {
                setSelectedSubject(null);
                setActiveTab('dashboard');
              }}
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedSubject(null);
                setActiveTab('subjects');
              }}
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap"
            >
              Subjects
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('about')}
              className="font-medium text-blue-600 dark:text-blue-400 hover:underline transition-colors whitespace-nowrap"
            >
              About Developer
            </button>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Thumb-Zone Navigation (strictly under 15% aggregate height) */}
      <nav
        aria-label="Mobile navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md"
      >
        <div className="grid grid-cols-5 h-14 items-center">
          {(
            [
              { id: 'dashboard', label: 'Home', icon: Home },
              { id: 'subjects', label: 'Subjects', icon: BookOpen },
              { id: 'mcqs', label: 'MCQs', icon: HelpCircle },
              { id: 'papers', label: 'Papers', icon: FileText },
              { id: 'english', label: 'English', icon: Languages },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (item.id === 'subjects') setSelectedSubject(null);
                  setActiveTab(item.id);
                }}
                className={`h-full flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium transition-colors ${
                  active
                    ? 'text-blue-600 dark:text-blue-400 font-semibold'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Account & Admin Auth Modal */}
      <AuthModal
        open={authModalOpen}
        adminClaimed={adminClaimed}
        envPasscodeConfigured={envPasscodeConfigured}
        initialMode={authModalMode}
        onClose={() => setAuthModalOpen(false)}
        onSuccess={(loggedInUser, adminClaimedUpdate) => {
          setUser(loggedInUser);
          if (typeof adminClaimedUpdate === 'boolean') {
            setAdminClaimed(adminClaimedUpdate);
          }
          showToast(`Welcome, ${loggedInUser.name}!`);
        }}
      />
    </div>
  );
}
