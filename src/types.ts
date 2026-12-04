export type ClassLevel = 'SSC-1' | 'SSC-2' | 'HSS-1' | 'HSS-2';

export type UserRole = 'student' | 'admin';

export interface UserProfile {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  class_level: ClassLevel;
  status: 'active' | 'suspended';
  created_at: string;
}

export interface Subject {
  id: number;
  class_level: ClassLevel;
  name: string;
  code: string;
  icon_key: string;
  description: string;
  chapters_count?: number;
  sort_order: number;
  created_at?: string;
}

export interface DefinitionItem {
  term: string;
  definition: string;
}

export interface QaItem {
  question: string;
  answer: string;
  marks?: string;
}

export interface FormulaItem {
  name: string;
  expression: string;
  variables: string;
}

export interface NumericalItem {
  title: string;
  problem: string;
  given: string;
  formula: string;
  solution: string;
  result: string;
}

export interface Chapter {
  id: number;
  subject_id: number;
  chapter_number: number;
  title: string;
  overview: string;
  complete_notes: string;
  definitions: DefinitionItem[];
  short_questions: QaItem[];
  long_questions: QaItem[];
  formulas: FormulaItem[];
  numericals: NumericalItem[];
  key_points: string[];
  exam_questions: string[];
  diagram_url: string | null;
  diagram_caption: string | null;
  diagram_svg_type?: string | null;
  pdf_attachment_name: string | null;
  pdf_attachment_data?: string | null;
  has_pdf_attachment?: boolean;
  updated_at?: string;
  subject_name?: string;
  class_level?: ClassLevel;
}

export interface McqQuestion {
  id: number;
  subject_id: number;
  chapter_id: number | null;
  question: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  correct_index: number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  subject_name?: string;
  class_level?: ClassLevel;
  chapter_title?: string;
}

export interface PastPaperSection {
  section: string;
  title: string;
  instructions: string;
  questions: {
    q: string;
    marks: number;
    answer?: string;
  }[];
}

export interface PastPaper {
  id: number;
  class_level: ClassLevel;
  subject_name: string;
  board: string;
  year: number;
  paper_type: 'solved' | 'unsolved' | 'model';
  title: string;
  duration_minutes: number;
  total_marks: number;
  sections: PastPaperSection[];
  repeated_questions: string[];
  pdf_attachment_name: string | null;
  has_pdf_attachment?: boolean;
  created_at?: string;
}

export type EnglishCategory =
  | 'grammar'
  | 'tenses'
  | 'voice'
  | 'narration'
  | 'essays'
  | 'letters'
  | 'translation'
  | 'vocabulary';

export interface EnglishResource {
  id: number;
  category: EnglishCategory;
  title: string;
  summary: string;
  sections: {
    heading: string;
    body: string;
    rules?: string[];
  }[];
  examples: {
    prompt: string;
    result: string;
    note?: string;
  }[];
}

export interface StudyTip {
  id: number;
  title: string;
  tip_text: string;
  category: string;
}

export interface QuizAttempt {
  id: number;
  user_id: number;
  subject_id: number | null;
  chapter_id: number | null;
  mode: 'chapter' | 'subject' | 'random';
  score: number;
  total: number;
  percentage: number;
  created_at: string;
  subject_name?: string;
}

export interface AuthState {
  token: string | null;
  user: UserProfile | null;
  adminClaimed: boolean;
  envPasscodeConfigured: boolean;
}
