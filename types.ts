
export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number; // Index in options (0-3)
}

export interface ModuleSection {
  title: string;
  content: string;
  questions: Question[];
}

export interface BiologyModule {
  id: number;
  title: string;
  description: string;
  sections: ModuleSection[];
}

export interface QuizState {
  answers: Record<number, number>;
  isSubmitted: boolean;
  score: number;
}
