import { Category } from '../types/notes';

export const CATEGORIES: Category[] = [
  {
    id: 'python-fastapi',
    title: 'Python & FastAPI',
    description: 'Basic Python, Advanced Python, Asyncio, Pydantic v2, and Production FastAPI services.',
    icon: 'Terminal',
    accent: '#22d3ee',
  },
  {
    id: 'ml-math',
    title: 'Math & Machine Learning',
    description: 'Linear algebra, Gradient Descent, EDA, Supervised & Unsupervised ML, and XGBoost.',
    icon: 'TrendingDown',
    accent: '#6366f1',
  },
  {
    id: 'deep-learning',
    title: 'Deep Learning & NLP',
    description: 'Neural networks, Activations, Backprop, CNNs, Tokenization, and Self-Attention.',
    icon: 'Cpu',
    accent: '#10b981',
  },
  {
    id: 'genai-rag',
    title: 'Generative AI & RAG',
    description: 'Prompt engineering, Sampling (Temp/Top-P), Vector RAG pipelines, and LoRA fine-tuning.',
    icon: 'Sparkles',
    accent: '#f59e0b',
  },
  {
    id: 'langchain-langgraph',
    title: 'LangChain & LangGraph',
    description: 'LCEL chains, Tools, StateGraph, Conditional Edges, Checkpointing, and Multi-Agent HITL.',
    icon: 'GitBranch',
    accent: '#ec4899',
  },
  {
    id: 'mlops',
    title: 'MLOps & Deployment',
    description: 'MLflow experiment tracking, DVC data versioning, Docker, and GitHub Actions CI/CD.',
    icon: 'Layers',
    accent: '#8b5cf6',
  },
];
