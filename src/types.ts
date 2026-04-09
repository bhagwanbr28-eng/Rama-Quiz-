export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  grade: '11' | '12';
  accuracyRate: number;
  solvedPuzzles: number;
  totalPoints: number;
  createdAt: string;
}

export interface Puzzle {
  id: string;
  type: 'logic' | 'math' | 'physics';
  difficulty: 'easy' | 'medium' | 'hard';
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  points: number;
}

export interface SolveRecord {
  puzzleId: string;
  userId: string;
  isCorrect: boolean;
  timeTaken: number; // in seconds
  solvedAt: string;
  type: 'logic' | 'math' | 'physics';
}

export interface LeaderboardEntry {
  uid: string;
  displayName: string;
  totalPoints: number;
  accuracyRate: number;
  grade: string;
}
