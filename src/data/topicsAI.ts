import { Topic } from '../types/notes';

export const AI_TOPICS: Topic[] = [
  {
    id: 'deep-learning-activations',
    categoryId: 'deep-learning',
    title: 'Deep Learning: Neurons, Activations & Backprop',
    subtitle: 'Perceptrons, ReLU vs GELU, Adam optimizer, CNNs, and PyTorch training loops.',
    readTime: '9 min',
    level: 'Intermediate',
    tags: ['PyTorch', 'ReLU', 'GELU', 'Backprop', 'CNN'],
    hasLiveLab: 'neural-flow',
    realLifeExample: {
      title: 'Deciding Whether to Carry an Umbrella',
      scenario: 'Your brain looks at clues—dark clouds, humidity, and wind—gives each clue an importance weight, and fires a decision ("Carry umbrella!" or "Leave it home"). Neural networks work the exact same way!',
      analogy: 'Each neuron is like a mini-voter weighing clues and passing its confidence to the next layer.',
    },
    sections: [
      {
        id: 'animated-forward-pass',
        heading: 'See a Neural Network Think (Animated Flow)',
        content: [
          'Slide the weather clues below and watch signals pulse through the hidden layer to compute the final rain probability in real time.',
        ],
        playground: 'neural-flow',
      },
      {
        id: 'neurons-activations',
        heading: 'Why Non-Linear Activation Functions Matter',
        content: [
          'Without non-linear activations, stacking 100 linear layers collapses mathematically into a single linear transformation. Activation functions like ReLU, Sigmoid, Tanh, and GELU (used in Transformers like GPT/BERT) introduce non-linearity so networks can learn complex boundaries.',
        ],
        playground: 'activation',
        code: {
          title: 'PyTorch MLP Training Loop',
          language: 'python',
          filename: 'train_mlp.py',
          code: `import torch
import torch.nn as nn

model = nn.Sequential(
    nn.Linear(16, 64),
    nn.GELU(),
    nn.Dropout(0.1),
    nn.Linear(64, 2),
)
optimizer = torch.optim.AdamW(model.parameters(), lr=3e-4)
criterion = nn.CrossEntropyLoss()

x = torch.randn(32, 16)
y = torch.randint(0, 2, (32,))

optimizer.zero_grad()
loss = criterion(model(x), y)
loss.backward()      # Backpropagation computes gradients
optimizer.step()     # AdamW updates weights`,
        },
      },
    ],
    quiz: [
      {
        question: 'Why do neural networks need non-linear activation functions like ReLU or GELU?',
        options: [
          'Without them, stacking many layers collapses into a single linear equation',
          'They delete unused Python files',
          'They only work on text data',
        ],
        correctIndex: 0,
        explanation: 'Non-linear activations let neural networks curve and fit complex real-world patterns like images and language.',
      },
    ],
    miniProject: {
      title: 'PyTorch Movie Review Sentiment Classifier',
      realLifeUseCase: 'Classify short movie reviews as Positive or Negative using a 2-layer PyTorch neural network.',
      steps: [
        'Build an `nn.Sequential` model with `nn.Linear`, `nn.GELU`, and output size 2.',
        'Use `nn.CrossEntropyLoss()` and `torch.optim.AdamW`.',
        'Run 100 training steps and print the decreasing loss.',
      ],
      starterCode: {
        title: 'Mini PyTorch Classifier',
        language: 'python',
        filename: 'sentiment_nn.py',
        code: `import torch, torch.nn as nn

net = nn.Sequential(nn.Linear(8, 16), nn.GELU(), nn.Linear(16, 2))
opt = torch.optim.AdamW(net.parameters(), lr=1e-2)
loss_fn = nn.CrossEntropyLoss()

X = torch.randn(16, 8)
y = torch.randint(0, 2, (16,))
for epoch in range(20):
    opt.zero_grad()
    loss = loss_fn(net(X), y)
    loss.backward()
    opt.step()
print("Final loss:", round(loss.item(), 4))`,
      },
    },
  },
  {
    id: 'nlp-attention',
    categoryId: 'deep-learning',
    title: 'NLP, Tokenization & Self-Attention',
    subtitle: 'Subword BPE tokenization, embeddings, and Scaled Dot-Product Self-Attention.',
    readTime: '10 min',
    level: 'Intermediate',
    tags: ['Transformers', 'Self-Attention', 'Tokenization', 'HuggingFace'],
    hasLiveLab: 'attention',
    realLifeExample: {
      title: 'Reading a Sentence with a Highlighter',
      scenario: 'In "The trophy did not fit in the suitcase because it was too big", how do you know "it" means the trophy? Your eyes look back and highlight "trophy" strongly!',
      analogy: 'Self-Attention is a smart highlighter that connects pronouns and related words across a whole sentence in parallel.',
    },
    sections: [
      {
        id: 'self-attention',
        heading: 'Scaled Dot-Product Self-Attention',
        content: [
          'Unlike RNNs that process words sequentially, Transformers process all tokens in parallel using Self-Attention: Attention(Q, K, V) = softmax(Q·Kᵀ / √d_k) · V.',
          'Each token projects into a Query (what I am looking for), Key (what I contain), and Value (what I pass forward).',
        ],
        playground: 'attention',
        code: {
          title: 'Scaled Dot-Product Attention in PyTorch',
          language: 'python',
          filename: 'attention.py',
          code: `import math
import torch
import torch.nn.functional as F

def scaled_dot_product_attention(Q, K, V):
    d_k = Q.size(-1)
    scores = torch.matmul(Q, K.transpose(-2, -1)) / math.sqrt(d_k)
    weights = F.softmax(scores, dim=-1)
    return torch.matmul(weights, V), weights

Q = K = V = torch.randn(1, 5, 64)  # (batch, seq_len, d_k)
out, attn_weights = scaled_dot_product_attention(Q, K, V)
print(attn_weights.shape)  # torch.Size([1, 5, 5])`,
        },
      },
    ],
    miniProject: {
      title: 'Hugging Face Zero-Shot Ticket Tagger',
      realLifeUseCase: 'Automatically route customer support emails into "Billing", "Bug", or "Feature Request" using a Transformer.',
      steps: [
        'Install `transformers` and load a zero-shot classification pipeline.',
        'Pass an incoming support ticket and candidate labels.',
        'Print the top predicted label and score.',
      ],
      starterCode: {
        title: 'Zero-Shot NLP Tagger',
        language: 'python',
        filename: 'ticket_tagger.py',
        code: `# pip install transformers torch
from transformers import pipeline

clf = pipeline("zero-shot-classification", model="facebook/bart-large-mnli")
res = clf("I was charged twice for my subscription!", ["Billing", "Bug", "Feature"])
print(res["labels"][0], round(res["scores"][0], 3))`,
      },
    },
    quiz: [
      {
        question: 'Why did Transformers replace RNNs for modern LLMs?',
        options: [
          'Self-Attention processes all tokens in parallel instead of one word at a time',
          'Transformers do not use GPUs',
          'RNNs cannot process English text',
        ],
        correctIndex: 0,
        explanation: 'Parallel processing via Self-Attention unlocks massive GPU scaling and long-range context.',
      },
    ],
  },
  {
    id: 'genai-sampling',
    categoryId: 'genai-rag',
    title: 'Generative AI: Prompting & Token Sampling',
    subtitle: 'Zero/Few-shot prompting, Chain-of-Thought, Temperature, Top-K, and Top-P.',
    readTime: '8 min',
    level: 'Beginner',
    tags: ['GenAI', 'LLMs', 'Temperature', 'Top-P'],
    hasLiveLab: 'llm-sampling',
    realLifeExample: {
      title: 'Choosing What to Order for Dinner',
      scenario: 'At Temperature = 0.1, you always order your #1 favorite pizza. At Temperature = 1.2, you feel adventurous and might pick sushi, tacos, or a random chef special!',
      analogy: 'Temperature controls how adventurous vs predictable the AI is when picking the next word.',
    },
    sections: [
      {
        id: 'decoding-strategies',
        heading: 'Controlling LLM Creativity: Temperature, Top-K & Top-P',
        content: [
          'An LLM outputs raw logits over its vocabulary. Before picking the next token, logits are scaled by Temperature (T) and converted to probabilities via Softmax. Lower T (< 0.3) makes output deterministic for code/JSON; higher T (> 0.8) boosts creativity.',
          'Top-K keeps only the K highest-probability tokens; Top-P (Nucleus) keeps the smallest set of tokens whose cumulative probability ≥ P.',
        ],
        playground: 'llm-sampling',
        callout: {
          type: 'interview',
          title: 'Rule of Thumb for Production APIs',
          body: 'For structured JSON extraction, SQL generation, or RAG grounded Q&A, set temperature=0.0–0.2. For brainstorming or creative writing, use temperature=0.7–0.9 with top_p=0.9.',
        },
      },
    ],
    miniProject: {
      title: 'Few-Shot Resume Keyword Extractor',
      realLifeUseCase: 'Extract clean JSON skills and years of experience from messy candidate resumes.',
      steps: [
        'Write a system prompt with 2 few-shot input/output examples.',
        'Set `temperature=0.1` so output stays strictly valid JSON.',
        'Parse and validate the output.',
      ],
      starterCode: {
        title: 'Few-Shot Prompt Template',
        language: 'python',
        filename: 'resume_prompt.py',
        code: `prompt = """Extract skills as JSON.
Example: "3 yrs Python & FastAPI" -> {"skills": ["Python", "FastAPI"], "years": 3}
Input: "5 yrs PyTorch, LangGraph, Docker" ->"""
print(prompt)`,
      },
    },
    quiz: [
      {
        question: 'Which temperature setting is best when you need strict JSON output from an LLM?',
        options: ['temperature = 0.0 to 0.2', 'temperature = 1.8', 'temperature = 2.5'],
        correctIndex: 0,
        explanation: 'Low temperature sharpens the probability distribution toward the most likely, reliable tokens.',
      },
    ],
  },
  {
    id: 'rag-finetuning',
    categoryId: 'genai-rag',
    title: 'RAG Architecture & LoRA Fine-Tuning',
    subtitle: 'Chunking, vector embeddings, cosine similarity retrieval, and parameter-efficient LoRA.',
    readTime: '11 min',
    level: 'Intermediate',
    tags: ['RAG', 'Vector DB', 'Embeddings', 'LoRA', 'QLoRA'],
    hasLiveLab: 'rag',
    realLifeExample: {
      title: 'Open-Book Exam vs Memorizing a Textbook',
      scenario: 'Instead of forcing an LLM to memorize your company’s 500-page PDF (expensive fine-tuning), RAG lets the LLM look up the exact 2 relevant paragraphs during the exam and answer with proof!',
      analogy: 'RAG is giving the AI an open-book search bar; LoRA fine-tuning is teaching it a new speaking style.',
    },
    sections: [
      {
        id: 'rag-pipeline',
        heading: 'Retrieval-Augmented Generation (RAG)',
        content: [
          'RAG grounds an LLM in your private, up-to-date documents without retraining weights. Documents are split into overlapping chunks, embedded into dense vectors, and indexed in a vector store (FAISS, Qdrant, pgvector, Chroma).',
        ],
        playground: 'rag',
        bulletPoints: [
          { label: 'When to use RAG', detail: 'Dynamic knowledge, citations required, private company docs, preventing hallucinations.' },
          { label: 'When to use Fine-Tuning (LoRA / QLoRA)', detail: 'Teaching a specific output style/tone, domain jargon, or distilling a smaller faster model.' },
        ],
        code: {
          title: 'LoRA Adapter Setup with Hugging Face PEFT',
          language: 'python',
          filename: 'lora_finetune.py',
          code: `from peft import LoraConfig, get_peft_model

lora_config = LoraConfig(
    r=16,                          # Low-rank dimension
    lora_alpha=32,                 # Scaling factor
    target_modules=["q_proj", "v_proj"],
    lora_dropout=0.05,
    task_type="CAUSAL_LM",
)
# Only ~0.5% of parameters become trainable, cutting VRAM by >70%!
# model = get_peft_model(base_model, lora_config)`,
        },
      },
    ],
    miniProject: {
      title: 'Personal Notes Q&A Search (Mini-RAG)',
      realLifeUseCase: 'Search your own study notes by meaning and build a grounded prompt for an LLM.',
      steps: [
        'Split notes into overlapping 200-word chunks.',
        'Compute embedding similarity against the user query.',
        'Inject top-2 chunks into the system prompt.',
      ],
      starterCode: {
        title: 'Chunker & Prompt Builder',
        language: 'python',
        filename: 'mini_rag.py',
        code: `notes = ["LangGraph uses StateGraph.", "FastAPI validates with Pydantic."]
query = "How does FastAPI validate?"
hits = [n for n in notes if "fastapi" in n.lower()]
print("Retrieved:", hits)`,
      },
    },
    quiz: [
      {
        question: 'What is the main advantage of LoRA fine-tuning over full fine-tuning?',
        options: [
          'It freezes the base model and trains <1% of parameters, saving huge VRAM',
          'It deletes the base model weights',
          'It removes the need for training data',
        ],
        correctIndex: 0,
        explanation: 'LoRA injects small low-rank adapter matrices, cutting GPU memory requirements dramatically.',
      },
    ],
  },
  {
    id: 'langchain-lcel',
    categoryId: 'langchain-langgraph',
    title: 'LangChain: LCEL, Structured Output & Tools',
    subtitle: 'Composable Runnables (prompt | model | parser), Pydantic structured outputs, and tool calling.',
    readTime: '9 min',
    level: 'Intermediate',
    tags: ['LangChain', 'LCEL', 'Pydantic', 'Tools'],
    realLifeExample: {
      title: 'Factory Conveyor Belt (Prompt | Model | Parser)',
      scenario: 'On a bottling line, Bottle → Fill → Cap → Label happens in a smooth pipe. In LangChain LCEL, `prompt | llm | parser` passes your user question through formatting, AI generation, and JSON parsing automatically!',
      analogy: 'The `|` pipe operator connects AI building blocks like LEGO bricks on a conveyor belt.',
    },
    animatedDiagram: {
      title: 'LangChain LCEL Pipe Execution Flow',
      subtitle: 'Watch a user dictionary flow through `prompt | llm | parser` step by step.',
      steps: [
        { badge: 'INPUT', label: '{"topic": "RAG"}', detail: 'Raw Python dictionary enters the LCEL chain.' },
        { badge: 'PIPE 1', label: 'PromptTemplate', detail: 'Fills variables into system + human chat messages.' },
        { badge: 'PIPE 2', label: 'ChatModel (LLM)', detail: 'Generates response (supports .invoke, .stream, .ainvoke!).' },
        { badge: 'PIPE 3', label: 'PydanticParser', detail: 'Validates and returns a typed Python object ready for your app.' },
      ],
    },
    sections: [
      {
        id: 'lcel-chains',
        heading: 'LangChain Expression Language (LCEL)',
        content: [
          'LCEL uses the pipe operator `|` to compose Runnables. Every LCEL chain automatically supports `.invoke()`, `.ainvoke()` (async), `.stream()`, and `.batch()` out of the box.',
        ],
        code: {
          title: 'LCEL Chain with Pydantic Structured Output',
          language: 'python',
          filename: 'lcel_structured.py',
          code: `from pydantic import BaseModel, Field
from langchain_core.prompts import ChatPromptTemplate
from langchain_openai import ChatOpenAI

class ConceptSummary(BaseModel):
    topic: str = Field(description="Name of the AI concept")
    key_takeaway: str = Field(description="One-sentence explanation")
    difficulty: str = Field(description="Beginner, Intermediate, or Advanced")

prompt = ChatPromptTemplate.from_messages([
    ("system", "Summarize the AI concept concisely."),
    ("human", "{concept}"),
])

llm = ChatOpenAI(model="gpt-4o-mini", temperature=0)
chain = prompt | llm.with_structured_output(ConceptSummary)

# result = chain.invoke({"concept": "LangGraph Checkpointers"})`,
        },
      },
    ],
    miniProject: {
      title: 'Structured Study Flashcard Generator (LCEL)',
      realLifeUseCase: 'Turn any AI topic name into a typed Pydantic flashcard with question, answer, and difficulty.',
      steps: [
        'Define a `Flashcard(BaseModel)` with `front`, `back`, and `difficulty`.',
        'Compose `prompt | llm.with_structured_output(Flashcard)`.',
        'Call `.batch()` on 5 topics at once!',
      ],
      starterCode: {
        title: 'LCEL Flashcard Chain',
        language: 'python',
        filename: 'flashcard_lcel.py',
        code: `from pydantic import BaseModel
class Flashcard(BaseModel):
    front: str
    back: str
    difficulty: str
# chain = prompt | llm.with_structured_output(Flashcard)`,
      },
    },
    quiz: [
      {
        question: 'What methods do all LangChain LCEL Runnable chains support out of the box?',
        options: [
          '.invoke(), .stream(), .batch(), and async .ainvoke()',
          'Only .print()',
          'Only SQL queries',
        ],
        correctIndex: 0,
        explanation: 'Every LCEL Runnable implements a unified interface for sync, async, streaming, and batching.',
      },
    ],
  },
  {
    id: 'langgraph-agents',
    categoryId: 'langchain-langgraph',
    title: 'LangGraph: StateGraph, Checkpoints & HITL',
    subtitle: 'Stateful cyclic graphs, conditional edges, persistence, and Human-in-the-Loop interrupts.',
    readTime: '12 min',
    level: 'Advanced',
    tags: ['LangGraph', 'Agents', 'StateGraph', 'Checkpointer', 'HITL'],
    hasLiveLab: 'langgraph',
    realLifeExample: {
      title: 'Customer Support Bot Asking a Manager Before Refunding',
      scenario: 'An AI agent can check your order status automatically, but before sending a $500 refund, it pauses and asks a human supervisor: "Approve or Reject?"—then resumes right where it left off.',
      analogy: 'LangGraph is a smart flowchart with a Save Game button (Checkpointer) and a Pause for Approval button (HITL).',
    },
    sections: [
      {
        id: 'state-nodes-edges',
        heading: 'State, Nodes, Conditional Edges & Persistence',
        content: [
          'While standard chains are linear DAGs, real AI agents need loops (reason → call tool → observe → retry), branching, and fault tolerance. LangGraph models agents as state machines:',
        ],
        bulletPoints: [
          { label: 'State + Reducers', detail: 'A TypedDict or Pydantic schema shared across nodes. `Annotated[list, add_messages]` appends new messages instead of overwriting.' },
          { label: 'Nodes & Conditional Edges', detail: 'Nodes are Python functions returning partial state updates. Conditional edges inspect state to route to `tools` or `END`.' },
          { label: 'Checkpointer & HITL', detail: 'Saves state after every node step, enabling time-travel debugging, multi-turn memory, and `interrupt()` for human approval.' },
        ],
        playground: 'langgraph',
        code: {
          title: 'Complete LangGraph ReAct Agent with MemorySaver',
          language: 'python',
          filename: 'langgraph_agent.py',
          code: `from typing import Annotated, TypedDict
from langgraph.graph import StateGraph, START, END
from langgraph.graph.message import add_messages
from langgraph.checkpoint.memory import MemorySaver

class AgentState(TypedDict):
    messages: Annotated[list, add_messages]

def agent_node(state: AgentState):
    # Invoke LLM with bound tools
    return {"messages": [("assistant", "Calling tool...")]}

def route_next(state: AgentState):
    last = state["messages"][-1]
    return "tools" if "tool" in str(last).lower() else END

builder = StateGraph(AgentState)
builder.add_node("agent", agent_node)
builder.add_node("tools", lambda s: {"messages": [("tool", "OK")]})

builder.add_edge(START, "agent")
builder.add_conditional_edges("agent", route_next, {"tools": "tools", END: END})
builder.add_edge("tools", "agent")

graph = builder.compile(checkpointer=MemorySaver(), interrupt_before=["tools"])`,
        },
      },
    ],
    quiz: [
      {
        question: 'What does `Annotated[list, add_messages]` do in a LangGraph State?',
        options: [
          'Appends new messages to the conversation list instead of overwriting old ones',
          'Deletes all previous messages on every step',
          'Converts Python into SQL',
        ],
        correctIndex: 0,
        explanation: 'The `add_messages` reducer merges new messages into the existing state history cleanly.',
      },
      {
        question: 'Why is a Checkpointer (`MemorySaver` / Postgres) essential in LangGraph?',
        options: [
          'It saves graph state after each step for memory, crash recovery, and Human-in-the-Loop pauses',
          'It increases GPU clock speed',
          'It replaces Pydantic',
        ],
        correctIndex: 0,
        explanation: 'Checkpointing persists state snapshots at every node transition, enabling pause/resume and time-travel debugging.',
      },
    ],
    miniProject: {
      title: 'Human-Approved Support Refund Agent',
      realLifeUseCase: 'An agent that drafts a refund automatically, pauses for human approval, and executes only if approved.',
      steps: [
        'Define `SupportState` with `messages` and `refund_amount`.',
        'Compile with `checkpointer=MemorySaver()` and `interrupt_before=["tools"]`.',
        'Resume execution after human approval!',
      ],
      starterCode: {
        title: 'LangGraph Refund Agent',
        language: 'python',
        filename: 'refund_hitl.py',
        code: `from langgraph.checkpoint.memory import MemorySaver
# Compile with interrupt_before=["issue_refund"] so a human approves before money moves!
checkpointer = MemorySaver()
print("Ready to compile stateful HITL graph with", type(checkpointer).__name__)`,
      },
    },
  },
  {
    id: 'mlops-deployment',
    categoryId: 'mlops',
    title: 'MLOps: MLflow, DVC, Docker & CI/CD',
    subtitle: 'Experiment tracking, dataset versioning, containerizing FastAPI models, and GitHub Actions.',
    readTime: '9 min',
    level: 'Intermediate',
    tags: ['MLflow', 'DVC', 'Docker', 'GitHub Actions', 'MLOps'],
    realLifeExample: {
      title: 'Shipping a Meal Kit in a Sealed Box',
      scenario: 'A chef’s recipe works in their kitchen, but to deliver it to 1,000 homes reliably, you seal exact ingredients and instructions in a standardized box (Docker), log every recipe tweak (MLflow), and automate delivery (CI/CD).',
      analogy: 'Docker is the sealed shipping container so "it works on my machine" becomes "it works everywhere".',
    },
    animatedDiagram: {
      title: 'End-to-End MLOps CI/CD Pipeline',
      subtitle: 'See how a code push travels from GitHub to a live containerized FastAPI model.',
      steps: [
        { badge: 'CODE', label: 'Git + DVC Push', detail: 'Code goes to Git; large datasets & model weights are tracked by DVC.' },
        { badge: 'TRACK', label: 'MLflow Log', detail: 'Training run logs accuracy, hyperparameters, and registers best model.' },
        { badge: 'BUILD', label: 'Docker Image', detail: 'GitHub Actions packages FastAPI + model into a portable Docker image.' },
        { badge: 'DEPLOY', label: 'Cloud Serving', detail: 'Container deploys to AWS/GCP with zero downtime!' },
      ],
    },
    sections: [
      {
        id: 'mlflow-docker',
        heading: 'Reproducible Training & Containerized Serving',
        content: [
          'Moving from a Jupyter notebook to production requires tracking every hyperparameter/metric (MLflow), versioning large datasets outside Git (DVC), and packaging your FastAPI inference server in Docker.',
        ],
        code: {
          title: 'Production Multi-Stage Dockerfile for FastAPI + ML',
          language: 'dockerfile',
          filename: 'Dockerfile',
          code: `FROM python:3.11-slim AS base
WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY ./app ./app
EXPOSE 8000

# Run FastAPI with Uvicorn workers
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]`,
        },
        callout: {
          type: 'concept',
          title: 'MLOps Stack Summary',
          body: 'Git (code) + DVC (datasets/weights) + MLflow (experiments & model registry) + FastAPI (serving) + Docker (runtime) + GitHub Actions (automated tests & deploy).',
        },
      },
    ],
    miniProject: {
      title: 'Containerize Your FastAPI AI App with Docker',
      realLifeUseCase: 'Package your FastAPI inference endpoint so anyone can run it with one `docker run` command.',
      steps: [
        'Write a `Dockerfile` starting from `python:3.11-slim`.',
        'Install `requirements.txt` and expose port `8000`.',
        'Build with `docker build -t ai-api .` and run `docker run -p 8000:8000 ai-api`.',
      ],
      starterCode: {
        title: 'Docker Build & Run Commands',
        language: 'bash',
        filename: 'commands.sh',
        code: `docker build -t neuralnotes-api .
docker run -p 8000:8000 neuralnotes-api`,
      },
    },
    quiz: [
      {
        question: 'Why do MLOps teams use DVC alongside Git?',
        options: [
          'Git is for small source code files, while DVC versions large datasets and model weights',
          'DVC replaces Python',
          'Git cannot store `.py` files',
        ],
        correctIndex: 0,
        explanation: 'DVC stores lightweight pointer files in Git while keeping multi-gigabyte datasets/models in S3/GCS.',
      },
    ],
  },
];
