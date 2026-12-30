import { CATEGORIES } from './categories';
import { FOUNDATION_TOPICS } from './topicsFoundations';
import { AI_TOPICS } from './topicsAI';
import { Topic } from '../types/notes';

export { CATEGORIES };

export const TOPICS: Topic[] = [...FOUNDATION_TOPICS, ...AI_TOPICS];

export const LIVE_LABS_META: {
  id: NonNullable<Topic['hasLiveLab']>;
  topicId: string;
  title: string;
  description: string;
}[] = [
  {
    id: 'fastapi',
    topicId: 'fastapi-ai',
    title: 'FastAPI + Pydantic Validator',
    description: 'Test JSON payloads and inspect live 200 OK vs 422 validation errors.',
  },
  {
    id: 'gradient-descent',
    topicId: 'math-gradient-descent',
    title: 'Gradient Descent Optimizer',
    description: 'Tune learning rate α and watch loss convergence or overshooting.',
  },
  {
    id: 'neural-flow',
    topicId: 'deep-learning-activations',
    title: 'Animated Neural Network Flow',
    description: 'Watch live signals pulse through layers to predict if you need an umbrella.',
  },
  {
    id: 'activation',
    topicId: 'deep-learning-activations',
    title: 'Neuron & Activation Curves',
    description: 'Adjust weights, bias, and switch between ReLU, Sigmoid, Tanh & GELU.',
  },
  {
    id: 'attention',
    topicId: 'nlp-attention',
    title: 'Self-Attention Explorer',
    description: 'Tokenize any prompt and inspect softmax attention weights.',
  },
  {
    id: 'llm-sampling',
    topicId: 'genai-sampling',
    title: 'LLM Temperature & Top-P',
    description: 'Tune Temperature, Top-K, and Top-P to sample next-token probabilities.',
  },
  {
    id: 'rag',
    topicId: 'rag-finetuning',
    title: 'RAG Vector Retrieval',
    description: 'Filter document chunks by cosine similarity and inspect augmented prompts.',
  },
  {
    id: 'langgraph',
    topicId: 'langgraph-agents',
    title: 'LangGraph HITL State Machine',
    description: 'Step through nodes, inspect State checkpoints, and approve/reject tools.',
  },
];
