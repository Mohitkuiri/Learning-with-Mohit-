export type SubjectId = 'math' | 'physical_science' | 'life_science' | 'history' | 'geography' | 'bengali' | 'english';

export interface SubjectInfo {
  id: SubjectId;
  nameBn: string;
  nameEn: string;
  iconName: string;
  color: string;
  borderColor: string;
  bgLight: string;
  description: string;
  chaptersCount: number;
  chapters: string[];
}

export interface Question {
  id: number;
  type: 'mcq' | 'short';
  question: string;
  options?: string[];
  correctAnswer: string;
  marks: number;
  explanation: string;
}

export interface QuizAttempt {
  id: string;
  subjectId: SubjectId;
  subjectName: string;
  chapter: string;
  score: number;
  totalMarks: number;
  date: string;
  answers: Record<number, string>;
  evaluations?: Record<number, { score: number; feedback: string; improvedAnswer: string }>;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  subject?: string;
  thinkingMode?: boolean;
}

export interface ChapterNote {
  id: string;
  subjectId: SubjectId;
  chapter: string;
  title: string;
  summary: string;
  formulasOrKeyPoints: string[];
  sampleQuestions: { q: string; a: string; marks: number }[];
}
