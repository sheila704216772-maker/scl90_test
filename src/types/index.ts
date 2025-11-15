// Types for SCL-90 Application
export interface Answer {
  questionId: number;
  score: number;
}

export interface FactorResult {
  name: string;
  totalScore: number;
  averageScore: number;
  status: '有点' | '轻微' | '中度' | '重度';
  explanation: string;
}

export interface TestResults {
  totalScore: number;
  averageScore: number;
  factorResults: FactorResult[];
  positiveItems: number;
  answeredQuestions: number;
  unansweredQuestions: number;
}

export interface FactorExplanation {
  name: string;
  explanation: string;
}

export interface TestContextType {
  answers: Answer[];
  currentQuestionIndex: number;
  setAnswer: (questionId: number, score: number) => void;
  nextQuestion: () => void;
  prevQuestion: () => void;
  calculateResults: () => TestResults;
  resetTest: () => void;
}