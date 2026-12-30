import { MiniProject } from '../types/notes';

export const MINI_PROJECTS: MiniProject[] = [
  {
    id: 'proj-python-expense',
    title: 'Smart Expense & Budget CLI Analyzer',
    difficulty: 'Beginner',
    estimatedTime: '25 mins',
    category: 'Basic & Advanced Python',
    realLifeUseCase: 'Automatically categorize your monthly coffee, grocery, and travel receipts from a CSV/list.',
    whatYouLearn: ['List & Dict Comprehensions', 'Dataclasses', 'Generators', 'Error Handling'],
    steps: [
      'Create a frozen `Expense` dataclass with amount, category, and note.',
      'Write a generator that streams expenses without loading everything at once.',
      'Use a dictionary comprehension to total spending per category.',
      'Flag any single expense over $100 as a high-spend alert.',
    ],
    starterCode: {
      title: 'Expense Analyzer Starter',
      language: 'python',
      filename: 'expense_analyzer.py',
      code: `from dataclasses import dataclass
from collections import defaultdict

@dataclass(frozen=True)
class Expense:
    category: str
    amount: float
    note: str

items = [
    Expense("food", 12.50, "Lunch"),
    Expense("travel", 145.00, "Train ticket"),
    Expense("food", 8.20, "Coffee"),
]

totals = defaultdict(float)
for item in items:
    totals[item.category] += item.amount

print("Category Totals:", dict(totals))
alerts = [e for e in items if e.amount > 100]
print("High-Spend Alerts:", alerts)`,
    },
  },
  {
    id: 'proj-fastapi-spam',
    title: 'Live Spam Detector REST API with FastAPI',
    difficulty: 'Intermediate',
    estimatedTime: '35 mins',
    category: 'FastAPI + Machine Learning',
    realLifeUseCase: 'Just like Gmail filters spam, build an API that scores incoming messages in real time.',
    whatYouLearn: ['FastAPI POST Routes', 'Pydantic v2 Validation', 'Scikit-Learn TF-IDF'],
    steps: [
      'Define a `MessageRequest` Pydantic model requiring at least 5 characters.',
      'Train a tiny TF-IDF + LogisticRegression model on sample spam/ham texts.',
      'Expose a `/predict` endpoint returning `is_spam` and `confidence`.',
      'Test valid and invalid payloads in `/docs` Swagger UI.',
    ],
    starterCode: {
      title: 'FastAPI Spam Classifier',
      language: 'python',
      filename: 'spam_api.py',
      code: `from fastapi import FastAPI
from pydantic import BaseModel, Field

app = FastAPI(title="Spam Shield API")

class MessageIn(BaseModel):
    text: str = Field(min_length=5, max_length=1000)

SPAM_WORDS = {"free", "winner", "click now", "urgent prize"}

@app.post("/predict")
async def predict_spam(payload: MessageIn):
    lower = payload.text.lower()
    hits = sum(1 for w in SPAM_WORDS if w in lower)
    score = min(0.99, 0.15 + hits * 0.35)
    return {"is_spam": score >= 0.5, "confidence": round(score, 2)}`,
    },
  },
  {
    id: 'proj-rag-study-buddy',
    title: 'PDF / Notes Q&A Study Buddy (RAG)',
    difficulty: 'Intermediate',
    estimatedTime: '45 mins',
    category: 'Generative AI & RAG',
    realLifeUseCase: 'Upload your college lecture notes or company handbook and ask questions with exact citations.',
    whatYouLearn: ['Text Chunking', 'Embeddings & Cosine Similarity', 'Grounded Prompting'],
    steps: [
      'Split a long markdown/text document into overlapping 300-word chunks.',
      'Embed chunks and store them in a local FAISS or Chroma collection.',
      'Retrieve the top-3 most relevant chunks for any user question.',
      'Pass ONLY those chunks to the LLM with a "cite your source" instruction.',
    ],
    starterCode: {
      title: 'Simple Chunking & Retrieval Loop',
      language: 'python',
      filename: 'study_rag.py',
      code: `def chunk_text(text: str, size: int = 200, overlap: int = 40) -> list[str]:
    words = text.split()
    chunks = []
    for i in range(0, len(words), size - overlap):
        chunks.append(" ".join(words[i : i + size]))
    return chunks

doc = "FastAPI uses Pydantic for validation. LangGraph uses StateGraph for agents."
print(chunk_text(doc, size=6, overlap=2))`,
    },
  },
  {
    id: 'proj-langgraph-support',
    title: 'Human-Approved Refund Agent with LangGraph',
    difficulty: 'Advanced',
    estimatedTime: '50 mins',
    category: 'LangChain & LangGraph',
    realLifeUseCase: 'An e-commerce support bot that can look up orders automatically, but pauses for a human manager before issuing a refund.',
    whatYouLearn: ['StateGraph', 'Conditional Edges', 'MemorySaver Checkpoints', 'HITL Interrupts'],
    steps: [
      'Define `SupportState` with `messages` and `refund_amount`.',
      'Create an `agent` node that decides whether a refund tool is needed.',
      'Add `interrupt_before=["issue_refund"]` when compiling the graph.',
      'Resume the graph only after human approval!',
    ],
    starterCode: {
      title: 'LangGraph Refund Approval Flow',
      language: 'python',
      filename: 'refund_agent.py',
      code: `from typing import Annotated, TypedDict
from langgraph.graph import StateGraph, START, END
from langgraph.graph.message import add_messages
from langgraph.checkpoint.memory import MemorySaver

class SupportState(TypedDict):
    messages: Annotated[list, add_messages]
    refund_amount: float

def triage(state: SupportState):
    return {"messages": [("assistant", f"Requesting approval for \${state['refund_amount']}")]}

def issue_refund(state: SupportState):
    return {"messages": [("tool", f"Refunded \${state['refund_amount']} successfully!")]}

builder = StateGraph(SupportState)
builder.add_node("triage", triage)
builder.add_node("issue_refund", issue_refund)
builder.add_edge(START, "triage")
builder.add_edge("triage", "issue_refund")
builder.add_edge("issue_refund", END)

app = builder.compile(checkpointer=MemorySaver(), interrupt_before=["issue_refund"])`,
    },
  },
];
