export type PlaygroundId =
  | 'activation'
  | 'gradient-descent'
  | 'attention'
  | 'llm-sampling'
  | 'rag'
  | 'langgraph'
  | 'fastapi'
  | 'neural-flow';

export interface CodeExample {
  title: string;
  language: 'python' | 'bash' | 'yaml' | 'dockerfile' | 'json';
  code: string;
  filename?: string;
}

export interface Callout {
  type: 'tip' | 'warning' | 'interview' | 'concept';
  title: string;
  body: string;
}

export interface RealLifeExample {
  title: string;
  scenario: string;
  analogy: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface TopicMiniProject {
  title: string;
  realLifeUseCase: string;
  steps: string[];
  starterCode: CodeExample;
}

export interface MiniProject extends TopicMiniProject {
  id: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedTime: string;
  category: string;
  whatYouLearn: string[];
}

export interface AnimatedDiagramStep {
  label: string;
  detail: string;
  badge: string;
}

export interface AnimatedDiagramSpec {
  title: string;
  subtitle: string;
  steps: AnimatedDiagramStep[];
}

export interface NoteSection {
  id: string;
  heading: string;
  content: string[];
  bulletPoints?: { label: string; detail: string }[];
  code?: CodeExample;
  callout?: Callout;
  playground?: PlaygroundId;
}

export interface Topic {
  id: string;
  categoryId: string;
  title: string;
  subtitle: string;
  readTime: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  tags: string[];
  hasLiveLab?: PlaygroundId;
  realLifeExample?: RealLifeExample;
  animatedDiagram?: AnimatedDiagramSpec;
  sections: NoteSection[];
  miniProject?: TopicMiniProject;
  quiz?: QuizQuestion[];
}

export interface Category {
  id: string;
  title: string;
  description: string;
  icon: string;
  accent: string;
}
