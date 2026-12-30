import { AcademyProject } from '../types/academy';

export const ACADEMY_PROJECTS: AcademyProject[] = [
  {
    id: 'proj-calculator',
    moduleId: 'mod-1',
    tier: 'Small Practice',
    title: 'Interactive CLI Calculator',
    tagline: 'Build a safe, loop-based calculator handling +, -, *, / and divide-by-zero errors.',
    requirements: ['Python 3.10+', 'No external libraries required'],
    features: ['Supports 4 math operations', 'Catches invalid numbers with ValueError', 'Catches division by zero cleanly'],
    folderStructure: `calculator/\n├── main.py\n└── test_calc.py`,
    steps: [
      'Create a `calculate(a, op, b)` function.',
      'Use `if/elif/else` for `+`, `-`, `*`, `/`.',
      'Guard `/` against `b == 0` using `ZeroDivisionError` or an `if` check.',
      'Write quick assert tests to verify every operator.',
    ],
    completeCode: `def calculate(a: float, op: str, b: float) -> float:
    if op == "+":
        return a + b
    elif op == "-":
        return a - b
    elif op == "*":
        return a * b
    elif op == "/":
        if b == 0:
            raise ZeroDivisionError("Cannot divide by zero!")
        return a / b
    raise ValueError(f"Unsupported operator: {op}")

print("10 + 5 =", calculate(10, "+", 5))
print("10 / 2 =", calculate(10, "/", 2))`,
    explanation: 'Separating `calculate()` from `print()` makes your logic reusable and easy to unit-test.',
    testing: 'Run `assert calculate(4, "*", 5) == 20` and verify `calculate(4, "/", 0)` raises `ZeroDivisionError`.',
    deployment: 'Package as a CLI script or expose via a FastAPI `/calc` endpoint in Module 2.',
  },
  {
    id: 'proj-student-mgmt',
    moduleId: 'mod-1',
    tier: 'Intermediate',
    title: 'Student Management System (OOP + JSON)',
    tagline: 'Manage student records, grades, and GPA calculations persisted to a JSON file.',
    requirements: ['Python 3.10+', 'Built-in `json` and `dataclasses`'],
    features: ['Add & search students by ID', 'Compute average GPA', 'Save & reload records from `students.json`'],
    folderStructure: `student_system/\n├── models.py\n├── storage.py\n└── main.py`,
    databaseDesign: `students.json: [{ "id": 1, "name": "Maya", "gpa": 3.9 }]`,
    steps: [
      'Define a `Student` dataclass.',
      'Create a `StudentRegistry` class with `add()` and `find_by_id()`.',
      'Add `save_to_json()` and `load_from_json()` using `with open(...)`.',
    ],
    completeCode: `from dataclasses import dataclass, asdict
import json

@dataclass
class Student:
    id: int
    name: str
    gpa: float

class StudentRegistry:
    def __init__(self):
        self.students: dict[int, Student] = {}

    def add(self, student: Student) -> None:
        self.students[student.id] = student

    def average_gpa(self) -> float:
        if not self.students:
            return 0.0
        return sum(s.gpa for s in self.students.values()) / len(self.students)

    def to_json(self) -> str:
        return json.dumps([asdict(s) for s in self.students.values()], indent=2)

reg = StudentRegistry()
reg.add(Student(1, "Maya", 3.9))
reg.add(Student(2, "Liam", 3.5))
print("Avg GPA:", reg.average_gpa())
print(reg.to_json())`,
    explanation: 'Combines OOP classes, dictionary O(1) lookup by ID, and JSON serialization.',
    testing: 'Verify `average_gpa()` returns `0.0` when empty and `3.7` for `[3.9, 3.5]`.',
    deployment: 'Upgrade storage from `students.json` to SQLite in Module 2.',
  },
  {
    id: 'proj-hospital-api',
    moduleId: 'mod-2',
    tier: 'Major Real-World',
    title: 'Hospital Appointment Management API (FastAPI + SQLite)',
    tagline: 'Full CRUD REST API with Pydantic v2 validation, SQLite persistence, and Swagger docs.',
    requirements: ['Python 3.10+', 'FastAPI', 'Uvicorn', 'SQLite3'],
    features: ['Book & list patient appointments', 'Automatic 422 validation on invalid dates/names', 'Interactive Swagger UI at `/docs`'],
    folderStructure: `hospital_api/\n├── main.py\n├── database.py\n├── schemas.py\n└── Dockerfile`,
    databaseDesign: `TABLE appointments (id INTEGER PRIMARY KEY, patient_name TEXT, doctor TEXT, slot TEXT)`,
    steps: [
      'Create SQLite table `appointments`.',
      'Define `AppointmentCreate(BaseModel)` with Pydantic `Field` constraints.',
      'Implement `POST /appointments` and `GET /appointments`.',
      'Test with Swagger UI at `/docs` and containerize with Docker.',
    ],
    completeCode: `from fastapi import FastAPI
from pydantic import BaseModel, Field

app = FastAPI(title="Hospital Appointment API")
APPOINTMENTS: list[dict] = []

class AppointmentCreate(BaseModel):
    patient_name: str = Field(min_length=2)
    doctor: str = Field(min_length=2)
    slot: str = Field(description="e.g. 2026-05-10 10:30")

@app.post("/appointments")
def book(appt: AppointmentCreate):
    record = {"id": len(APPOINTMENTS) + 1, **appt.model_dump()}
    APPOINTMENTS.append(record)
    return record

@app.get("/appointments")
def list_appointments():
    return {"count": len(APPOINTMENTS), "items": APPOINTMENTS}`,
    explanation: 'Pydantic validates every field automatically before your route handler executes.',
    testing: 'Use `curl` or FastAPI `TestClient` to POST a valid appointment and verify status `200`, then POST an empty `patient_name` to verify `422`.',
    deployment: 'Run `uvicorn main:app --host 0.0.0.0 --port 8000` inside a `python:3.11-slim` Docker container.',
  },
  {
    id: 'proj-rag-assistant',
    moduleId: 'mod-9',
    tier: 'Major Real-World',
    title: 'Full-Stack AI Document Assistant (RAG + LangGraph + FastAPI)',
    tagline: 'Portfolio-grade AI assistant that ingests PDFs, retrieves grounded chunks, and routes tool calls with LangGraph.',
    requirements: ['Python 3.11+', 'FastAPI', 'LangChain & LangGraph', 'FAISS or ChromaDB'],
    features: ['Chunk & embed PDFs into vector store', 'Grounded Q&A with source citations', 'Human-in-the-loop approval for external actions'],
    folderStructure: `ai_doc_assistant/\n├── backend/\n│   ├── main.py\n│   ├── rag_pipeline.py\n│   └── agent_graph.py\n├── frontend/\n└── Dockerfile`,
    databaseDesign: `Vector Store (ChromaDB collection: "company_docs") + SQLite Checkpointer ("agent_state.db")`,
    steps: [
      'Load & split PDFs into 500-token chunks with 80-token overlap.',
      'Embed chunks and store in ChromaDB.',
      'Build a LangGraph `StateGraph` with `retrieve` and `generate` nodes.',
      'Expose via FastAPI streaming endpoint and deploy with Docker.',
    ],
    completeCode: `from typing import Annotated, TypedDict
from langgraph.graph import StateGraph, START, END
from langgraph.graph.message import add_messages

class RagAgentState(TypedDict):
    messages: Annotated[list, add_messages]
    context: str

def retrieve(state: RagAgentState):
    # Query vector DB using latest user message
    return {"context": "[Policy.pdf] Remote work is allowed 3 days/week."}

def generate(state: RagAgentState):
    return {"messages": [("assistant", f"Based on docs: {state['context']}")]}

builder = StateGraph(RagAgentState)
builder.add_node("retrieve", retrieve)
builder.add_node("generate", generate)
builder.add_edge(START, "retrieve")
builder.add_edge("retrieve", "generate")
builder.add_edge("generate", END)
graph = builder.compile()`,
    explanation: 'Separating retrieval and generation into explicit graph nodes makes debugging, logging, and adding guardrails effortless.',
    testing: 'Test retrieval relevance with known questions and verify the model refuses to answer out-of-scope queries.',
    deployment: 'Deploy backend on AWS ECS / Render / Railway and frontend on Vercel, with API keys stored in environment variables.',
  },
];
