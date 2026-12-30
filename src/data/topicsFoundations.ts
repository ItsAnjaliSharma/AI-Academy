import { Topic } from '../types/notes';

export const FOUNDATION_TOPICS: Topic[] = [
  {
    id: 'basic-python',
    categoryId: 'python-fastapi',
    title: 'Basic Python for AI & Data Science',
    subtitle: 'Data structures, list/dict comprehensions, functions, OOP, and exception handling.',
    readTime: '8 min',
    level: 'Beginner',
    tags: ['Python', 'OOP', 'Comprehensions', 'Data Types'],
    realLifeExample: {
      title: 'Organizing Your Grocery Shopping List',
      scenario: 'Imagine you have a messy receipt with duplicate items, extra spaces, and prices. Python lists hold items in order, sets remove duplicates, and dictionaries map each item to its price.',
      analogy: 'Think of a List as a numbered shopping cart, a Set as a unique checklist, and a Dictionary as a price tag lookup table.',
    },
    animatedDiagram: {
      title: 'How Python Cleans & Organizes Messy Data',
      subtitle: 'Watch raw messy text pass step-by-step through Python cleaning, deduplication, and vocabulary mapping.',
      steps: [
        { badge: 'INPUT', label: 'Raw List', detail: 'Start with messy strings like ["  Apple ", "apple", ""].' },
        { badge: 'STEP 1', label: 'Strip & Lower', detail: 'List comprehension removes spaces and lowercases every word.' },
        { badge: 'STEP 2', label: 'Set Filter', detail: 'Convert to a Set or filter empties so only unique clean words remain.' },
        { badge: 'OUTPUT', label: 'Dict Lookup', detail: 'Map each word to an ID: {"apple": 0, "banana": 1} for instant O(1) access!' },
      ],
    },
    sections: [
      {
        id: 'core-types',
        heading: 'Core Data Structures & Comprehensions',
        content: [
          'Python is the lingua franca of AI engineering because of its readable syntax and rich ecosystem. Mastering built-in containers (list, tuple, dict, set) and comprehensions makes data preprocessing concise and fast.',
        ],
        bulletPoints: [
          { label: 'Lists vs Tuples', detail: 'Lists are mutable ([1, 2, 3]); tuples are immutable ((1, 2, 3)) and hashable when containing immutable items.' },
          { label: 'Dicts & Sets', detail: 'O(1) average lookup via hash tables—essential for vocabulary maps, token-to-id dictionaries, and deduplication.' },
          { label: 'Comprehensions', detail: 'Replace verbose loops with readable one-liners for filtering and transforming batches of records.' },
        ],
        code: {
          title: 'Pythonic Data Cleaning & Comprehensions',
          language: 'python',
          filename: 'basics.py',
          code: `raw_tokens = ["  Hello ", "WORLD", "", "LangGraph ", "ai "]

# List comprehension: strip, lowercase, and drop empty strings
clean = [t.strip().lower() for t in raw_tokens if t.strip()]
# ['hello', 'world', 'langgraph', 'ai']

# Dict comprehension: build token -> index vocabulary
vocab = {token: idx for idx, token in enumerate(clean)}
print(vocab)  # {'hello': 0, 'world': 1, 'langgraph': 2, 'ai': 3}`,
        },
      },
      {
        id: 'oop-exceptions',
        heading: 'Functions, OOP & Exception Handling',
        content: [
          'Production ML pipelines organize preprocessing, model wrappers, and API clients into classes with explicit error handling so bad inputs fail gracefully.',
        ],
        code: {
          title: 'Clean Class Design & Custom Exceptions',
          language: 'python',
          filename: 'oop_ml.py',
          code: `class EmptyInputError(ValueError):
    """Raised when text payload has no usable tokens."""

class TextPreprocessor:
    def __init__(self, lowercase: bool = True):
        self.lowercase = lowercase

    def transform(self, text: str) -> list[str]:
        if not text or not text.strip():
            raise EmptyInputError("Input text cannot be empty")
        cleaned = text.lower() if self.lowercase else text
        return cleaned.split()

try:
    proc = TextPreprocessor()
    print(proc.transform("FastAPI + PyTorch"))
except EmptyInputError as err:
    print(f"Validation failed: {err}")`,
        },
        callout: {
          type: 'tip',
          title: 'Interview Tip: Mutable Default Arguments',
          body: 'Never write `def add_item(x, items=[])`! Default arguments are evaluated once at function definition time. Use `items: list | None = None` and initialize `items = items or []` inside the function.',
        },
      },
    ],
    miniProject: {
      title: 'Daily Expense & Grocery Receipt Cleaner',
      realLifeUseCase: 'Take a messy list of daily expenses, clean the names, group totals by category, and catch invalid negative prices.',
      steps: [
        'Store raw items as a list of `(category, price)` tuples.',
        'Use a list comprehension to clean category names (`.strip().lower()`).',
        'Sum totals into a dictionary by category.',
        'Raise a custom `ValueError` if any price is negative.',
      ],
      starterCode: {
        title: 'Receipt Cleaner Starter',
        language: 'python',
        filename: 'receipt_cleaner.py',
        code: `raw_items = [(" Food ", 12.5), ("travel", 45.0), ("FOOD", 8.0)]
totals: dict[str, float] = {}

for cat, price in raw_items:
    if price < 0:
        raise ValueError(f"Invalid price: {price}")
    clean_cat = cat.strip().lower()
    totals[clean_cat] = totals.get(clean_cat, 0.0) + price

print("Clean Totals:", totals)`,
      },
    },
    quiz: [
      {
        question: 'Which Python data structure gives you fast O(1) key-value lookup, like mapping a word to its token ID?',
        options: ['List', 'Tuple', 'Dictionary (dict)', 'String'],
        correctIndex: 2,
        explanation: 'Dictionaries use hash tables under the hood, making key lookups nearly instant regardless of size.',
      },
      {
        question: 'What does `[x.strip().lower() for x in words if x.strip()]` do?',
        options: [
          'Deletes the original list in memory',
          'Creates a new cleaned list without empty strings',
          'Sorts the list alphabetically',
        ],
        correctIndex: 1,
        explanation: 'List comprehensions build a new list by transforming each item and filtering with the `if` condition.',
      },
    ],
  },
  {
    id: 'advanced-python',
    categoryId: 'python-fastapi',
    title: 'Advanced Python: Decorators, Generators & Asyncio',
    subtitle: 'Memory-efficient streaming, higher-order functions, context managers, type hints, and async I/O.',
    readTime: '10 min',
    level: 'Intermediate',
    tags: ['Decorators', 'Generators', 'Asyncio', 'Type Hints'],
    realLifeExample: {
      title: 'Coffee Shop Barista vs Assembly Line',
      scenario: 'A synchronous barista takes one order, waits 3 minutes for the espresso machine, and only then talks to the next customer. An async barista starts the espresso, takes 5 more orders while it brews, and serves everyone fast!',
      analogy: 'Generators are like a conveyor belt delivering one donut at a time (saving table space), while `async/await` lets one worker juggle multiple waiting tasks.',
    },
    animatedDiagram: {
      title: 'Sync Blocking vs Async Event Loop',
      subtitle: 'See how Python `asyncio` overlaps waiting time across multiple AI API calls.',
      steps: [
        { badge: 'TASK 1', label: 'Start Call A', detail: 'Send prompt A to LLM API and immediately `await` without freezing.' },
        { badge: 'TASK 2', label: 'Start Call B', detail: 'While Call A is waiting on the network, Event Loop starts Call B!' },
        { badge: 'TASK 3', label: 'Start Call C', detail: 'Call C also launches concurrently—all 3 run in parallel over the network.' },
        { badge: 'DONE', label: 'Gather Results', detail: 'All 3 responses return in ~0.3s total instead of 0.9s!' },
      ],
    },
    sections: [
      {
        id: 'generators-decorators',
        heading: 'Generators (yield) & Decorators',
        content: [
          'When training models on gigabytes of text or streaming LLM tokens, loading everything into RAM crashes your process. Generators produce one item lazily at a time.',
          'Decorators wrap functions to add cross-cutting concerns like timing, retries, or caching without duplicating logic.',
        ],
        code: {
          title: 'Lazy Dataset Generator + Retry Decorator',
          language: 'python',
          filename: 'advanced.py',
          code: `import functools
import time
from typing import Iterator

def timer(fn):
    @functools.wraps(fn)
    def wrapper(*args, **kwargs):
        t0 = time.perf_counter()
        result = fn(*args, **kwargs)
        print(f"{fn.__name__} took {time.perf_counter() - t0:.4f}s")
        return result
    return wrapper

def stream_jsonl_lines(lines: list[str]) -> Iterator[str]:
    """Yields cleaned lines lazily with O(1) memory."""
    for line in lines:
        stripped = line.strip()
        if stripped:
            yield stripped

@timer
def process_batch(lines: list[str]) -> int:
    return sum(1 for _ in stream_jsonl_lines(lines))`,
        },
      },
      {
        id: 'async-typing',
        heading: 'Async/Await, Context Managers & Dataclasses',
        content: [
          'LLM and vector-database calls are I/O-bound (waiting on network sockets). Using `asyncio` lets a single Python process run dozens of LLM requests concurrently instead of blocking sequentially.',
        ],
        code: {
          title: 'Concurrent Async LLM Calls with Dataclasses',
          language: 'python',
          filename: 'async_llm.py',
          code: `import asyncio
from dataclasses import dataclass

@dataclass(frozen=True)
class PromptJob:
    id: int
    prompt: str

async def call_llm(job: PromptJob) -> str:
    await asyncio.sleep(0.2)  # Simulates non-blocking network I/O
    return f"[{job.id}] Response for: {job.prompt}"

async def main():
    jobs = [PromptJob(i, f"Explain topic {i}") for i in range(1, 5)]
    # Runs all 4 concurrently (~0.2s total instead of 0.8s!)
    results = await asyncio.gather(*(call_llm(j) for j in jobs))
    print(results)

# asyncio.run(main())`,
        },
        callout: {
          type: 'warning',
          title: 'Async vs CPU-Bound Work',
          body: 'Use `asyncio` for network I/O (OpenAI API, Postgres, Pinecone). For heavy CPU math (tokenizing 10M docs, image resizing), use `ProcessPoolExecutor` or NumPy/PyTorch C++ kernels to bypass the GIL.',
        },
      },
    ],
    miniProject: {
      title: 'Daily Expense & Grocery Receipt Cleaner',
      realLifeUseCase: 'Take a messy list of daily expenses, clean the names, group totals by category, and catch invalid negative prices.',
      steps: [
        'Store raw items as a list of `(category, price)` tuples.',
        'Use a list comprehension to clean category names (`.strip().lower()`).',
        'Sum totals into a dictionary by category.',
        'Raise a custom `ValueError` if any price is negative.',
      ],
      starterCode: {
        title: 'Receipt Cleaner Starter',
        language: 'python',
        filename: 'receipt_cleaner.py',
        code: `raw_items = [(" Food ", 12.5), ("travel", 45.0), ("FOOD", 8.0)]
totals: dict[str, float] = {}

for cat, price in raw_items:
    if price < 0:
        raise ValueError(f"Invalid price: {price}")
    clean_cat = cat.strip().lower()
    totals[clean_cat] = totals.get(clean_cat, 0.0) + price

print("Clean Totals:", totals)`,
      },
    },
    quiz: [
      {
        question: 'Why use `yield` (a generator) instead of returning a giant list when reading a 10GB dataset?',
        options: [
          'It uses O(1) memory by producing one item at a time',
          'It automatically uploads data to the cloud',
          'It converts strings into integers',
        ],
        correctIndex: 0,
        explanation: 'Generators compute and yield one item lazily on demand instead of storing the entire dataset in RAM.',
      },
      {
        question: 'When does `asyncio` speed up your Python AI app the most?',
        options: [
          'When waiting on network calls like LLM APIs or databases',
          'When multiplying huge matrices on a single CPU core',
          'When writing comments in code',
        ],
        correctIndex: 0,
        explanation: 'Asyncio excels at I/O-bound tasks where the program would otherwise sit idle waiting for a network response.',
      },
    ],
  },
  {
    id: 'fastapi-ai',
    categoryId: 'python-fastapi',
    title: 'FastAPI & Pydantic v2 for AI Serving',
    subtitle: 'Type-safe REST APIs, automatic OpenAPI docs, dependency injection, and token streaming.',
    readTime: '9 min',
    level: 'Intermediate',
    tags: ['FastAPI', 'Pydantic', 'Streaming', 'REST API'],
    hasLiveLab: 'fastapi',
    realLifeExample: {
      title: 'Restaurant Waiter Checking Your Order',
      scenario: 'Before sending your order to the kitchen (your AI model), a good waiter checks that you actually picked a dish and valid spice level. FastAPI + Pydantic checks every incoming JSON request before your AI code runs.',
      analogy: 'FastAPI is the fast waiter, and Pydantic is the strict order-form checker that catches typos immediately.',
    },
    sections: [
      {
        id: 'pydantic-routes',
        heading: 'Request Validation with Pydantic v2',
        content: [
          'FastAPI pairs Python type hints with Pydantic v2 (written in Rust) to validate incoming JSON payloads at high speed and auto-generate Swagger UI at `/docs`.',
        ],
        playground: 'fastapi',
        code: {
          title: 'Production FastAPI Inference & Streaming Server',
          language: 'python',
          filename: 'main.py',
          code: `from fastapi import FastAPI, Depends
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field
import asyncio

app = FastAPI(title="AI Inference Service")

class GenerateRequest(BaseModel):
    prompt: str = Field(min_length=3, max_length=4000)
    temperature: float = Field(default=0.7, ge=0.0, le=2.0)
    max_tokens: int = Field(default=256, ge=1, le=4096)

@app.post("/v1/generate")
async def generate(req: GenerateRequest):
    return {"status": "ok", "prompt": req.prompt, "temperature": req.temperature}

@app.post("/v1/chat/stream")
async def stream_chat(req: GenerateRequest):
    async def token_generator():
        for word in f"Streaming answer for {req.prompt}".split():
            yield f"data: {word}\\n\\n"
            await asyncio.sleep(0.05)
    return StreamingResponse(token_generator(), media_type="text/event-stream")`,
        },
      },
    ],
    miniProject: {
      title: 'Spam Shield REST API with FastAPI',
      realLifeUseCase: 'Build a live `/predict` API that checks if an incoming SMS or email looks like spam and returns a confidence score.',
      steps: [
        'Create a `MessageIn(BaseModel)` with `min_length=5`.',
        'Add a `@app.post("/predict")` endpoint.',
        'Return `is_spam` and `confidence` JSON.',
      ],
      starterCode: {
        title: 'FastAPI Spam API',
        language: 'python',
        filename: 'spam_api.py',
        code: `from fastapi import FastAPI
from pydantic import BaseModel, Field

app = FastAPI()

class MessageIn(BaseModel):
    text: str = Field(min_length=5)

@app.post("/predict")
async def predict(msg: MessageIn):
    is_spam = "free prize" in msg.text.lower()
    return {"is_spam": is_spam, "text_length": len(msg.text)}`,
      },
    },
    quiz: [
      {
        question: 'What HTTP status code does FastAPI automatically return when JSON input fails Pydantic validation?',
        options: ['200 OK', '404 Not Found', '422 Unprocessable Entity'],
        correctIndex: 2,
        explanation: 'FastAPI uses Pydantic to validate requests and returns 422 with exact field-level error details if invalid.',
      },
    ],
  },
  {
    id: 'math-gradient-descent',
    categoryId: 'ml-math',
    title: 'Math Foundations & Gradient Descent',
    subtitle: 'Vectors, dot products, cosine similarity, loss functions, and optimization.',
    readTime: '8 min',
    level: 'Beginner',
    tags: ['Linear Algebra', 'Calculus', 'Gradient Descent', 'Loss'],
    hasLiveLab: 'gradient-descent',
    realLifeExample: {
      title: 'Walking Down a Foggy Hill Blindfolded',
      scenario: 'Imagine you are on a foggy mountain trying to reach the lowest valley. You feel the slope under your feet and take a step downhill. Too small a step takes forever; too huge a jump and you overshoot to the other side!',
      analogy: 'The hill height is the Loss, the slope under your feet is the Gradient, and your step size is the Learning Rate (α).',
    },
    sections: [
      {
        id: 'gradient-descent',
        heading: 'How Models Learn: Gradient Descent',
        content: [
          'Training an ML or Deep Learning model means finding weights w that minimize a Loss function L(w). Gradient Descent computes the slope (derivative ∂L/∂w) and steps in the opposite direction: w_new = w - α · (∂L/∂w).',
          'If the learning rate α is too small, training crawls. If α is too large, the optimizer overshoots the valley and diverges!',
        ],
        playground: 'gradient-descent',
        code: {
          title: 'Gradient Descent from Scratch in NumPy',
          language: 'python',
          filename: 'gd_numpy.py',
          code: `import numpy as np

# Minimize L(w) = (w - 3)^2 + 1
w = -1.5
lr = 0.15

for step in range(15):
    grad = 2 * (w - 3)
    w = w - lr * grad
    loss = (w - 3) ** 2 + 1
    print(f"step={step:2d} | w={w:.4f} | loss={loss:.4f}")`,
        },
      },
    ],
    miniProject: {
      title: 'House Price Line-Fitter from Scratch',
      realLifeUseCase: 'Find the best price-per-sqft slope `w` for house prices using only 15 lines of NumPy gradient descent.',
      steps: [
        'Define sample house sizes (in 1000 sqft) and prices.',
        'Compute Mean Squared Error loss and gradient.',
        'Update `w` for 50 steps and watch the loss drop to near zero!',
      ],
      starterCode: {
        title: 'NumPy House Price Fitter',
        language: 'python',
        filename: 'house_gd.py',
        code: `import numpy as np

sqft = np.array([1.0, 2.0, 3.0])
price = np.array([150.0, 300.0, 450.0])  # True slope = 150
w, lr = 10.0, 0.05

for step in range(25):
    pred = w * sqft
    grad = np.mean(2 * (pred - price) * sqft)
    w -= lr * grad
print(f"Learned price per 1000 sqft: \${w:.2f}k")`,
      },
    },
    quiz: [
      {
        question: 'What happens if your Learning Rate (α) is way too large in Gradient Descent?',
        options: [
          'It overshoots the minimum and the loss can diverge',
          'It always finishes in 1 step with 0 error',
          'It turns supervised learning into unsupervised learning',
        ],
        correctIndex: 0,
        explanation: 'A huge learning rate takes giant steps past the valley floor, causing the loss to bounce higher and diverge.',
      },
    ],
  },
  {
    id: 'ml-algorithms',
    categoryId: 'ml-math',
    title: 'Machine Learning: Supervised, Unsupervised & XGBoost',
    subtitle: 'Regression, classification, feature scaling, K-Means, PCA, and gradient boosted trees.',
    readTime: '10 min',
    level: 'Intermediate',
    tags: ['Scikit-Learn', 'XGBoost', 'PCA', 'K-Means'],
    realLifeExample: {
      title: 'Netflix Movie Recommendations & Bank Fraud Alerts',
      scenario: 'When your bank blocks a suspicious card swipe, a Supervised model (like XGBoost) trained on past fraud vs normal swipes makes the call. When Netflix groups viewers with similar tastes without labels, that is Unsupervised K-Means clustering!',
      analogy: 'Supervised ML is studying with an answer key; Unsupervised ML is organizing messy LEGO bricks by color without instructions.',
    },
    animatedDiagram: {
      title: 'Leak-Free ML Training Pipeline',
      subtitle: 'Follow how raw data is split BEFORE scaling so test scores stay 100% honest.',
      steps: [
        { badge: 'SPLIT', label: 'Train / Test Split', detail: 'Lock 20% of data away in a test vault before touching any statistics.' },
        { badge: 'SCALE', label: 'Fit Scaler (Train)', detail: 'Compute mean & std ONLY on the 80% training set.' },
        { badge: 'TRAIN', label: 'Fit XGBoost / RF', detail: 'Train the model on scaled training features.' },
        { badge: 'SCORE', label: 'Evaluate Test', detail: 'Transform test data using train scaler and measure honest accuracy!' },
      ],
    },
    sections: [
      {
        id: 'ml-pipeline',
        heading: 'Preventing Data Leakage with Scikit-Learn Pipelines',
        content: [
          'Always fit scalers and encoders ONLY on the training split—never on the full dataset—otherwise test statistics leak into training.',
        ],
        bulletPoints: [
          { label: 'Supervised Learning', detail: 'Linear/Logistic Regression, SVM, Decision Trees, Random Forest, and XGBoost (dominant on tabular data).' },
          { label: 'Unsupervised Learning', detail: 'K-Means clustering, DBSCAN (density-based), and PCA (dimensionality reduction).' },
          { label: 'Evaluation Metrics', detail: 'Use F1 / PR-AUC for imbalanced classification; RMSE / R² for regression.' },
        ],
        code: {
          title: 'Leak-Free Scikit-Learn Pipeline',
          language: 'python',
          filename: 'ml_pipeline.py',
          code: `from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestClassifier
from sklearn.datasets import load_iris

X, y = load_iris(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

pipe = Pipeline([
    ("scaler", StandardScaler()),
    ("clf", RandomForestClassifier(n_estimators=100, random_state=42)),
])

pipe.fit(X_train, y_train)
print(f"Test Accuracy: {pipe.score(X_test, y_test):.3f}")`,
        },
      },
    ],
    miniProject: {
      title: 'Customer Churn Predictor with Scikit-Learn',
      realLifeUseCase: 'Predict whether a subscription user is likely to cancel next month so support can offer a retention discount.',
      steps: [
        'Split customer features into 80% train and 20% test.',
        'Wrap `StandardScaler` and `RandomForestClassifier` inside a `Pipeline`.',
        'Print test accuracy and feature importances.',
      ],
      starterCode: {
        title: 'Churn Pipeline Starter',
        language: 'python',
        filename: 'churn_ml.py',
        code: `from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestClassifier
import numpy as np

X = np.array([[1, 20], [12, 80], [2, 15], [24, 95]])  # [months, usage_score]
y = np.array([1, 0, 1, 0])  # 1 = churned, 0 = stayed

pipe = Pipeline([("scale", StandardScaler()), ("rf", RandomForestClassifier(random_state=42))])
pipe.fit(X, y)
print("New user churn prediction:", pipe.predict([[3, 25]]))`,
      },
    },
    quiz: [
      {
        question: 'Why must you fit `StandardScaler` ONLY on `X_train` and not on the whole dataset?',
        options: [
          'To prevent data leakage from test data into training',
          'Because `StandardScaler` crashes on test data',
          'To make the CSV file smaller',
        ],
        correctIndex: 0,
        explanation: 'Fitting on the full dataset leaks test mean/variance into training, giving overly optimistic fake accuracy.',
      },
    ],
  },
];
