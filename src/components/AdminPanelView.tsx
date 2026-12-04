import { useEffect, useState } from 'react';
import {
  BookPlus,
  Edit3,
  FileUp,
  HelpCircle,
  Plus,
  Shield,
  Trash2,
  UserCheck,
  UserX,
} from 'lucide-react';
import { api } from '../lib/api.ts';
import type { Chapter, ClassLevel, McqQuestion, PastPaper, Subject, UserProfile } from '../types.ts';

interface AdminPanelViewProps {
  subjects: Subject[];
  pastPapers: PastPaper[];
  onRefreshCurriculum: () => Promise<void>;
  onOpenAdminAuth: () => void;
  user: UserProfile | null;
}

export function AdminPanelView({
  subjects,
  pastPapers,
  onRefreshCurriculum,
  onOpenAdminAuth,
  user,
}: AdminPanelViewProps) {
  const [activeTab, setActiveTab] = useState<'subjects' | 'chapters' | 'mcqs' | 'papers' | 'students'>('subjects');
  const [counts, setCounts] = useState({
    subjects: subjects.length,
    chapters: 0,
    mcqs: 0,
    pastPapers: pastPapers.length,
    students: 0,
    quizAttempts: 0,
  });
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Subject Form
  const [editingSubjectId, setEditingSubjectId] = useState<number | null>(null);
  const [subClass, setSubClass] = useState<ClassLevel>('SSC-1');
  const [subName, setSubName] = useState('');
  const [subCode, setSubCode] = useState('');
  const [subIcon, setSubIcon] = useState('book');
  const [subDesc, setSubDesc] = useState('');

  // Chapter Form
  const [chSubjectId, setChSubjectId] = useState<number>(subjects[0]?.id || 0);
  const [subjectChapters, setSubjectChapters] = useState<Chapter[]>([]);
  const [editingChapterId, setEditingChapterId] = useState<number | null>(null);
  const [chNumber, setChNumber] = useState<number>(1);
  const [chTitle, setChTitle] = useState('');
  const [chOverview, setChOverview] = useState('');
  const [chNotes, setChNotes] = useState('');
  const [chKeyPoints, setChKeyPoints] = useState('');
  const [chExamQs, setChExamQs] = useState('');
  const [chDefTerm, setChDefTerm] = useState('');
  const [chDefText, setChDefText] = useState('');
  const [chFormulaName, setChFormulaName] = useState('');
  const [chFormulaExpr, setChFormulaExpr] = useState('');
  const [chPdfName, setChPdfName] = useState<string | null>(null);
  const [chPdfData, setChPdfData] = useState<string | null>(null);

  // MCQ Form
  const [mcqList, setMcqList] = useState<McqQuestion[]>([]);
  const [mcqSubjectId, setMcqSubjectId] = useState<number>(subjects[0]?.id || 0);
  const [mcqQuestion, setMcqQuestion] = useState('');
  const [mcqA, setMcqA] = useState('');
  const [mcqB, setMcqB] = useState('');
  const [mcqC, setMcqC] = useState('');
  const [mcqD, setMcqD] = useState('');
  const [mcqCorrect, setMcqCorrect] = useState<number>(0);
  const [mcqExplanation, setMcqExplanation] = useState('');
  const [mcqDiff, setMcqDiff] = useState<'easy' | 'medium' | 'hard'>('medium');

  // Past Paper Form
  const [ppClass, setPpClass] = useState<ClassLevel>('SSC-1');
  const [ppSubject, setPpSubject] = useState('Physics');
  const [ppBoard, setPpBoard] = useState('Federal Board (FBISE)');
  const [ppYear, setPpYear] = useState(2025);
  const [ppType, setPpType] = useState<'solved' | 'unsolved' | 'model'>('solved');
  const [ppTitle, setPpTitle] = useState('');
  const [ppMarks, setPpMarks] = useState(65);
  const [ppQuestionText, setPpQuestionText] = useState('');
  const [ppRepeated, setPpRepeated] = useState('');
  const [ppPdfName, setPpPdfName] = useState<string | null>(null);
  const [ppPdfData, setPpPdfData] = useState<string | null>(null);

  // Students
  const [students, setStudents] = useState<
    (UserProfile & { quiz_count: number; completed_chapters: number })[]
  >([]);

  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    if (!isAdmin) return;
    void loadOverview();
  }, [isAdmin]);

  useEffect(() => {
    if (subjects.length > 0 && chSubjectId === 0) {
      setChSubjectId(subjects[0].id);
      setMcqSubjectId(subjects[0].id);
    }
  }, [subjects, chSubjectId]);

  useEffect(() => {
    if (!isAdmin || chSubjectId <= 0) return;
    api
      .getSubjectChapters(chSubjectId)
      .then((res) => setSubjectChapters(res.chapters))
      .catch(() => setSubjectChapters([]));
  }, [isAdmin, chSubjectId]);

  useEffect(() => {
    if (!isAdmin || activeTab !== 'mcqs') return;
    api
      .getMcqs({ subject_id: mcqSubjectId > 0 ? mcqSubjectId : undefined, limit: 50 })
      .then((res) => setMcqList(res.mcqs))
      .catch(() => setMcqList([]));
  }, [isAdmin, activeTab, mcqSubjectId]);

  useEffect(() => {
    if (!isAdmin || activeTab !== 'students') return;
    void loadStudents();
  }, [isAdmin, activeTab]);

  async function loadOverview() {
    try {
      const res = await api.getAdminOverview();
      setCounts(res.counts);
    } catch {
      // ignore
    }
  }

  async function loadStudents() {
    try {
      const res = await api.getAdminStudents();
      setStudents(res.students);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Unable to load student accounts.');
    }
  }

  function handlePdfFileSelect(
    file: File | undefined,
    setName: (n: string | null) => void,
    setData: (d: string | null) => void
  ) {
    if (!file) return;
    if (!file.name.toLowerCase().endsWith('.pdf')) {
      setErrorMessage('Please upload a valid .pdf file.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrorMessage('PDF file size must be under 5 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setName(file.name);
        setData(reader.result);
        setErrorMessage(null);
      }
    };
    reader.readAsDataURL(file);
  }

  if (!isAdmin) {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 sm:p-12 text-center space-y-4 max-w-xl mx-auto">
        <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto">
          <Shield className="w-6 h-6" />
        </div>
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">
          Administrator Authentication Required
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          Sign in as an administrator (or claim first-run admin setup) to manage subjects, upload PDF notes, publish chapters, add MCQs, upload past papers, and manage student accounts.
        </p>
        <button
          type="button"
          onClick={onOpenAdminAuth}
          className="min-h-[46px] px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
        >
          Open Admin Access
        </button>
      </div>
    );
  }

  async function handleSaveSubject(e: React.FormEvent) {
    e.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const payload = {
        class_level: subClass,
        name: subName,
        code: subCode || `${subClass.slice(0, 3)}-${subName.slice(0, 3).toUpperCase()}`,
        icon_key: subIcon,
        description: subDesc || 'Curriculum study notes and board resources.',
        sort_order: 10,
      };
      if (editingSubjectId) {
        await api.updateSubject(editingSubjectId, payload);
        setStatusMessage('Subject updated successfully.');
      } else {
        await api.createSubject(payload);
        setStatusMessage('Subject added successfully.');
      }
      setEditingSubjectId(null);
      setSubName('');
      setSubCode('');
      setSubDesc('');
      await onRefreshCurriculum();
      await loadOverview();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to save subject.');
    }
  }

  async function handleDeleteSubject(id: number) {
    setErrorMessage(null);
    try {
      await api.deleteSubject(id);
      setStatusMessage('Subject deleted.');
      await onRefreshCurriculum();
      await loadOverview();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to delete subject.');
    }
  }

  async function handleSaveChapter(e: React.FormEvent) {
    e.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const payload: Record<string, unknown> = {
        subject_id: chSubjectId,
        chapter_number: chNumber,
        title: chTitle,
        overview: chOverview,
        complete_notes: chNotes,
        definitions: chDefTerm && chDefText ? [{ term: chDefTerm, definition: chDefText }] : [],
        formulas: chFormulaName && chFormulaExpr ? [{ name: chFormulaName, expression: chFormulaExpr, variables: 'Curriculum relation' }] : [],
        key_points: chKeyPoints
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        exam_questions: chExamQs
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        short_questions: [],
        long_questions: [],
        numericals: [],
      };
      if (chPdfName && chPdfData) {
        payload.pdf_attachment_name = chPdfName;
        payload.pdf_attachment_data = chPdfData;
      }

      if (editingChapterId) {
        await api.updateChapter(editingChapterId, payload);
        setStatusMessage('Chapter notes updated.');
      } else {
        await api.createChapter(payload);
        setStatusMessage('Chapter notes published.');
      }
      setEditingChapterId(null);
      setChTitle('');
      setChOverview('');
      setChNotes('');
      setChKeyPoints('');
      setChExamQs('');
      setChDefTerm('');
      setChDefText('');
      setChFormulaName('');
      setChFormulaExpr('');
      setChPdfName(null);
      setChPdfData(null);

      const res = await api.getSubjectChapters(chSubjectId);
      setSubjectChapters(res.chapters);
      await onRefreshCurriculum();
      await loadOverview();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to save chapter.');
    }
  }

  async function handleDeleteChapter(id: number) {
    setErrorMessage(null);
    try {
      await api.deleteChapter(id);
      setSubjectChapters((prev) => prev.filter((c) => c.id !== id));
      setStatusMessage('Chapter removed.');
      await onRefreshCurriculum();
      await loadOverview();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to delete chapter.');
    }
  }

  async function handleSaveMcq(e: React.FormEvent) {
    e.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const res = await api.createMcq({
        subject_id: mcqSubjectId,
        question: mcqQuestion,
        option_a: mcqA,
        option_b: mcqB,
        option_c: mcqC,
        option_d: mcqD,
        correct_index: mcqCorrect,
        explanation: mcqExplanation,
        difficulty: mcqDiff,
      });
      setMcqList((prev) => [res.mcq, ...prev]);
      setMcqQuestion('');
      setMcqA('');
      setMcqB('');
      setMcqC('');
      setMcqD('');
      setMcqExplanation('');
      setStatusMessage('MCQ added to quiz bank.');
      await loadOverview();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to create MCQ.');
    }
  }

  async function handleDeleteMcq(id: number) {
    try {
      await api.deleteMcq(id);
      setMcqList((prev) => prev.filter((m) => m.id !== id));
      setStatusMessage('MCQ deleted.');
      await loadOverview();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to delete MCQ.');
    }
  }

  async function handleSavePaper(e: React.FormEvent) {
    e.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      await api.createPastPaper({
        class_level: ppClass,
        subject_name: ppSubject,
        board: ppBoard,
        year: ppYear,
        paper_type: ppType,
        title: ppTitle,
        total_marks: ppMarks,
        duration_minutes: 180,
        sections: ppQuestionText.trim()
          ? [
              {
                section: 'Section A & B',
                title: 'Examination Questions',
                instructions: 'Attempt all required board questions.',
                questions: ppQuestionText
                  .split('\n')
                  .map((q) => q.trim())
                  .filter(Boolean)
                  .map((q) => ({ q, marks: 5 })),
              },
            ]
          : [],
        repeated_questions: ppRepeated
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        pdf_attachment_name: ppPdfName,
        pdf_attachment_data: ppPdfData,
      });
      setPpTitle('');
      setPpQuestionText('');
      setPpRepeated('');
      setPpPdfName(null);
      setPpPdfData(null);
      setStatusMessage('Past paper published.');
      await onRefreshCurriculum();
      await loadOverview();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to publish past paper.');
    }
  }

  async function handleDeletePaper(id: number) {
    try {
      await api.deletePastPaper(id);
      setStatusMessage('Past paper deleted.');
      await onRefreshCurriculum();
      await loadOverview();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to delete past paper.');
    }
  }

  async function handleToggleStudentStatus(student: UserProfile) {
    try {
      const next = student.status === 'active' ? 'suspended' : 'active';
      await api.updateStudentStatus(student.id, { status: next });
      await loadStudents();
      setStatusMessage(`Account ${next}.`);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to update account.');
    }
  }

  async function handleDeleteStudent(id: number) {
    try {
      await api.deleteStudent(id);
      await loadStudents();
      await loadOverview();
      setStatusMessage('Student account removed.');
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to delete student.');
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            StudyHub Admin Management Console
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Manage SSC &amp; HSS subjects, publish chapter notes &amp; PDFs, build MCQ banks, upload past papers, and administer student accounts.
          </p>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { label: 'Subjects', val: counts.subjects },
          { label: 'Chapters', val: counts.chapters },
          { label: 'MCQs', val: counts.mcqs },
          { label: 'Past Papers', val: counts.pastPapers },
          { label: 'Students', val: counts.students },
          { label: 'Quiz Logs', val: counts.quizAttempts },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4"
          >
            <p className="text-xs text-slate-500 dark:text-slate-400">{item.label}</p>
            <p className="text-xl font-bold text-slate-900 dark:text-white mt-1 tabular-nums">
              {item.val}
            </p>
          </div>
        ))}
      </div>

      {/* Admin Nav Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            { id: 'subjects', label: 'Subjects' },
            { id: 'chapters', label: 'Chapters & PDFs' },
            { id: 'mcqs', label: 'MCQs Bank' },
            { id: 'papers', label: 'Past Papers' },
            { id: 'students', label: 'Student Accounts' },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setActiveTab(t.id);
              setStatusMessage(null);
              setErrorMessage(null);
            }}
            className={`min-h-[42px] px-4 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              activeTab === t.id
                ? 'bg-blue-600 text-white'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {statusMessage && (
        <div className="rounded-xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/40 px-4 py-3 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
          {statusMessage}
        </div>
      )}
      {errorMessage && (
        <div className="rounded-xl border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/40 px-4 py-3 text-xs font-semibold text-rose-700 dark:text-rose-300">
          {errorMessage}
        </div>
      )}

      {/* SUBJECTS TAB */}
      {activeTab === 'subjects' && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleSaveSubject}
            className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4"
          >
            <h2 className="text-base font-bold text-slate-900 dark:text-white inline-flex items-center gap-2">
              <BookPlus className="w-4 h-4 text-blue-600" />
              {editingSubjectId ? 'Edit Subject' : 'Add Subject'}
            </h2>
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">Class Level</label>
              <select
                value={subClass}
                onChange={(e) => setSubClass(e.target.value as ClassLevel)}
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
              >
                <option value="SSC-1">SSC Part 1</option>
                <option value="SSC-2">SSC Part 2</option>
                <option value="HSS-1">HSS Part 1</option>
                <option value="HSS-2">HSS Part 2</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">Subject Name</label>
              <input
                required
                value={subName}
                onChange={(e) => setSubName(e.target.value)}
                placeholder="e.g. Applied Physics"
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">Code</label>
                <input
                  value={subCode}
                  onChange={(e) => setSubCode(e.target.value)}
                  placeholder="PHY-11"
                  className="w-full min-h-[44px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">Icon</label>
                <select
                  value={subIcon}
                  onChange={(e) => setSubIcon(e.target.value)}
                  className="w-full min-h-[44px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
                >
                  <option value="book">Book</option>
                  <option value="atom">Physics</option>
                  <option value="flask">Chemistry</option>
                  <option value="dna">Biology</option>
                  <option value="calculator">Math</option>
                  <option value="cpu">Computer</option>
                  <option value="chart">Statistics</option>
                  <option value="trending">Economics</option>
                  <option value="globe">Pak Studies</option>
                  <option value="compass">Islamiat</option>
                </select>
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">Description</label>
              <textarea
                rows={3}
                value={subDesc}
                onChange={(e) => setSubDesc(e.target.value)}
                placeholder="Curriculum scope..."
                className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
              />
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 min-h-[44px] rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                {editingSubjectId ? 'Update Subject' : 'Create Subject'}
              </button>
              {editingSubjectId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingSubjectId(null);
                    setSubName('');
                    setSubCode('');
                    setSubDesc('');
                  }}
                  className="min-h-[44px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="lg:col-span-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              All Curriculum Subjects ({subjects.length})
            </h2>
            <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-[520px] overflow-y-auto">
              {subjects.map((s) => (
                <div key={s.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                      {s.name} <span className="text-xs font-normal text-slate-500">({s.code})</span>
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {s.class_level} · {s.chapters_count || 0} chapters
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingSubjectId(s.id);
                        setSubClass(s.class_level);
                        setSubName(s.name);
                        setSubCode(s.code);
                        setSubIcon(s.icon_key);
                        setSubDesc(s.description);
                      }}
                      aria-label={`Edit ${s.name}`}
                      className="min-w-[40px] min-h-[40px] rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-blue-600"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDeleteSubject(s.id)}
                      aria-label={`Delete ${s.name}`}
                      className="min-w-[40px] min-h-[40px] rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 hover:text-rose-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* CHAPTERS & PDFs TAB */}
      {activeTab === 'chapters' && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleSaveChapter}
            className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4"
          >
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {editingChapterId ? 'Update Chapter Notes' : 'Publish Chapter-Wise Notes & PDF'}
            </h2>
            <div className="grid sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2 space-y-1.5">
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">Subject</label>
                <select
                  value={chSubjectId}
                  onChange={(e) => setChSubjectId(Number(e.target.value))}
                  className="w-full min-h-[44px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
                >
                  {subjects.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.class_level} — {s.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">Chapter #</label>
                <input
                  type="number"
                  min={1}
                  required
                  value={chNumber}
                  onChange={(e) => setChNumber(Number(e.target.value))}
                  className="w-full min-h-[44px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm tabular-nums"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">Chapter Title</label>
              <input
                required
                value={chTitle}
                onChange={(e) => setChTitle(e.target.value)}
                placeholder="e.g. Electrostatics & Gauss’s Law"
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">Overview</label>
              <input
                required
                value={chOverview}
                onChange={(e) => setChOverview(e.target.value)}
                placeholder="Concise summary of topics covered"
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">Complete Chapter Notes</label>
              <textarea
                required
                rows={4}
                value={chNotes}
                onChange={(e) => setChNotes(e.target.value)}
                placeholder="Write complete curriculum explanation..."
                className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <input
                value={chDefTerm}
                onChange={(e) => setChDefTerm(e.target.value)}
                placeholder="Key Definition Term (optional)"
                className="min-h-[42px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
              />
              <input
                value={chDefText}
                onChange={(e) => setChDefText(e.target.value)}
                placeholder="Definition text (optional)"
                className="min-h-[42px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <input
                value={chFormulaName}
                onChange={(e) => setChFormulaName(e.target.value)}
                placeholder="Formula Name (optional)"
                className="min-h-[42px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
              />
              <input
                value={chFormulaExpr}
                onChange={(e) => setChFormulaExpr(e.target.value)}
                placeholder="Formula Expression (e.g. F = ma)"
                className="min-h-[42px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <textarea
                rows={2}
                value={chKeyPoints}
                onChange={(e) => setChKeyPoints(e.target.value)}
                placeholder="Quick revision points (one per line)"
                className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
              />
              <textarea
                rows={2}
                value={chExamQs}
                onChange={(e) => setChExamQs(e.target.value)}
                placeholder="Exam-focused questions (one per line)"
                className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                Attach PDF Notes File (optional, max 5 MB)
              </label>
              <label className="min-h-[44px] px-4 py-2 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 cursor-pointer hover:border-blue-500">
                <FileUp className="w-4 h-4 text-blue-600" />
                <span>{chPdfName ? chPdfName : 'Choose .pdf file to upload'}</span>
                <input
                  type="file"
                  accept="application/pdf,.pdf"
                  className="hidden"
                  onChange={(e) =>
                    handlePdfFileSelect(e.target.files?.[0], setChPdfName, setChPdfData)
                  }
                />
              </label>
            </div>

            <button
              type="submit"
              className="w-full min-h-[46px] rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold"
            >
              {editingChapterId ? 'Save Chapter Updates' : 'Publish Chapter'}
            </button>
          </form>

          <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Chapters in Selected Subject ({subjectChapters.length})
            </h2>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {subjectChapters.map((ch) => (
                <div key={ch.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                      Chapter {ch.chapter_number}
                      {ch.has_pdf_attachment ? ` · PDF: ${ch.pdf_attachment_name}` : ''}
                    </p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                      {ch.title}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingChapterId(ch.id);
                        setChNumber(ch.chapter_number);
                        setChTitle(ch.title);
                        setChOverview(ch.overview);
                        setChNotes(ch.complete_notes);
                        setChKeyPoints(ch.key_points.join('\n'));
                        setChExamQs(ch.exam_questions.join('\n'));
                      }}
                      aria-label={`Edit ${ch.title}`}
                      className="min-w-[40px] min-h-[40px] rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDeleteChapter(ch.id)}
                      aria-label={`Delete ${ch.title}`}
                      className="min-w-[40px] min-h-[40px] rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 hover:text-rose-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MCQs TAB */}
      {activeTab === 'mcqs' && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleSaveMcq}
            className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3.5"
          >
            <h2 className="text-base font-bold text-slate-900 dark:text-white inline-flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-blue-600" />
              Add MCQ Question
            </h2>
            <select
              value={mcqSubjectId}
              onChange={(e) => setMcqSubjectId(Number(e.target.value))}
              className="w-full min-h-[44px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
            >
              {subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.class_level} — {s.name}
                </option>
              ))}
            </select>
            <textarea
              required
              rows={2}
              value={mcqQuestion}
              onChange={(e) => setMcqQuestion(e.target.value)}
              placeholder="Enter MCQ question stem..."
              className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
            />
            <div className="grid grid-cols-2 gap-2.5">
              <input required value={mcqA} onChange={(e) => setMcqA(e.target.value)} placeholder="Option A" className="min-h-[42px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm" />
              <input required value={mcqB} onChange={(e) => setMcqB(e.target.value)} placeholder="Option B" className="min-h-[42px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm" />
              <input required value={mcqC} onChange={(e) => setMcqC(e.target.value)} placeholder="Option C" className="min-h-[42px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm" />
              <input required value={mcqD} onChange={(e) => setMcqD(e.target.value)} placeholder="Option D" className="min-h-[42px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm" />
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <select
                value={mcqCorrect}
                onChange={(e) => setMcqCorrect(Number(e.target.value))}
                className="min-h-[42px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
              >
                <option value={0}>Correct: Option A</option>
                <option value={1}>Correct: Option B</option>
                <option value={2}>Correct: Option C</option>
                <option value={3}>Correct: Option D</option>
              </select>
              <select
                value={mcqDiff}
                onChange={(e) => setMcqDiff(e.target.value as 'easy' | 'medium' | 'hard')}
                className="min-h-[42px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
              >
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>
            <input
              required
              value={mcqExplanation}
              onChange={(e) => setMcqExplanation(e.target.value)}
              placeholder="Explanation shown after answering..."
              className="w-full min-h-[42px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
            />
            <button
              type="submit"
              className="w-full min-h-[44px] rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold"
            >
              Add MCQ
            </button>
          </form>

          <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              MCQs in Subject ({mcqList.length})
            </h2>
            <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-[500px] overflow-y-auto">
              {mcqList.map((m) => (
                <div key={m.id} className="py-3 flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {m.question}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      Answer: Option {String.fromCharCode(65 + m.correct_index)} · {m.difficulty}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleDeleteMcq(m.id)}
                    aria-label="Delete MCQ"
                    className="min-w-[40px] min-h-[40px] rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 hover:text-rose-600 shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* PAST PAPERS TAB */}
      {activeTab === 'papers' && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleSavePaper}
            className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3.5"
          >
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Upload / Publish Past Paper
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <select
                value={ppClass}
                onChange={(e) => setPpClass(e.target.value as ClassLevel)}
                className="min-h-[44px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
              >
                <option value="SSC-1">SSC Part 1</option>
                <option value="SSC-2">SSC Part 2</option>
                <option value="HSS-1">HSS Part 1</option>
                <option value="HSS-2">HSS Part 2</option>
              </select>
              <select
                value={ppType}
                onChange={(e) => setPpType(e.target.value as 'solved' | 'unsolved' | 'model')}
                className="min-h-[44px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
              >
                <option value="solved">Solved</option>
                <option value="unsolved">Unsolved</option>
                <option value="model">Model Paper</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input required value={ppSubject} onChange={(e) => setPpSubject(e.target.value)} placeholder="Subject" className="min-h-[42px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm" />
              <input required value={ppBoard} onChange={(e) => setPpBoard(e.target.value)} placeholder="Board (e.g. FBISE)" className="min-h-[42px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input type="number" required value={ppYear} onChange={(e) => setPpYear(Number(e.target.value))} placeholder="Year" className="min-h-[42px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm tabular-nums" />
              <input type="number" required value={ppMarks} onChange={(e) => setPpMarks(Number(e.target.value))} placeholder="Total Marks" className="min-h-[42px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm tabular-nums" />
            </div>
            <input required value={ppTitle} onChange={(e) => setPpTitle(e.target.value)} placeholder="Paper Title" className="w-full min-h-[42px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm" />
            <textarea rows={3} value={ppQuestionText} onChange={(e) => setPpQuestionText(e.target.value)} placeholder="Questions (one per line)" className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs" />
            <textarea rows={2} value={ppRepeated} onChange={(e) => setPpRepeated(e.target.value)} placeholder="Repeated board questions (one per line)" className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs" />
            <label className="min-h-[44px] px-4 py-2 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 cursor-pointer hover:border-blue-500">
              <FileUp className="w-4 h-4 text-blue-600" />
              <span>{ppPdfName ? ppPdfName : 'Attach Past Paper PDF (optional)'}</span>
              <input
                type="file"
                accept="application/pdf,.pdf"
                className="hidden"
                onChange={(e) => handlePdfFileSelect(e.target.files?.[0], setPpPdfName, setPpPdfData)}
              />
            </label>
            <button type="submit" className="w-full min-h-[44px] rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold">
              Publish Past Paper
            </button>
          </form>

          <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Published Past Papers ({pastPapers.length})
            </h2>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {pastPapers.map((pp) => (
                <div key={pp.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                      {pp.class_level} · {pp.subject_name} · {pp.year} · {pp.paper_type}
                    </p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                      {pp.title}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleDeletePaper(pp.id)}
                    aria-label={`Delete ${pp.title}`}
                    className="min-w-[40px] min-h-[40px] rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 hover:text-rose-600 shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* STUDENT ACCOUNTS TAB */}
      {activeTab === 'students' && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Registered Accounts ({students.length})
          </h2>
          {students.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              No student accounts registered yet. Students can sign up via the Register button in the top bar.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                    <th className="py-2.5 pr-4 font-semibold">Name</th>
                    <th className="py-2.5 pr-4 font-semibold">Email</th>
                    <th className="py-2.5 pr-4 font-semibold">Class</th>
                    <th className="py-2.5 pr-4 font-semibold">Role</th>
                    <th className="py-2.5 pr-4 font-semibold">Progress</th>
                    <th className="py-2.5 pr-4 font-semibold">Status</th>
                    <th className="py-2.5 text-right font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {students.map((st) => (
                    <tr key={st.id}>
                      <td className="py-3 pr-4 font-medium text-slate-900 dark:text-white">{st.name}</td>
                      <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">{st.email}</td>
                      <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">{st.class_level}</td>
                      <td className="py-3 pr-4 capitalize text-slate-600 dark:text-slate-300">{st.role}</td>
                      <td className="py-3 pr-4 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                        {st.completed_chapters} ch · {st.quiz_count} quizzes
                      </td>
                      <td className="py-3 pr-4">
                        <span
                          className={`text-xs font-semibold capitalize ${
                            st.status === 'active'
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-rose-600 dark:text-rose-400'
                          }`}
                        >
                          {st.status}
                        </span>
                      </td>
                      <td className="py-3 text-right">
                        {st.role !== 'admin' && (
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => void handleToggleStudentStatus(st)}
                              aria-label={st.status === 'active' ? 'Suspend account' : 'Activate account'}
                              className="min-w-[38px] min-h-[38px] rounded-lg border border-slate-200 dark:border-slate-700 inline-flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-blue-600"
                            >
                              {st.status === 'active' ? (
                                <UserX className="w-4 h-4" />
                              ) : (
                                <UserCheck className="w-4 h-4" />
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => void handleDeleteStudent(st.id)}
                              aria-label={`Delete ${st.name}`}
                              className="min-w-[38px] min-h-[38px] rounded-lg border border-slate-200 dark:border-slate-700 inline-flex items-center justify-center text-slate-500 hover:text-rose-600"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
