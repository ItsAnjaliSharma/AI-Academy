export interface FroggyEvalResult {
  passed: boolean;
  feedback: string;
  visualValue?: string | number;
}

export interface FroggyLevel {
  id: string;
  levelNumber: number;
  topicTag: string;
  title: string;
  instruction: string;
  realLifeTip: string;
  hint: string;
  starterCode: string;
  solutionCode: string;
  evaluate: (code: string) => FroggyEvalResult;
}

export const FROGGY_LEVELS: FroggyLevel[] = [
  {
    id: 'lvl-1-python-clean',
    levelNumber: 1,
    topicTag: 'Basic Python',
    title: 'Clean the Messy Pond Words',
    instruction:
      'The 3 frogs are holding messy strings with extra spaces and capital letters: ["  frog ", "LILY ", " water"]. Edit the list comprehension so `clean` trims spaces (.strip()) and lowercases (.lower()) every word!',
    realLifeTip: 'Real Life: Just like cleaning messy user search queries before looking them up!',
    hint: 'Change `x` inside `[x for x in items]` to `x.strip().lower()`.',
    starterCode: `items = ["  frog ", "LILY ", " water"]
clean = [x for x in items]`,
    solutionCode: `items = ["  frog ", "LILY ", " water"]
clean = [x.strip().lower() for x in items]`,
    evaluate: (code) => {
      const hasStrip = code.includes('.strip()');
      const hasLower = code.includes('.lower()');
      if (hasStrip && hasLower) {
        return {
          passed: true,
          feedback: 'Nice! All 3 strings are clean: ["frog", "lily", "water"]. Frogs hopped onto the lilypads!',
          visualValue: 'clean',
        };
      }
      return {
        passed: false,
        feedback: 'Still messy! Use both `.strip()` and `.lower()` on `x`.',
        visualValue: 'messy',
      };
    },
  },
  {
    id: 'lvl-2-python-dict',
    levelNumber: 2,
    topicTag: 'Basic Python',
    title: 'Teach the Frog to Jump (Dictionaries)',
    instruction:
      'A barrier of height 8 blocks the pond! Add `"jump": 10` to the `actions` dictionary so the frog can look up its jump power.',
    realLifeTip: 'Real Life: Dictionaries work like a phonebook or price tag—instant lookup by name.',
    hint: 'Make sure `"jump": 10` (or any number >= 9) is inside `actions = { ... }`.',
    starterCode: `actions = {
    "walk": 2,
    "hop": 4,
    # Add "jump": 10 below
}`,
    solutionCode: `actions = {
    "walk": 2,
    "hop": 4,
    "jump": 10,
}`,
    evaluate: (code) => {
      const match = code.match(/["']jump["']\s*:\s*(\d+)/);
      const val = match ? parseInt(match[1], 10) : 0;
      if (val >= 9) {
        return {
          passed: true,
          feedback: `Awesome! actions["jump"] = ${val} clears the height-8 barrier!`,
          visualValue: val,
        };
      }
      if (match) {
        return {
          passed: false,
          feedback: `Jump height ${val} is too low to clear the 8-unit barrier. Try 10!`,
          visualValue: val,
        };
      }
      return {
        passed: false,
        feedback: 'Add `"jump": 10` inside the `actions` dictionary.',
        visualValue: 0,
      };
    },
  },
  {
    id: 'lvl-3-adv-yield',
    levelNumber: 3,
    topicTag: 'Advanced Python',
    title: 'Stream Tokens Without Crashing RAM',
    instruction:
      'Right now `return t` stops after the 1st token! Replace `return` with `yield` so our AI streams every token lazily one-by-one.',
    realLifeTip: 'Real Life: ChatGPT streams words one by one using generators instead of making you wait for the whole essay.',
    hint: 'Change `return t` to `yield t`.',
    starterCode: `def stream_tokens(tokens):
    for t in tokens:
        return t`,
    solutionCode: `def stream_tokens(tokens):
    for t in tokens:
        yield t`,
    evaluate: (code) => {
      if (/\byield\s+t\b/.test(code) && !/\breturn\s+t\b/.test(code)) {
        return {
          passed: true,
          feedback: 'Generator active! Tokens stream smoothly one by one with O(1) memory.',
          visualValue: 'streaming',
        };
      }
      return {
        passed: false,
        feedback: 'Replace `return t` with `yield t` so the loop does not exit early.',
        visualValue: 'blocked',
      };
    },
  },
  {
    id: 'lvl-4-fastapi',
    levelNumber: 4,
    topicTag: 'FastAPI & Pydantic',
    title: 'Guard the API Gate with Pydantic',
    instruction:
      'Spam bots are sending tiny 2-letter prompts like "hi". Set `min_length=3` (or higher) in `Field(...)` so short prompts are blocked with 422!',
    realLifeTip: 'Real Life: Like a bouncer checking IDs at the door before letting requests reach your expensive GPU.',
    hint: 'Change `min_length=1` to `min_length=3` (or `5`).',
    starterCode: `class ChatReq(BaseModel):
    prompt: str = Field(min_length=1)`,
    solutionCode: `class ChatReq(BaseModel):
    prompt: str = Field(min_length=3)`,
    evaluate: (code) => {
      const m = code.match(/min_length\s*=\s*(\d+)/);
      const val = m ? parseInt(m[1], 10) : 0;
      if (val >= 3 && val <= 20) {
        return {
          passed: true,
          feedback: `Gate secured! Prompts shorter than ${val} chars are auto-rejected with 422.`,
          visualValue: val,
        };
      }
      return {
        passed: false,
        feedback: 'Set `min_length=3` (between 3 and 20) to block `"hi"`.',
        visualValue: val,
      };
    },
  },
  {
    id: 'lvl-5-gd',
    levelNumber: 5,
    topicTag: 'Gradient Descent',
    title: 'Land the Ball in the Valley',
    instruction:
      'The learning rate `lr = 1.2` is way too big—the ball overshoots! Tune `lr` between `0.1` and `0.5` so it rolls smoothly to the minimum.',
    realLifeTip: 'Real Life: Walking down a foggy hill—medium steps get you to the bottom safely.',
    hint: 'Set `lr = 0.2` or `lr = 0.3`.',
    starterCode: `w = -1.5
lr = 1.2  # Too big!`,
    solutionCode: `w = -1.5
lr = 0.25  # Smooth convergence`,
    evaluate: (code) => {
      const m = code.match(/lr\s*=\s*([0-9]*\.?[0-9]+)/);
      const lr = m ? parseFloat(m[1]) : 0;
      if (lr >= 0.1 && lr <= 0.5) {
        return {
          passed: true,
          feedback: `Perfect! With lr = ${lr}, the ball converges smoothly to the valley floor.`,
          visualValue: lr,
        };
      }
      return {
        passed: false,
        feedback: lr > 0.5 ? `lr = ${lr} is too large—ball overshoots!` : `lr = ${lr} is too tiny—try 0.1 to 0.5.`,
        visualValue: lr,
      };
    },
  },
  {
    id: 'lvl-6-relu',
    levelNumber: 6,
    topicTag: 'Deep Learning',
    title: 'Fire the ReLU Neuron!',
    instruction:
      'A ReLU neuron outputs `max(0, w*x + b)`. Right now `w*x + b = 1.0*2.0 + (-3.0) = -1.0`, so ReLU outputs 0 (lamp is OFF). Change `b` so `w*x + b > 0` and light up the lamp!',
    realLifeTip: 'Real Life: A neuron only fires when enough evidence adds up past its threshold.',
    hint: 'Set `b = 0.5` (any number > -2.0 makes `2.0 + b > 0`).',
    starterCode: `w = 1.0
x = 2.0
b = -3.0
output = max(0, w * x + b)`,
    solutionCode: `w = 1.0
x = 2.0
b = 0.5
output = max(0, w * x + b)`,
    evaluate: (code) => {
      const m = code.match(/b\s*=\s*(-?[0-9]*\.?[0-9]+)/);
      const b = m ? parseFloat(m[1]) : -3;
      const z = 2.0 + b;
      if (z > 0) {
        return {
          passed: true,
          feedback: `Neuron fired! z = ${z.toFixed(1)} > 0, so ReLU(z) = ${z.toFixed(1)}.`,
          visualValue: z,
        };
      }
      return {
        passed: false,
        feedback: `z = ${z.toFixed(1)} <= 0, so ReLU outputs 0. Increase b above -2.0!`,
        visualValue: z,
      };
    },
  },
  {
    id: 'lvl-7-temp',
    levelNumber: 7,
    topicTag: 'Generative AI',
    title: 'Calm the Hallucinating LLM',
    instruction:
      'We need strict JSON output from our AI, but `temperature = 1.5` makes it wild and random. Lower `temperature` to `0.2` or below!',
    realLifeTip: 'Real Life: Low temperature = strict accountant; high temperature = imaginative poet.',
    hint: 'Set `temperature = 0.1` or `0.0`.',
    starterCode: `model = "gpt-4o-mini"
temperature = 1.5`,
    solutionCode: `model = "gpt-4o-mini"
temperature = 0.1`,
    evaluate: (code) => {
      const m = code.match(/temperature\s*=\s*([0-9]*\.?[0-9]+)/);
      const t = m ? parseFloat(m[1]) : 1.5;
      if (t >= 0 && t <= 0.2) {
        return {
          passed: true,
          feedback: `Locked in! temperature = ${t} produces clean, reliable JSON.`,
          visualValue: t,
        };
      }
      return {
        passed: false,
        feedback: `temperature = ${t} is still too creative for strict JSON. Set it <= 0.2.`,
        visualValue: t,
      };
    },
  },
  {
    id: 'lvl-8-langgraph',
    levelNumber: 8,
    topicTag: 'LangGraph',
    title: 'Connect the Agent to its Tools',
    instruction:
      'Complete the LangGraph edge so after `"agent"` thinks, it routes to the `"tools"` node!',
    realLifeTip: 'Real Life: Like a customer support bot handing a request to the refund calculator.',
    hint: 'Replace `"___"` with `"tools"`.',
    starterCode: `builder.add_edge("START", "agent")
builder.add_edge("agent", "___")
builder.add_edge("tools", "END")`,
    solutionCode: `builder.add_edge("START", "agent")
builder.add_edge("agent", "tools")
builder.add_edge("tools", "END")`,
    evaluate: (code) => {
      if (/add_edge\(\s*["']agent["']\s*,\s*["']tools["']\s*\)/.test(code)) {
        return {
          passed: true,
          feedback: 'Graph connected! Signal flows START → agent → tools → END.',
          visualValue: 'connected',
        };
      }
      return {
        passed: false,
        feedback: 'Connect `"agent"` to `"tools"` using `builder.add_edge("agent", "tools")`.',
        visualValue: 'disconnected',
      };
    },
  },
];
