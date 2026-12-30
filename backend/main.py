import hashlib
import secrets
import subprocess
import sys
import tempfile
import time
from pathlib import Path
from typing import Optional

from fastapi import Depends, FastAPI, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from database import get_connection, init_db

app = FastAPI(title="AI Developer Academy API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def startup() -> None:
    init_db()


def hash_password(password: str) -> str:
    salt = "ai_dev_academy_salt_v1"
    return hashlib.pbkdf2_hmac("sha256", password.encode(), salt.encode(), 100_000).hex()


class RegisterReq(BaseModel):
    name: str = Field(min_length=2, max_length=80)
    email: str = Field(min_length=5, max_length=120)
    password: str = Field(min_length=4, max_length=128)


class LoginReq(BaseModel):
    email: str
    password: str


class TopicProgressReq(BaseModel):
    topic_id: str


class QuizScoreReq(BaseModel):
    quiz_id: str
    score: int
    total: int


class ProjectProgressReq(BaseModel):
    project_id: str


class ExecutePythonReq(BaseModel):
    code: str = Field(max_length=15000)


def get_current_user(authorization: Optional[str] = Header(default=None)):
    if not authorization or not authorization.startswith("Bearer "):
        return None
    token = authorization.replace("Bearer ", "").strip()
    with get_connection() as conn:
        row = conn.execute("SELECT id, name, email FROM users WHERE token = ?", (token,)).fetchone()
        return dict(row) if row else None


@app.get("/api/health")
def health():
    return {"status": "ok", "service": "AI Developer Academy"}


@app.post("/api/auth/register")
def register(req: RegisterReq):
    pw_hash = hash_password(req.password)
    token = secrets.token_hex(24)
    with get_connection() as conn:
        existing = conn.execute("SELECT id FROM users WHERE email = ?", (req.email.lower(),)).fetchone()
        if existing:
            raise HTTPException(status_code=400, detail="Email is already registered")
        cur = conn.execute(
            "INSERT INTO users (name, email, password_hash, token) VALUES (?, ?, ?, ?)",
            (req.name.strip(), req.email.lower().strip(), pw_hash, token),
        )
        user_id = cur.lastrowid
    return {"token": token, "user": {"id": user_id, "name": req.name.strip(), "email": req.email.lower().strip()}}


@app.post("/api/auth/login")
def login(req: LoginReq):
    pw_hash = hash_password(req.password)
    token = secrets.token_hex(24)
    with get_connection() as conn:
        row = conn.execute(
            "SELECT id, name, email, password_hash FROM users WHERE email = ?",
            (req.email.lower().strip(),),
        ).fetchone()
        if not row or row["password_hash"] != pw_hash:
            raise HTTPException(status_code=401, detail="Invalid email or password")
        conn.execute("UPDATE users SET token = ? WHERE id = ?", (token, row["id"]))
        return {"token": token, "user": {"id": row["id"], "name": row["name"], "email": row["email"]}}


@app.get("/api/progress")
def get_progress(user=Depends(get_current_user)):
    if not user:
        raise HTTPException(status_code=401, detail="Authentication required")
    with get_connection() as conn:
        topics = [r["topic_id"] for r in conn.execute("SELECT topic_id FROM user_progress WHERE user_id = ?", (user["id"],)).fetchall()]
        projects = [r["project_id"] for r in conn.execute("SELECT project_id FROM completed_projects WHERE user_id = ?", (user["id"],)).fetchall()]
        quizzes = [
            {"quizId": r["quiz_id"], "score": r["score"], "total": r["total"]}
            for r in conn.execute("SELECT quiz_id, score, total FROM quiz_attempts WHERE user_id = ?", (user["id"],)).fetchall()
        ]
    return {"completedTopics": topics, "completedProjects": projects, "quizAttempts": quizzes}


@app.post("/api/progress/complete-topic")
def complete_topic(req: TopicProgressReq, user=Depends(get_current_user)):
    if not user:
        raise HTTPException(status_code=401, detail="Authentication required")
    with get_connection() as conn:
        conn.execute(
            "INSERT OR IGNORE INTO user_progress (user_id, topic_id) VALUES (?, ?)",
            (user["id"], req.topic_id),
        )
    return {"ok": True, "topic_id": req.topic_id}


@app.post("/api/progress/quiz-score")
def save_quiz_score(req: QuizScoreReq, user=Depends(get_current_user)):
    if not user:
        raise HTTPException(status_code=401, detail="Authentication required")
    with get_connection() as conn:
        conn.execute(
            "INSERT INTO quiz_attempts (user_id, quiz_id, score, total) VALUES (?, ?, ?, ?)",
            (user["id"], req.quiz_id, req.score, req.total),
        )
    return {"ok": True}


@app.post("/api/progress/complete-project")
def complete_project(req: ProjectProgressReq, user=Depends(get_current_user)):
    if not user:
        raise HTTPException(status_code=401, detail="Authentication required")
    with get_connection() as conn:
        conn.execute(
            "INSERT OR IGNORE INTO completed_projects (user_id, project_id) VALUES (?, ?)",
            (user["id"], req.project_id),
        )
    return {"ok": True, "project_id": req.project_id}


@app.post("/api/execute-python")
def execute_python(req: ExecutePythonReq):
    t0 = time.perf_counter()
    with tempfile.TemporaryDirectory() as tmpdir:
        script_path = Path(tmpdir) / "main.py"
        script_path.write_text(req.code, encoding="utf-8")
        try:
            proc = subprocess.run(
                [sys.executable, "-I", str(script_path)],
                capture_output=True,
                text=True,
                timeout=4.0,
            )
            return {
                "stdout": proc.stdout,
                "stderr": proc.stderr,
                "returncode": proc.returncode,
                "duration_ms": round((time.perf_counter() - t0) * 1000, 1),
            }
        except subprocess.TimeoutExpired:
            return {
                "stdout": "",
                "stderr": "TimeoutError: Your Python script took longer than 4 seconds (check for infinite while loops!).",
                "returncode": 124,
                "duration_ms": 4000.0,
            }
