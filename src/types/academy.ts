import { AnimatedDiagramSpec, PlaygroundId } from './notes';

export type PageId =
  | 'landing'
  | 'dashboard'
  | 'roadmap'
  | 'module'
  | 'topic'
  | 'playground'
  | 'quiz'
  | 'projects'
  | 'progress'
  | 'profile'
  | 'froggy';

export interface LineExplanation {
  line: string;
  explanation: string;
}

export interface QuizItem {
  level: 'Beginner' | 'Intermediate';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CodingExercise {
  title: string;
  prompt: string;
  starterCode: string;
  hint: string;
  solutionCode: string;
  expectedContains: string;
}

export interface InterviewQA {
  question: string;
  answer: string;
}

export interface LessonMiniProject {
  title: string;
  description: string;
  steps: string[];
  code: string;
}

export interface AcademyTopic {
  id: string;
  moduleId: string;
  order: number;
  title: string;
  estimatedMinutes: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  skillTag: string;
  // 15-Point Teaching Structure
  whatIsIt: string;
  whyWeNeedIt: string;
  easyEnglish: string[];
  realWorldExample: {
    title: string;
    story: string;
  };
  visualDiagram?: AnimatedDiagramSpec;
  playgroundId?: PlaygroundId;
  syntax: string;
  codeExample: string;
  lineByLine: LineExplanation[];
  expectedOutput: string;
  commonMistakes: { mistake: string; fix: string }[];
  exercise: CodingExercise;
  quizzes: QuizItem[];
  miniProject: LessonMiniProject;
  interviewQA: InterviewQA[];
  summaryNotes: string[];
}

export interface AcademyProject {
  id: string;
  moduleId: string;
  tier: 'Small Practice' | 'Intermediate' | 'Major Real-World';
  title: string;
  tagline: string;
  requirements: string[];
  features: string[];
  folderStructure: string;
  databaseDesign?: string;
  steps: string[];
  completeCode: string;
  explanation: string;
  testing: string;
  deployment: string;
}

export interface RevisionTest {
  id: string;
  moduleId: string;
  title: string;
  afterTopicOrder: number;
  questions: QuizItem[];
}

export interface AcademyModule {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  prerequisiteModuleId: string | null;
  skills: string[];
  plannedTopics: string[];
  projectTitles: string[];
}
