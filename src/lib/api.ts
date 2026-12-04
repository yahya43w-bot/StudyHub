import type {
  Chapter,
  ClassLevel,
  EnglishCategory,
  EnglishResource,
  McqQuestion,
  PastPaper,
  QuizAttempt,
  StudyTip,
  Subject,
  UserProfile,
} from '../types.ts';

let memoryToken: string | null = null;

export function setAuthToken(token: string | null): void {
  memoryToken = token;
}

export function getAuthToken(): string | null {
  return memoryToken;
}

async function apiFetch<T>(url: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers);
  if (!headers.has('Content-Type') && options.body) {
    headers.set('Content-Type', 'application/json');
  }
  if (memoryToken) {
    headers.set('Authorization', `Bearer ${memoryToken}`);
  }
  const res = await fetch(url, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error((data as { error?: string }).error || `Request failed (${res.status})`);
  }
  return data as T;
}

export const api = {
  // Auth
  getAuthStatus: () =>
    apiFetch<{ user: UserProfile | null; adminClaimed: boolean; envPasscodeConfigured: boolean }>(
      '/api/auth/status'
    ),
  register: (payload: { name: string; email: string; password: string; class_level: ClassLevel }) =>
    apiFetch<{ token: string; user: UserProfile }>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  login: (payload: { email: string; password: string }) =>
    apiFetch<{ token: string; user: UserProfile }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  claimAdmin: (payload: { name: string; email: string; password: string }) =>
    apiFetch<{ token: string; user: UserProfile; adminClaimed: boolean }>('/api/auth/admin/claim', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  loginWithPasscode: (passcode: string) =>
    apiFetch<{ token: string; user: UserProfile }>('/api/auth/admin/passcode', {
      method: 'POST',
      body: JSON.stringify({ passcode }),
    }),

  // Curriculum
  getSubjects: (classLevel?: ClassLevel) =>
    apiFetch<{ subjects: Subject[] }>(
      classLevel ? `/api/subjects?class_level=${encodeURIComponent(classLevel)}` : '/api/subjects'
    ),
  getSubjectChapters: (subjectId: number) =>
    apiFetch<{ chapters: Chapter[] }>(`/api/subjects/${subjectId}/chapters`),
  getChapter: (chapterId: number) => apiFetch<{ chapter: Chapter }>(`/api/chapters/${chapterId}`),
  search: (query: string) =>
    apiFetch<{ chapters: Chapter[]; pastPapers: PastPaper[] }>(
      `/api/search?q=${encodeURIComponent(query)}`
    ),

  // Assessments & Resources
  getMcqs: (params: {
    class_level?: ClassLevel;
    subject_id?: number;
    chapter_id?: number;
    random?: boolean;
    limit?: number;
  }) => {
    const qs = new URLSearchParams();
    if (params.class_level) qs.set('class_level', params.class_level);
    if (params.subject_id) qs.set('subject_id', String(params.subject_id));
    if (params.chapter_id) qs.set('chapter_id', String(params.chapter_id));
    if (params.random) qs.set('random', '1');
    if (params.limit) qs.set('limit', String(params.limit));
    return apiFetch<{ mcqs: McqQuestion[] }>(`/api/mcqs?${qs.toString()}`);
  },
  getPastPapers: (params?: { class_level?: ClassLevel; paper_type?: string }) => {
    const qs = new URLSearchParams();
    if (params?.class_level) qs.set('class_level', params.class_level);
    if (params?.paper_type) qs.set('paper_type', params.paper_type);
    return apiFetch<{ pastPapers: PastPaper[] }>(`/api/past-papers?${qs.toString()}`);
  },
  getEnglishResources: (category?: EnglishCategory) =>
    apiFetch<{ resources: EnglishResource[] }>(
      category ? `/api/english?category=${encodeURIComponent(category)}` : '/api/english'
    ),
  getStudyTips: () => apiFetch<{ tips: StudyTip[] }>('/api/tips'),

  // Student Persistence
  getUserState: () =>
    apiFetch<{
      bookmarks: number[];
      favorites: number[];
      progress: {
        chapter_id: number;
        completed: number;
        last_viewed_at: string;
        title: string;
        subject_name: string;
        class_level: ClassLevel;
        subject_id: number;
      }[];
      attempts: QuizAttempt[];
    }>('/api/user/state'),
  toggleBookmark: (chapterId: number) =>
    apiFetch<{ bookmarked: boolean }>(`/api/user/bookmarks/${chapterId}`, { method: 'POST' }),
  toggleFavorite: (subjectId: number) =>
    apiFetch<{ favorited: boolean }>(`/api/user/favorites/${subjectId}`, { method: 'POST' }),
  recordProgress: (chapterId: number, completed?: boolean) =>
    apiFetch<{ completed: boolean }>(`/api/user/progress/${chapterId}`, {
      method: 'POST',
      body: JSON.stringify(typeof completed === 'boolean' ? { completed } : {}),
    }),
  saveQuizAttempt: (payload: {
    subject_id?: number | null;
    chapter_id?: number | null;
    mode: 'chapter' | 'subject' | 'random';
    score: number;
    total: number;
  }) =>
    apiFetch<{ id: number; percentage: number }>('/api/user/quiz-attempts', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  // Admin
  getAdminOverview: () =>
    apiFetch<{
      counts: {
        subjects: number;
        chapters: number;
        mcqs: number;
        pastPapers: number;
        students: number;
        quizAttempts: number;
      };
    }>('/api/admin/overview'),
  createSubject: (payload: Omit<Subject, 'id' | 'chapters_count' | 'created_at'>) =>
    apiFetch<{ subject: Subject }>('/api/admin/subjects', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updateSubject: (id: number, payload: Omit<Subject, 'id' | 'chapters_count' | 'created_at'>) =>
    apiFetch<{ subject: Subject }>(`/api/admin/subjects/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  deleteSubject: (id: number) =>
    apiFetch<{ deleted: boolean }>(`/api/admin/subjects/${id}`, { method: 'DELETE' }),
  createChapter: (payload: Record<string, unknown>) =>
    apiFetch<{ chapter: Chapter }>('/api/admin/chapters', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updateChapter: (id: number, payload: Record<string, unknown>) =>
    apiFetch<{ chapter: Chapter }>(`/api/admin/chapters/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  deleteChapter: (id: number) =>
    apiFetch<{ deleted: boolean }>(`/api/admin/chapters/${id}`, { method: 'DELETE' }),
  createMcq: (payload: Record<string, unknown>) =>
    apiFetch<{ mcq: McqQuestion }>('/api/admin/mcqs', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  deleteMcq: (id: number) =>
    apiFetch<{ deleted: boolean }>(`/api/admin/mcqs/${id}`, { method: 'DELETE' }),
  createPastPaper: (payload: Record<string, unknown>) =>
    apiFetch<{ pastPaper: PastPaper }>('/api/admin/past-papers', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  deletePastPaper: (id: number) =>
    apiFetch<{ deleted: boolean }>(`/api/admin/past-papers/${id}`, { method: 'DELETE' }),
  getAdminStudents: () =>
    apiFetch<{
      students: (UserProfile & { quiz_count: number; completed_chapters: number })[];
    }>('/api/admin/students'),
  updateStudentStatus: (id: number, payload: { status?: 'active' | 'suspended'; class_level?: ClassLevel }) =>
    apiFetch<{ updated: boolean }>(`/api/admin/students/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),
  deleteStudent: (id: number) =>
    apiFetch<{ deleted: boolean }>(`/api/admin/students/${id}`, { method: 'DELETE' }),
};
