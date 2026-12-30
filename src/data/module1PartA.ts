import { AcademyTopic } from '../types/academy';

export const MODULE_1_PART_A: AcademyTopic[] = [
  {
    id: 'py-what-is-python',
    moduleId: 'mod-1',
    order: 1,
    title: 'What is Python? & Your First Program',
    estimatedMinutes: 10,
    difficulty: 'Beginner',
    skillTag: 'Python Basics',
    whatIsIt: 'Python is a popular, beginner-friendly programming language that reads almost like plain English.',
    whyWeNeedIt: 'Almost every modern AI tool—PyTorch, TensorFlow, LangChain, FastAPI, and OpenAI SDKs—is built for Python first.',
    easyEnglish: [
      'A programming language is simply how humans give step-by-step instructions to a computer.',
      'Unlike older languages filled with curly braces and semicolons, Python uses clean indentation and simple words like `print`, `if`, and `for`.',
      'To start on your computer, you install Python from python.org and write code inside VS Code (a free code editor). Here, you can also run Python right in your browser!',
    ],
    realWorldExample: {
      title: 'Writing a Recipe for a Kitchen Assistant',
      story: 'Imagine telling a helper: "Step 1: Boil water. Step 2: Add tea leaves." Python works the exact same way—it reads your file from top to bottom, executing one clear line at a time.',
    },
    visualDiagram: {
      title: 'How Python Runs Your Code',
      subtitle: 'Watch what happens when you click Run on a Python script.',
      steps: [
        { badge: 'YOU WRITE', label: 'hello.py', detail: 'You write human-friendly code: print("Hello AI!")' },
        { badge: 'INTERPRETER', label: 'Python Engine', detail: 'Python reads your code line by line and checks for syntax errors.' },
        { badge: 'CPU', label: 'Computer Runs', detail: 'The computer executes the instruction immediately.' },
        { badge: 'OUTPUT', label: 'Screen Prints', detail: 'You see `Hello AI!` printed in your terminal.' },
      ],
    },
    syntax: `print("Your message here")`,
    codeExample: `# My very first Python program
print("Welcome to AI Developer Academy!")
print("I am learning Python from zero.")`,
    lineByLine: [
      { line: '# My very first Python program', explanation: 'Lines starting with `#` are comments. Python ignores them—they are notes for humans.' },
      { line: 'print("Welcome to AI Developer Academy!")', explanation: '`print()` is a built-in command that displays text on the screen.' },
      { line: 'print("I am learning Python from zero.")', explanation: 'Text inside quotes `"..."` is called a string. Python prints the second line right below the first.' },
    ],
    expectedOutput: `Welcome to AI Developer Academy!
I am learning Python from zero.`,
    commonMistakes: [
      { mistake: 'Forgetting quotes around text: `print(Hello)`', fix: 'Always wrap text in quotes: `print("Hello")`.' },
      { mistake: 'Using capital `Print("Hi")`', fix: 'Python is case-sensitive! Always write lowercase `print(...)`.' },
    ],
    exercise: {
      title: 'Print Your AI Goal',
      prompt: 'Write a Python program that prints `Hello, AI World!` on the first line and your name on the second line.',
      starterCode: `# Edit below and click Run Python!\nprint("Hello, ___")`,
      hint: 'Use two `print("...")` statements, one on each line.',
      solutionCode: `print("Hello, AI World!")\nprint("Future AI Engineer")`,
      expectedContains: 'Hello, AI World!',
    },
    quizzes: [
      {
        level: 'Beginner',
        question: 'Which symbol starts a human-readable comment in Python?',
        options: ['//', '#', '<!--'],
        correctIndex: 1,
        explanation: 'In Python, `#` starts a single-line comment that the interpreter ignores.',
      },
      {
        level: 'Beginner',
        question: 'What happens if you write `Print("Hi")` with a capital P?',
        options: ['It prints Hi in bold', 'Python raises a NameError because Python is case-sensitive', 'It saves the file'],
        correctIndex: 1,
        explanation: 'Built-in functions like `print` must be lowercase.',
      },
      {
        level: 'Intermediate',
        question: 'Why is Python the #1 language for AI and Machine Learning?',
        options: [
          'It has simple English-like syntax and a massive ecosystem (NumPy, PyTorch, FastAPI, LangChain)',
          'It only runs on phones',
          'It does not use variables',
        ],
        correctIndex: 0,
        explanation: 'Python combines easy readability with fast C/C++ AI libraries underneath.',
      },
    ],
    miniProject: {
      title: 'Personal AI Welcome Banner',
      description: 'Create a neat terminal welcome card introducing yourself and your learning goal.',
      steps: ['Print a top border of `=` signs.', 'Print your name and target role.', 'Print a bottom border of `=` signs.'],
      code: `print("==============================")
print("Name: Alex | Goal: AI Engineer")
print("==============================")`,
    },
    interviewQA: [
      {
        question: 'Is Python a compiled or interpreted language?',
        answer: 'Python is primarily an interpreted language: source code (`.py`) is compiled to bytecode and executed line-by-line by the Python Virtual Machine (PVM).',
      },
    ],
    summaryNotes: [
      'Python is readable, beginner-friendly, and powers modern AI.',
      'Use `print("text")` to display output.',
      'Use `#` for comments and watch capitalization carefully.',
    ],
  },
  {
    id: 'py-variables-types',
    moduleId: 'mod-1',
    order: 2,
    title: 'Variables and Data Types',
    estimatedMinutes: 12,
    difficulty: 'Beginner',
    skillTag: 'Variables & Types',
    whatIsIt: 'A variable is a labeled box in computer memory that stores a value, like a number, a name, or a true/false flag.',
    whyWeNeedIt: 'AI apps constantly store data—user prompts (strings), model accuracy (floats), token counts (integers), and login status (booleans).',
    easyEnglish: [
      'Think of a variable like a sticky note on a jar: you write `age = 25`, and now whenever you say `age`, Python remembers `25`.',
      'Python has 4 basic data types you will use every day: `int` (whole numbers like `10`), `float` (decimals like `3.14`), `str` (text like `"Alex"`), and `bool` (`True` or `False`).',
    ],
    realWorldExample: {
      title: 'Your Online Shopping Profile',
      story: 'On Amazon, your account stores `username = "Priya"` (str), `items_in_cart = 3` (int), `total_price = 49.99` (float), and `is_prime_member = True` (bool).',
    },
    syntax: `variable_name = value`,
    codeExample: `student_name = "Maya"      # str (text)
lessons_done = 2           # int (whole number)
accuracy = 0.94            # float (decimal)
is_ready = True            # bool (True/False)

print(student_name, type(student_name))
print(accuracy, type(accuracy))`,
    lineByLine: [
      { line: 'student_name = "Maya"', explanation: 'Creates a string variable named `student_name`.' },
      { line: 'lessons_done = 2', explanation: 'Creates an integer variable `lessons_done`.' },
      { line: 'accuracy = 0.94', explanation: 'Creates a floating-point (decimal) variable.' },
      { line: 'is_ready = True', explanation: 'Creates a boolean (`True` or `False`, always capitalized!).' },
      { line: 'print(student_name, type(student_name))', explanation: '`type()` tells you what kind of data is inside the variable.' },
    ],
    expectedOutput: `Maya <class 'str'>
0.94 <class 'float'>`,
    commonMistakes: [
      { mistake: 'Writing `true` instead of `True`', fix: 'Booleans in Python must start with capital letters: `True` and `False`.' },
      { mistake: 'Starting variable names with a number: `1st_score = 10`', fix: 'Start names with a letter or underscore: `first_score = 10`.' },
    ],
    exercise: {
      title: 'Create AI Model Config Variables',
      prompt: 'Create `model_name = "gpt-4o"`, `max_tokens = 256`, and `temperature = 0.2`, then print all three.',
      starterCode: `model_name = "___"\nmax_tokens = 0\ntemperature = 0.0\nprint(model_name, max_tokens, temperature)`,
      hint: 'Replace the placeholder values and run the code.',
      solutionCode: `model_name = "gpt-4o"\nmax_tokens = 256\ntemperature = 0.2\nprint(model_name, max_tokens, temperature)`,
      expectedContains: 'gpt-4o 256 0.2',
    },
    quizzes: [
      {
        level: 'Beginner',
        question: 'What is the data type of `score = 98.5`?',
        options: ['int', 'float', 'str', 'bool'],
        correctIndex: 1,
        explanation: 'Numbers with a decimal point are `float` in Python.',
      },
      {
        level: 'Beginner',
        question: 'Which variable name is INVALID in Python?',
        options: ['user_age', '_score', '2nd_place', 'totalPrice'],
        correctIndex: 2,
        explanation: 'Variable names cannot start with a digit (`2`).',
      },
      {
        level: 'Intermediate',
        question: 'What does `type("100")` return?',
        options: ["<class 'int'>", "<class 'str'>", "<class 'float'>"],
        correctIndex: 1,
        explanation: 'Anything inside quotes `"100"` is a string (`str`), not a number!',
      },
    ],
    miniProject: {
      title: 'AI Student Profile Card',
      description: 'Store your name, age, target AI salary/goal, and print a formatted summary.',
      steps: ['Define 4 variables using str, int, float, and bool.', 'Print each variable with its `type()`.'],
      code: `name = "Sam"\nhours_per_week = 10\nprogress = 12.5\nis_committed = True\nprint(f"{name} | {hours_per_week}h/wk | {progress}% | Ready: {is_committed}")`,
    },
    interviewQA: [
      {
        question: 'What does "Python is dynamically typed" mean?',
        answer: 'You do not have to declare variable types ahead of time (`int x = 5`). Python figures out the type automatically at runtime based on the assigned value.',
      },
    ],
    summaryNotes: [
      '4 core types: `int`, `float`, `str`, `bool`.',
      'Use `type(x)` to inspect any variable’s type.',
      'Use `snake_case` for clean Python variable names.',
    ],
  },
  {
    id: 'py-io-operators',
    moduleId: 'mod-1',
    order: 3,
    title: 'Input, Output & Operators',
    estimatedMinutes: 12,
    difficulty: 'Beginner',
    skillTag: 'Operators & F-Strings',
    whatIsIt: 'Operators let you do math (`+`, `-`, `*`, `/`, `**`) and compare values (`==`, `>`, `<`), while f-strings format clean output.',
    whyWeNeedIt: 'AI models rely on math calculations (like computing averages, losses, and percentages) and comparisons to make decisions.',
    easyEnglish: [
      'Arithmetic operators work like a calculator: `+` adds, `-` subtracts, `*` multiplies, `/` divides, and `**` raises to a power (like `2 ** 3 = 8`).',
      'Comparison operators (`==`, `!=`, `>`, `<`) return `True` or `False`. Notice `=` assigns a value, while `==` checks if two things are equal!',
      'F-strings (`f"Score: {score}"`) let you drop variables straight into text cleanly.',
    ],
    realWorldExample: {
      title: 'Splitting a Pizza Bill with Friends',
      story: 'If a pizza costs `$24` and `4` friends share it with a `10%` tip, Python computes `total = 24 * 1.10` and `per_person = total / 4` in one line!',
    },
    syntax: `result = a + b\nprint(f"Total is {result}")`,
    codeExample: `correct = 18
total = 20
accuracy = (correct / total) * 100

print(f"Accuracy: {accuracy}%")
print("Passed (>= 80%)?", accuracy >= 80)`,
    lineByLine: [
      { line: 'correct = 18', explanation: 'Stores number of correct quiz answers.' },
      { line: 'accuracy = (correct / total) * 100', explanation: 'Divides 18 by 20 (0.9) and multiplies by 100 to get 90.0.' },
      { line: 'print(f"Accuracy: {accuracy}%")', explanation: 'Uses an f-string to insert `accuracy` inside the text.' },
      { line: 'print("Passed (>= 80%)?", accuracy >= 80)', explanation: '`>=` checks if 90.0 is greater than or equal to 80, printing `True`.' },
    ],
    expectedOutput: `Accuracy: 90.0%
Passed (>= 80%)? True`,
    commonMistakes: [
      { mistake: 'Using `=` instead of `==` to compare values', fix: '`x = 5` assigns 5; `x == 5` asks "is x equal to 5?".' },
      { mistake: 'Forgetting `f` before the quotes: `print("Hi {name}")`', fix: 'Add `f`: `print(f"Hi {name}")`.' },
    ],
    exercise: {
      title: 'Bill & Tip Calculator',
      prompt: 'Given `bill = 50` and `tip_percent = 10`, calculate `total = bill + (bill * tip_percent / 100)` and print `Total: 55.0`.',
      starterCode: `bill = 50\ntip_percent = 10\ntotal = 0\nprint(f"Total: {total}")`,
      hint: 'Compute `total = bill + (bill * tip_percent / 100)`.',
      solutionCode: `bill = 50\ntip_percent = 10\ntotal = bill + (bill * tip_percent / 100)\nprint(f"Total: {total}")`,
      expectedContains: 'Total: 55.0',
    },
    quizzes: [
      {
        level: 'Beginner',
        question: 'What is `2 ** 4` in Python?',
        options: ['8', '16', '6'],
        correctIndex: 1,
        explanation: '`**` is the exponent (power) operator: 2 × 2 × 2 × 2 = 16.',
      },
      {
        level: 'Beginner',
        question: 'What does `10 == 10` evaluate to?',
        options: ['10', 'True', 'Error'],
        correctIndex: 1,
        explanation: '`==` compares two values and returns a boolean (`True` or `False`).',
      },
      {
        level: 'Intermediate',
        question: 'What is the difference between `/` and `//` in Python?',
        options: [
          '`/` gives a float (5 / 2 = 2.5), while `//` does floor division (5 // 2 = 2)',
          'They are identical',
          '`//` is only for strings',
        ],
        correctIndex: 0,
        explanation: 'Floor division `//` drops the decimal remainder and returns the integer quotient.',
      },
    ],
    miniProject: {
      title: 'Simple Calculator',
      description: 'Build a mini calculator that computes sum, difference, product, and division for two numbers.',
      steps: ['Set `a = 12` and `b = 4`.', 'Compute `+`, `-`, `*`, `/` and print each with f-strings.'],
      code: `a, b = 12, 4\nprint(f"{a} + {b} = {a + b}")\nprint(f"{a} * {b} = {a * b}")`,
    },
    interviewQA: [
      {
        question: 'What is the modulo operator `%` used for?',
        answer: 'It returns the remainder of a division (e.g., `7 % 2 == 1`). It is commonly used to check if a number is even (`n % 2 == 0`).',
      },
    ],
    summaryNotes: [
      'Use `**` for powers, `//` for floor division, and `%` for remainders.',
      'Use `==` to compare, `=` to assign.',
      'Use `f"...{var}..."` for clean string formatting.',
    ],
  },
  {
    id: 'py-strings',
    moduleId: 'mod-1',
    order: 4,
    title: 'Strings and String Methods',
    estimatedMinutes: 12,
    difficulty: 'Beginner',
    skillTag: 'Strings & Text',
    whatIsIt: 'Strings are sequences of characters (text) that come with built-in tools to clean, split, search, and transform words.',
    whyWeNeedIt: 'Chatbots, search engines, and NLP models all start by cleaning messy user text—removing spaces, lowercasing, and splitting sentences into words.',
    easyEnglish: [
      'In Python, text inside single `\'...\'` or double `"..."` quotes is a string.',
      'Useful methods include `.strip()` (removes outer spaces), `.lower()` (makes lowercase), `.replace(old, new)`, and `.split()` (breaks a sentence into a list of words).',
    ],
    realWorldExample: {
      title: 'Cleaning User Search Queries',
      story: 'If a user types `"  What IS Python?  "` into a search bar, `.strip().lower()` turns it into `"what is python?"` so your search engine matches it accurately.',
    },
    syntax: `clean = text.strip().lower()\nwords = clean.split()`,
    codeExample: `raw_prompt = "   Hello AI World!   "
clean = raw_prompt.strip().lower()
words = clean.split()

print("Cleaned:", clean)
print("Word count:", len(words))`,
    lineByLine: [
      { line: 'raw_prompt = "   Hello AI World!   "', explanation: 'A string with extra spaces at the start and end.' },
      { line: 'clean = raw_prompt.strip().lower()', explanation: 'Chains `.strip()` and `.lower()` to trim spaces and lowercase.' },
      { line: 'words = clean.split()', explanation: 'Splits the sentence at spaces into `["hello", "ai", "world!"]`.' },
      { line: 'print("Word count:", len(words))', explanation: '`len()` counts how many words are in the list (3).' },
    ],
    expectedOutput: `Cleaned: hello ai world!
Word count: 3`,
    commonMistakes: [
      { mistake: 'Calling `text.lower()` without saving it: `text.lower(); print(text)`', fix: 'Strings are immutable! Save the result: `text = text.lower()`.' },
    ],
    exercise: {
      title: 'Clean & Split a User Prompt',
      prompt: 'Clean `"  LEARN Python AI  "` using `.strip().lower()` and print the result.',
      starterCode: `text = "  LEARN Python AI  "\nclean = text\nprint(clean)`,
      hint: 'Use `text.strip().lower()`.',
      solutionCode: `text = "  LEARN Python AI  "\nclean = text.strip().lower()\nprint(clean)`,
      expectedContains: 'learn python ai',
    },
    quizzes: [
      {
        level: 'Beginner',
        question: 'What does `"  hi  ".strip()` return?',
        options: ['"hi"', '"  hi  "', '"HI"'],
        correctIndex: 0,
        explanation: '`.strip()` removes leading and trailing whitespace.',
      },
      {
        level: 'Beginner',
        question: 'What does `"a b c".split()` return?',
        options: ['"abc"', '["a", "b", "c"]', '3'],
        correctIndex: 1,
        explanation: '`.split()` breaks a string into a list of substrings.',
      },
      {
        level: 'Intermediate',
        question: 'Why does `s = "cat"; s.upper(); print(s)` still print `"cat"`?',
        options: [
          'Strings in Python are immutable, so `.upper()` returns a new string instead of changing `s`',
          'Python ignores `.upper()`',
          'Strings cannot be printed',
        ],
        correctIndex: 0,
        explanation: 'You must assign `s = s.upper()` to keep the uppercase version.',
      },
    ],
    miniProject: {
      title: 'Prompt Word & Character Counter',
      description: 'Build a tiny token/word counter that cleans user input and reports word & character count.',
      steps: ['Clean the input with `.strip()`.', 'Split into words with `.split()`.', 'Print character and word counts.'],
      code: `prompt = "  Build an AI agent with Python  "\nclean = prompt.strip()\nprint("Chars:", len(clean), "| Words:", len(clean.split()))`,
    },
    interviewQA: [
      {
        question: 'Are Python strings mutable or immutable?',
        answer: 'Immutable—once created, a string cannot be modified in place. Methods like `.replace()` or `.lower()` always return a new string.',
      },
    ],
    summaryNotes: [
      '`.strip()` trims spaces; `.lower()` lowercases; `.split()` breaks into words.',
      'Strings are immutable—always assign the returned value.',
    ],
  },
];
