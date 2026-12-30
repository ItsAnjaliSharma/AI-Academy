import { AcademyTopic, RevisionTest } from '../types/academy';

export const MODULE_1_PART_B: AcademyTopic[] = [
  {
    id: 'py-if-else',
    moduleId: 'mod-1',
    order: 5,
    title: 'If, Elif and Else (Decision Making)',
    estimatedMinutes: 12,
    difficulty: 'Beginner',
    skillTag: 'Conditionals',
    whatIsIt: 'Conditionals (`if`, `elif`, `else`) let your program choose different paths based on whether a condition is `True` or `False`.',
    whyWeNeedIt: 'AI apps make decisions constantly: "If confidence > 0.8, auto-reply; else if confidence > 0.5, ask human; else reject."',
    easyEnglish: [
      '`if` checks the first condition. If it is `True`, Python runs the indented block below it.',
      '`elif` (short for "else if") checks a backup condition if the first was `False`.',
      '`else` runs when none of the above conditions were `True`.',
    ],
    realWorldExample: {
      title: 'Traffic Light Decision',
      story: 'If the light is `"green"`, you drive. `elif` it is `"yellow"`, you slow down. `else`, you stop!',
    },
    syntax: `if condition:\n    do_something()\nelif other_condition:\n    do_other()\nelse:\n    do_fallback()`,
    codeExample: `confidence = 0.72

if confidence >= 0.85:
    print("Auto-approve AI answer")
elif confidence >= 0.50:
    print("Ask human to review")
else:
    print("Reject and ask user to rephrase")`,
    lineByLine: [
      { line: 'confidence = 0.72', explanation: 'Sets the AI model confidence score.' },
      { line: 'if confidence >= 0.85:', explanation: '0.72 >= 0.85 is False, so Python skips this block.' },
      { line: 'elif confidence >= 0.50:', explanation: '0.72 >= 0.50 is True! Python runs this block and skips `else`.' },
    ],
    expectedOutput: `Ask human to review`,
    commonMistakes: [
      { mistake: 'Forgetting the colon `:` at the end of `if condition:`', fix: 'Always end `if`, `elif`, and `else` lines with `:`.' },
      { mistake: 'Forgetting to indent the code inside `if` by 4 spaces', fix: 'Python uses indentation (4 spaces) to know which lines belong inside the `if`.' },
    ],
    exercise: {
      title: 'Number Guessing Checker',
      prompt: 'Set `secret = 7` and `guess = 7`. Print `"You win!"` if `guess == secret`, otherwise `"Try again"`.',
      starterCode: `secret = 7\nguess = 7\nif guess == 0:\n    print("You win!")\nelse:\n    print("Try again")`,
      hint: 'Change `guess == 0` to `guess == secret`.',
      solutionCode: `secret = 7\nguess = 7\nif guess == secret:\n    print("You win!")\nelse:\n    print("Try again")`,
      expectedContains: 'You win!',
    },
    quizzes: [
      {
        level: 'Beginner',
        question: 'What does `elif` stand for in Python?',
        options: ['Else If', 'End Loop If', 'Every Line If'],
        correctIndex: 0,
        explanation: '`elif` means "else if", letting you chain multiple conditions cleanly.',
      },
      {
        level: 'Beginner',
        question: 'How does Python know which lines belong inside an `if` block?',
        options: ['Curly braces { }', 'Indentation (4 spaces)', 'Semicolons ;'],
        correctIndex: 1,
        explanation: 'Python uses indentation instead of curly braces.',
      },
      {
        level: 'Intermediate',
        question: 'If `x = 10` and you write `if x > 5: ... elif x > 8: ...`, which block runs?',
        options: ['Only the first (`x > 5`)', 'Both blocks', 'Only `x > 8`'],
        correctIndex: 0,
        explanation: 'As soon as one `if/elif` is True, Python runs it and skips the rest of the chain.',
      },
    ],
    miniProject: {
      title: 'Number Guessing Game',
      description: 'Compare a user guess against a secret number and give High/Low/Win hints.',
      steps: ['Pick a `secret` number.', 'Check if `guess == secret`, `guess > secret`, or `else`.'],
      code: `secret, guess = 7, 5\nif guess == secret:\n    print("Correct!")\nelif guess > secret:\n    print("Too high!")\nelse:\n    print("Too low!")`,
    },
    interviewQA: [
      {
        question: 'What is a ternary (one-line) if-else expression in Python?',
        answer: '`status = "Pass" if score >= 50 else "Fail"` — great for simple inline assignments.',
      },
    ],
    summaryNotes: [
      'Use `if`, `elif`, `else` for branching logic.',
      'Always end condition lines with `:` and indent 4 spaces.',
    ],
  },
  {
    id: 'py-loops',
    moduleId: 'mod-1',
    order: 6,
    title: 'For and While Loops',
    estimatedMinutes: 14,
    difficulty: 'Beginner',
    skillTag: 'Loops',
    whatIsIt: 'Loops let you repeat a block of code automatically—either for every item in a list (`for`) or while a condition stays true (`while`).',
    whyWeNeedIt: 'Training an AI model for 100 epochs, reading 10,000 emails, or streaming tokens one by one all use loops!',
    easyEnglish: [
      'Use a `for` loop when you know how many times to repeat (e.g., `for epoch in range(5):` or `for word in words:`).',
      'Use a `while` loop when you want to keep going until something changes (e.g., `while tries < 3:`).',
      '`break` stops a loop early; `continue` skips to the next turn.',
    ],
    realWorldExample: {
      title: 'Washing Dishes vs Playing Until You Win',
      story: 'Washing 5 plates is a `for` loop (you know there are 5 plates). Playing a game `while` you still have lives left is a `while` loop!',
    },
    syntax: `for item in collection:\n    process(item)\n\nwhile condition:\n    update()`,
    codeExample: `epochs = 3
for epoch in range(1, epochs + 1):
    print(f"Training epoch {epoch}...")

count = 3
while count > 0:
    print("Countdown:", count)
    count -= 1`,
    lineByLine: [
      { line: 'for epoch in range(1, epochs + 1):', explanation: '`range(1, 4)` generates 1, 2, 3 (stops before 4).' },
      { line: 'while count > 0:', explanation: 'Keeps looping as long as `count` is above 0.' },
      { line: 'count -= 1', explanation: 'Decreases `count` by 1 each turn so the loop finishes instead of running forever!' },
    ],
    expectedOutput: `Training epoch 1...
Training epoch 2...
Training epoch 3...
Countdown: 3
Countdown: 2
Countdown: 1`,
    commonMistakes: [
      { mistake: 'Forgetting to update the variable in a `while` loop (infinite loop!)', fix: 'Always make sure the `while` condition can eventually become `False`.' },
    ],
    exercise: {
      title: 'Sum Numbers 1 to 5 with a For Loop',
      prompt: 'Use `for i in range(1, 6):` to add numbers 1..5 into `total` and print `15`.',
      starterCode: `total = 0\nfor i in range(1, 6):\n    # add i to total\nprint(total)`,
      hint: 'Write `total += i` indented inside the `for` loop.',
      solutionCode: `total = 0\nfor i in range(1, 6):\n    total += i\nprint(total)`,
      expectedContains: '15',
    },
    quizzes: [
      {
        level: 'Beginner',
        question: 'What numbers does `range(3)` produce?',
        options: ['1, 2, 3', '0, 1, 2', '0, 1, 2, 3'],
        correctIndex: 1,
        explanation: '`range(3)` starts at 0 by default and stops before 3: `0, 1, 2`.',
      },
      {
        level: 'Intermediate',
        question: 'What does `break` do inside a loop?',
        options: ['Skips the current item only', 'Exits the loop immediately', 'Restarts from 0'],
        correctIndex: 1,
        explanation: '`break` terminates the loop right away, whereas `continue` skips just the current iteration.',
      },
      {
        level: 'Intermediate',
        question: 'Which loop is best for iterating over every sentence in a dataset?',
        options: ['`for sentence in dataset:`', '`if sentence in dataset:`', '`def sentence:`'],
        correctIndex: 0,
        explanation: '`for` loops iterate cleanly over any collection.',
      },
    ],
    miniProject: {
      title: 'Mini Training Epoch Simulator',
      description: 'Simulate 5 training epochs where loss drops by 20% each epoch.',
      steps: ['Start `loss = 1.0`.', 'Loop 5 times, multiplying `loss *= 0.8` and printing each epoch.'],
      code: `loss = 1.0\nfor epoch in range(1, 6):\n    loss *= 0.8\n    print(f"Epoch {epoch} | loss = {loss:.3f}")`,
    },
    interviewQA: [
      {
        question: 'What is the difference between `break` and `continue`?',
        answer: '`break` exits the entire loop immediately; `continue` skips the rest of the current iteration and jumps to the next one.',
      },
    ],
    summaryNotes: [
      '`for` loops iterate over sequences or `range()`.',
      '`while` loops repeat until a condition becomes `False`.',
    ],
  },
  {
    id: 'py-collections',
    moduleId: 'mod-1',
    order: 7,
    title: 'Lists, Tuples, Sets and Dictionaries',
    estimatedMinutes: 15,
    difficulty: 'Beginner',
    skillTag: 'Data Structures',
    whatIsIt: 'Python has 4 built-in containers to hold groups of data: Lists (ordered, changeable), Tuples (ordered, locked), Sets (unique items), and Dictionaries (key-value pairs).',
    whyWeNeedIt: 'Every AI dataset, JSON API payload, and token vocabulary is built from lists and dictionaries.',
    easyEnglish: [
      '**List `[]`**: Like a shopping list—you can add, remove, or reorder items.',
      '**Tuple `()`**: Like a locked GPS coordinate `(lat, lon)`—cannot be changed after creation.',
      '**Set `{}`**: Like a bag of unique marbles—automatically removes duplicates!',
      '**Dictionary `{k: v}`**: Like a real dictionary—look up a word (`key`) to get its meaning (`value`) instantly.',
    ],
    realWorldExample: {
      title: 'Managing a Classroom',
      story: 'Attendance order is a `list`, fixed classroom coordinates are a `tuple`, unique student IDs are a `set`, and `{"Priya": 95}` mapping names to grades is a `dict`.',
    },
    syntax: `my_list = [1, 2]\nmy_tuple = (1, 2)\nmy_set = {1, 2}\nmy_dict = {"a": 1}`,
    codeExample: `scores = [85, 92, 85, 78]
unique_scores = set(scores)
student = {"name": "Asha", "track": "AI Engineer"}
student["level"] = 1

print("Unique:", unique_scores)
print("Student:", student["name"], "->", student["track"])`,
    lineByLine: [
      { line: 'scores = [85, 92, 85, 78]', explanation: 'A list allows duplicate values like 85.' },
      { line: 'unique_scores = set(scores)', explanation: 'Converting to a `set` removes the duplicate 85.' },
      { line: 'student = {"name": "Asha", "track": "AI Engineer"}', explanation: 'Creates a dictionary with string keys.' },
      { line: 'student["level"] = 1', explanation: 'Adds a new key-value pair to the dictionary.' },
    ],
    expectedOutput: `Unique: {92, 85, 78}
Student: Asha -> AI Engineer`,
    commonMistakes: [
      { mistake: 'Accessing a missing dictionary key with `d["missing"]`', fix: 'Use `d.get("missing", default)` so your app does not crash with `KeyError`.' },
    ],
    exercise: {
      title: 'Build a Token Vocabulary Dict',
      prompt: 'Add `"ai": 3` to `vocab = {"hello": 1, "world": 2}` and print `vocab["ai"]`.',
      starterCode: `vocab = {"hello": 1, "world": 2}\n# add "ai": 3\nprint(vocab.get("ai"))`,
      hint: 'Write `vocab["ai"] = 3`.',
      solutionCode: `vocab = {"hello": 1, "world": 2}\nvocab["ai"] = 3\nprint(vocab.get("ai"))`,
      expectedContains: '3',
    },
    quizzes: [
      {
        level: 'Beginner',
        question: 'Which collection automatically removes duplicate values?',
        options: ['List', 'Tuple', 'Set'],
        correctIndex: 2,
        explanation: 'Sets only store unique elements.',
      },
      {
        level: 'Beginner',
        question: 'Which collection is immutable (cannot be modified after creation)?',
        options: ['List', 'Tuple', 'Dictionary'],
        correctIndex: 1,
        explanation: 'Tuples are immutable.',
      },
      {
        level: 'Intermediate',
        question: 'Why use `user.get("role", "student")` instead of `user["role"]`?',
        options: [
          'It safely returns `"student"` instead of crashing with a KeyError if `"role"` is missing',
          'It deletes the dictionary',
          'It converts the dict to a list',
        ],
        correctIndex: 0,
        explanation: '`.get(key, default)` is the safe Pythonic way to read optional keys.',
      },
    ],
    miniProject: {
      title: 'Student Gradebook System',
      description: 'Store student names and scores in a dictionary and compute the class average.',
      steps: ['Create `grades = {"Ali": 88, "Maya": 94, "Leo": 79}`.', 'Compute average using `sum(grades.values()) / len(grades)`.'],
      code: `grades = {"Ali": 88, "Maya": 94, "Leo": 79}\navg = sum(grades.values()) / len(grades)\nprint(f"Class Average: {avg:.1f}")`,
    },
    interviewQA: [
      {
        question: 'When should you use a Tuple instead of a List?',
        answer: 'Use a Tuple for fixed data that should not change (like `(width, height)` or DB records), or when you need it as a dictionary key.',
      },
    ],
    summaryNotes: [
      'List `[]` = ordered & mutable; Tuple `()` = ordered & immutable.',
      'Set `{}` = unique items; Dict `{k: v}` = fast key-value lookup.',
    ],
  },
  {
    id: 'py-functions-comprehension',
    moduleId: 'mod-1',
    order: 8,
    title: 'Functions, Lambda & List Comprehension',
    estimatedMinutes: 15,
    difficulty: 'Intermediate',
    skillTag: 'Functions & Comprehensions',
    whatIsIt: 'Functions bundle reusable logic under a name (`def`), lambdas create tiny one-line functions, and list comprehensions build lists in a single clean line.',
    whyWeNeedIt: 'Clean AI code avoids copy-pasting. You write a `clean_text()` function once and reuse it across training, testing, and your FastAPI server.',
    easyEnglish: [
      'Think of a function like a coffee machine: you give it inputs (beans + water = parameters) and it returns an output (coffee = `return`).',
      'A `lambda` is a mini throwaway function like `lambda x: x * 2`.',
      'A list comprehension `[x * 2 for x in nums]` transforms a whole list in one readable line.',
    ],
    realWorldExample: {
      title: 'Reusable Discount Calculator',
      story: 'Instead of typing `price * 0.9` in 20 places, write `def apply_discount(price, pct=10):` once and call it anywhere!',
    },
    syntax: `def func_name(arg: int) -> int:\n    return arg * 2\n\nsquares = [x ** 2 for x in range(5)]`,
    codeExample: `def normalize(scores: list[int]) -> list[float]:
    top = max(scores)
    return [round(s / top, 2) for s in scores]

raw = [50, 75, 100]
print("Normalized:", normalize(raw))

double = lambda x: x * 2
print("Lambda 6*2:", double(6))`,
    lineByLine: [
      { line: 'def normalize(scores: list[int]) -> list[float]:', explanation: 'Defines a typed function taking a list of ints and returning floats.' },
      { line: 'return [round(s / top, 2) for s in scores]', explanation: 'List comprehension divides every score by `top` (100) and rounds to 2 decimals.' },
      { line: 'double = lambda x: x * 2', explanation: 'Creates a quick anonymous one-line function.' },
    ],
    expectedOutput: `Normalized: [0.5, 0.75, 1.0]
Lambda 6*2: 12`,
    commonMistakes: [
      { mistake: 'Using `print()` inside a function when you meant `return`', fix: '`print()` only shows text on screen; `return` hands the value back so other code can use it.' },
    ],
    exercise: {
      title: 'Filter Passing Scores with List Comprehension',
      prompt: 'Use a list comprehension to keep only scores `>= 60` from `[45, 72, 88, 50]` and print them.',
      starterCode: `scores = [45, 72, 88, 50]\npassed = []\nprint(passed)`,
      hint: 'Write `passed = [s for s in scores if s >= 60]`.',
      solutionCode: `scores = [45, 72, 88, 50]\npassed = [s for s in scores if s >= 60]\nprint(passed)`,
      expectedContains: '[72, 88]',
    },
    quizzes: [
      {
        level: 'Beginner',
        question: 'What keyword sends a result back from a function to the caller?',
        options: ['send', 'return', 'output'],
        correctIndex: 1,
        explanation: '`return` exits the function and passes the computed value back.',
      },
      {
        level: 'Intermediate',
        question: 'What does `[x for x in [1, 2, 3, 4] if x % 2 == 0]` produce?',
        options: ['[1, 3]', '[2, 4]', '[2, 4, 6, 8]'],
        correctIndex: 1,
        explanation: 'It filters for even numbers (`x % 2 == 0`), producing `[2, 4]`.',
      },
      {
        level: 'Intermediate',
        question: 'What is a `lambda` function in Python?',
        options: [
          'A small anonymous single-expression function',
          'A database driver',
          'A type of loop',
        ],
        correctIndex: 0,
        explanation: 'Lambdas are concise inline functions often passed to `sorted(..., key=...)` or `map()`.',
      },
    ],
    miniProject: {
      title: 'Batch Text Cleaner Function',
      description: 'Write a reusable function that cleans a list of user prompts using a list comprehension.',
      steps: ['Define `clean_batch(items)`.', 'Strip and lowercase non-empty items.', 'Return the cleaned list.'],
      code: `def clean_batch(items: list[str]) -> list[str]:\n    return [t.strip().lower() for t in items if t.strip()]\n\nprint(clean_batch(["  AI ", "", "Python  "]))`,
    },
    interviewQA: [
      {
        question: 'What is the difference between `*args` and `**kwargs`?',
        answer: '`*args` collects extra positional arguments as a tuple; `**kwargs` collects extra keyword arguments as a dictionary.',
      },
    ],
    summaryNotes: [
      'Use `def` + `return` for reusable functions.',
      'Use list comprehensions `[expr for x in seq if cond]` for clean transforms.',
    ],
  },
];

export const MODULE_1_REVISION_TESTS: RevisionTest[] = [
  {
    id: 'rev-mod1-a',
    moduleId: 'mod-1',
    title: 'Revision Test 1: Python Basics, Operators & Strings (Topics 1–4)',
    afterTopicOrder: 4,
    questions: [
      {
        level: 'Beginner',
        question: 'What is the output of `print("AI" * 3)`?',
        options: ['AI3', 'AIAIAI', 'Error'],
        correctIndex: 1,
        explanation: 'Multiplying a string by an integer repeats the string 3 times.',
      },
      {
        level: 'Beginner',
        question: 'Which operator checks equality in Python?',
        options: ['=', '==', '==='],
        correctIndex: 1,
        explanation: '`==` checks equality; `=` assigns a value.',
      },
      {
        level: 'Intermediate',
        question: 'What does `"  Data Science  ".strip().split()` return?',
        options: ['["Data", "Science"]', '"DataScience"', '["  Data", "Science  "]'],
        correctIndex: 0,
        explanation: '`.strip()` trims outer spaces and `.split()` splits on whitespace into a list.',
      },
    ],
  },
  {
    id: 'rev-mod1-b',
    moduleId: 'mod-1',
    title: 'Revision Test 2: Logic, Loops, Collections & Functions (Topics 5–8)',
    afterTopicOrder: 8,
    questions: [
      {
        level: 'Beginner',
        question: 'Which data structure stores key-value pairs for O(1) lookup?',
        options: ['list', 'tuple', 'dict'],
        correctIndex: 2,
        explanation: 'Dictionaries map keys to values using hash tables.',
      },
      {
        level: 'Intermediate',
        question: 'What does a function return if there is no `return` statement?',
        options: ['0', 'None', 'False'],
        correctIndex: 1,
        explanation: 'Python functions implicitly return `None` when no `return` is reached.',
      },
      {
        level: 'Intermediate',
        question: 'Which comprehension creates `[0, 2, 4]`?',
        options: ['[x * 2 for x in range(3)]', '[x for x in range(3)]', '[x + 1 for x in range(3)]'],
        correctIndex: 0,
        explanation: '`range(3)` is 0, 1, 2; multiplying each by 2 yields `[0, 2, 4]`.',
      },
    ],
  },
];
