import { AcademyTopic } from '../types/academy';

export const MODULE_1_PART_C: AcademyTopic[] = [
  {
    id: 'py-exceptions-files',
    moduleId: 'mod-1',
    order: 9,
    title: 'Exception Handling & File Handling',
    estimatedMinutes: 14,
    difficulty: 'Intermediate',
    skillTag: 'Files & Errors',
    whatIsIt: 'Exception handling (`try/except`) prevents crashes when unexpected errors happen, and File Handling (`with open(...)`) reads and saves text/JSON files safely.',
    whyWeNeedIt: 'AI apps read datasets from disk and call external APIs that can fail or time out—`try/except` keeps your app running gracefully.',
    easyEnglish: [
      'Put risky code inside `try:`. If an error happens, Python jumps to `except:` instead of crashing.',
      'Always open files with `with open("file.txt", "w") as f:`—the `with` block automatically closes the file even if an error happens.',
    ],
    realWorldExample: {
      title: 'Saving Chat History & Handling Missing Files',
      story: 'When an app tries to load `settings.json` on first launch, the file might not exist yet. `try/except FileNotFoundError` catches that and creates default settings!',
    },
    syntax: `try:\n    with open("data.txt", "r") as f:\n        content = f.read()\nexcept FileNotFoundError:\n    print("File missing, using defaults")`,
    codeExample: `try:
    num = int("abc")
except ValueError as err:
    print("Caught conversion error:", err)
finally:
    print("Cleanup complete.")`,
    lineByLine: [
      { line: 'try:', explanation: 'Starts a protected block where errors can be caught.' },
      { line: 'num = int("abc")', explanation: 'Raises a `ValueError` because `"abc"` is not a number.' },
      { line: 'except ValueError as err:', explanation: 'Catches only `ValueError` and prints a friendly message.' },
      { line: 'finally:', explanation: 'Always runs at the end—whether an error happened or not.' },
    ],
    expectedOutput: `Caught conversion error: invalid literal for int() with base 10: 'abc'
Cleanup complete.`,
    commonMistakes: [
      { mistake: 'Writing bare `except:` without specifying the error type', fix: 'Catch specific exceptions like `except ValueError:` or `except FileNotFoundError:` so you do not hide real bugs.' },
    ],
    exercise: {
      title: 'Safe Division Guard',
      prompt: 'Wrap `10 / 0` in a `try/except ZeroDivisionError:` block and print `"Cannot divide by zero"`.',
      starterCode: `try:\n    print(10 / 0)\nexcept Exception:\n    print("Fix me")`,
      hint: 'Catch `ZeroDivisionError` and print `"Cannot divide by zero"`.',
      solutionCode: `try:\n    print(10 / 0)\nexcept ZeroDivisionError:\n    print("Cannot divide by zero")`,
      expectedContains: 'Cannot divide by zero',
    },
    quizzes: [
      {
        level: 'Beginner',
        question: 'Why should we use `with open(...) as f:` instead of just `open(...)`?',
        options: [
          'It automatically closes the file when the block finishes',
          'It makes the file 10x larger',
          'It converts text to images',
        ],
        correctIndex: 0,
        explanation: 'The `with` context manager guarantees the file handle is closed cleanly.',
      },
      {
        level: 'Intermediate',
        question: 'When does a `finally:` block execute?',
        options: [
          'Only when an error occurs',
          'Only when no error occurs',
          'Always—whether an exception occurred or not',
        ],
        correctIndex: 2,
        explanation: '`finally` always executes for cleanup like closing DB connections.',
      },
      {
        level: 'Intermediate',
        question: 'Which exception is raised when you try `int("hello")`?',
        options: ['KeyError', 'ValueError', 'IndexError'],
        correctIndex: 1,
        explanation: 'Passing an invalid string value to `int()` raises `ValueError`.',
      },
    ],
    miniProject: {
      title: 'Safe Expense Logger',
      description: 'Parse user expense entries safely, skipping bad lines with `try/except ValueError`.',
      steps: ['Loop over raw strings like `["12.5", "bad", "8.0"]`.', 'Use `try/except ValueError` to sum only valid floats.'],
      code: `entries = ["12.5", "oops", "8.0"]\ntotal = 0.0\nfor e in entries:\n    try:\n        total += float(e)\n    except ValueError:\n        print("Skipping invalid:", e)\nprint("Total:", total)`,
    },
    interviewQA: [
      {
        question: 'What is a Context Manager in Python?',
        answer: 'An object implementing `__enter__` and `__exit__` (used via `with`) to manage resources like files, locks, or DB sessions safely.',
      },
    ],
    summaryNotes: [
      'Use `try/except SpecificError` to handle failures gracefully.',
      'Use `with open(...)` so files always close automatically.',
    ],
  },
  {
    id: 'py-oop-advanced',
    moduleId: 'mod-1',
    order: 10,
    title: 'OOP, Generators & Decorators',
    estimatedMinutes: 18,
    difficulty: 'Intermediate',
    skillTag: 'OOP & Generators',
    whatIsIt: 'Object-Oriented Programming (Classes & Inheritance) bundles data + behavior together; Generators (`yield`) stream data lazily; Decorators (`@`) wrap functions with extra superpowers.',
    whyWeNeedIt: 'PyTorch models are classes inheriting from `nn.Module`, LLM token streams use generators, and FastAPI routes use `@app.post(...)` decorators!',
    easyEnglish: [
      '**Class**: A blueprint (like a car design). **Object**: An actual car built from that blueprint.',
      '**Inheritance**: A `Dog` class inheriting shared traits from an `Animal` class.',
      '**Generator (`yield`)**: Gives one item at a time instead of storing millions in RAM.',
      '**Decorator (`@timer`)**: A wrapper that adds timing, logging, or auth around any function.',
    ],
    realWorldExample: {
      title: 'Building AI Agents as Reusable Classes',
      story: 'Just like every smartphone shares a base blueprint (screen, battery) while adding custom cameras, a `ResearchAgent` class inherits memory and logging from `BaseAgent`.',
    },
    visualDiagram: {
      title: 'How Class Inheritance & Generators Work',
      subtitle: 'Follow how a Child Class inherits from a Base Class and streams outputs with `yield`.',
      steps: [
        { badge: 'BLUEPRINT', label: 'BaseModel Class', detail: 'Defines shared `__init__` and `predict()` structure.' },
        { badge: 'INHERIT', label: 'ChatBot(BaseModel)', detail: 'Inherits base features and overrides `predict()`.' },
        { badge: 'STREAM', label: 'yield token', detail: 'Streams words one by one instead of blocking RAM.' },
        { badge: 'WRAP', label: '@timer Decorator', detail: 'Automatically logs how fast the prediction ran!' },
      ],
    },
    syntax: `class Agent:\n    def __init__(self, name: str):\n        self.name = name\n\n    def greet(self) -> str:\n        return f"Hi, I am {self.name}"`,
    codeExample: `class BaseAgent:
    def __init__(self, name: str):
        self.name = name

    def role(self) -> str:
        return "General Assistant"

class CodingAgent(BaseAgent):
    def role(self) -> str:  # Polymorphism (overrides parent)
        return "Python & AI Specialist"

bot = CodingAgent("Astra")
print(bot.name, "->", bot.role())`,
    lineByLine: [
      { line: 'class BaseAgent:', explanation: 'Defines the parent blueprint class.' },
      { line: 'def __init__(self, name: str):', explanation: 'Constructor method that runs when you create `BaseAgent("...")`.' },
      { line: 'class CodingAgent(BaseAgent):', explanation: '`CodingAgent` inherits `__init__` from `BaseAgent`.' },
      { line: 'def role(self) -> str:', explanation: 'Overrides `role()`—an example of polymorphism.' },
    ],
    expectedOutput: `Astra -> Python & AI Specialist`,
    commonMistakes: [
      { mistake: 'Forgetting `self` as the first parameter of class methods', fix: 'Every instance method in Python must take `self` first: `def greet(self):`.' },
    ],
    exercise: {
      title: 'Create a Library Book Class',
      prompt: 'Create a `Book` class with `title` and `author`, then create `b = Book("AI 101", "Maya")` and print `b.title`.',
      starterCode: `class Book:\n    def __init__(self, title, author):\n        self.title = title\n        self.author = author\n\n# Create b and print b.title`,
      hint: 'Write `b = Book("AI 101", "Maya")` and `print(b.title)`.',
      solutionCode: `class Book:\n    def __init__(self, title, author):\n        self.title = title\n        self.author = author\n\nb = Book("AI 101", "Maya")\nprint(b.title)`,
      expectedContains: 'AI 101',
    },
    quizzes: [
      {
        level: 'Beginner',
        question: 'What is `__init__` inside a Python class?',
        options: [
          'The constructor method called automatically when a new object is created',
          'A loop that deletes objects',
          'A decorator for FastAPI',
        ],
        correctIndex: 0,
        explanation: '`__init__` initializes the new object’s attributes (like `self.name`).',
      },
      {
        level: 'Intermediate',
        question: 'What does `yield` do inside a Python function?',
        options: [
          'Turns the function into a memory-efficient generator that produces one item at a time',
          'Exits Python completely',
          'Converts a class into a dictionary',
        ],
        correctIndex: 0,
        explanation: 'Generators pause at each `yield` and resume on the next iteration.',
      },
      {
        level: 'Intermediate',
        question: 'What is Polymorphism in OOP?',
        options: [
          'Different classes implementing the same method name (like `.role()`) with their own behavior',
          'Using only global variables',
          'Writing code without functions',
        ],
        correctIndex: 0,
        explanation: 'Polymorphism lets child classes customize inherited methods while keeping a shared interface.',
      },
    ],
    miniProject: {
      title: 'Library Management System (OOP)',
      description: 'Model `Book` and `Library` classes to add books, borrow them, and list available titles.',
      steps: ['Create `Book(title, available=True)`.', 'Create `Library` with `borrow(title)` method.'],
      code: `class Book:\n    def __init__(self, title: str):\n        self.title = title\n        self.available = True\n\nb = Book("Python for AI")\nb.available = False\nprint(b.title, "available?", b.available)`,
    },
    interviewQA: [
      {
        question: 'What is a Decorator in Python and where is it used in AI engineering?',
        answer: 'A decorator is a function that wraps another function to extend its behavior without modifying its code. FastAPI uses `@app.post("/predict")` and LangChain uses `@tool` decorators.',
      },
    ],
    summaryNotes: [
      'Classes are blueprints; objects are instances.',
      'Inheritance shares code; Polymorphism customizes method behavior.',
      'Generators (`yield`) stream data lazily; Decorators (`@`) wrap functions.',
    ],
  },
];
