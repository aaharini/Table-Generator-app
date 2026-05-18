
export type Page = 'home' | 'generate' | 'quiz' | 'about';

export interface TableRow {
  multiplier: number;
  result: number;
}

export interface QuizQuestion {
  num1: number;
  num2: number;
  options: number[];
  answer: number;
}
