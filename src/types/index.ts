export type ExamSectionId = 
  | 'numerical' 
  | 'verbal' 
  | 'reasoning' 
  | 'adv_aptitude' 
  | 'adv_coding';

export type ExamPart = 'foundation' | 'advanced';

export type ExamPatternVersion = 'new_2026' | 'classic';

export type PatternBadge = 'new_2026' | 'classic' | 'both';

export type QuestionType = 'mcq' | 'coding' | 'passage_recall' | 'email' | 'fill_in_the_blank';

export interface TestCase {
  input: string;
  expectedOutput: string;
  isHidden?: boolean;
}

export interface Question {
  id: string;
  sectionId: ExamSectionId;
  part: ExamPart;
  type: QuestionType;
  topic: string;
  prompt: string;
  passageText?: string;
  options?: string[];
  correctAnswerIndex?: number; // for MCQ
  correctBlankAnswer?: string | string[]; // for Fill-in-the-blank / Numerical Input (e.g. "140", ["140", "140m", "140 meters"])
  blankPlaceholder?: string;
  unitSuffix?: string; // e.g. "m/s", "%", "days"
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  patternVersion?: PatternBadge;
  // For coding questions
  codeTemplates?: {
    python: string;
    cpp: string;
    java: string;
    c: string;
  };
  sampleInput?: string;
  sampleOutput?: string;
  testCases?: TestCase[];
  constraints?: string[];
  // For passage recall & email writing
  requiredKeywords?: string[];
  outlineClues?: string[];
  minWords?: number;
  maxWords?: number;
  sampleAnswer?: string;
}

export interface TopicException {
  caseTitle: string;
  explanation: string;
  trapAlert: string;
}

export interface TopicWorkedExample {
  problem: string;
  solutionSteps: string[];
  finalAnswer: string;
  trickNote?: string;
}

export interface TopicItem {
  id: string;
  sectionId: ExamSectionId;
  title: string;
  category: string;
  formulaSummary: string;
  coreFormulas: string[];
  exceptionCases: TopicException[];
  workedExample: TopicWorkedExample;
  frequencyRating: 'High' | 'Very High' | 'Medium';
  patternVersion?: PatternBadge;
}

export interface SectionScore {
  sectionId: ExamSectionId;
  sectionName: string;
  correct: number;
  total: number;
  timeSpentSec: number;
  maxTimeSec: number;
  accuracy: number;
}

export interface MockAttempt {
  id: string;
  timestamp: number;
  patternVersion: ExamPatternVersion;
  totalScore: number;
  maxScore: number;
  percentage: number;
  foundationScore: { correct: number; total: number };
  advancedScore: { correct: number; total: number };
  sectionScores: Record<ExamSectionId, SectionScore>;
  isTerminated: boolean;
  terminatedReason?: string;
  timeTakenSec: number;
  userAnswers: Record<string, { answer: any; isCorrect: boolean; timeTakenSec: number }>;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: 'Pattern Update' | 'Hiring Cycle' | 'Prep Strategy' | 'Official Resource';
  summary: string;
  keyTakeaway: string;
  officialSourceUrl?: string;
  verifiedOfficial: boolean;
}

export interface BlueprintSection {
  id: ExamSectionId;
  part: ExamPart;
  partName: string;
  name: string;
  questionCount: number;
  timeMinutes: number;
  description: string;
  keyTopics: string[];
  subsections?: string[];
  patternVersion?: PatternBadge;
}
