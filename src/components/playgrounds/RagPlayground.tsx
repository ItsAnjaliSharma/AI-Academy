import { useMemo, useState } from 'react';
import { Database, Search } from 'lucide-react';

const DOC_CHUNKS = [
  {
    id: 'chunk-1',
    source: 'langgraph_docs.md',
    text: 'LangGraph uses StateGraph with typed state, nodes, and conditional edges for cyclic agent workflows.',
    keywords: ['langgraph', 'state', 'graph', 'nodes', 'edges', 'agent', 'cyclic'],
  },
  {
    id: 'chunk-2',
    source: 'fastapi_guide.md',
    text: 'FastAPI validates request bodies with Pydantic v2 models and generates OpenAPI schemas automatically.',
    keywords: ['fastapi', 'pydantic', 'api', 'validation', 'schema', 'async', 'endpoint'],
  },
  {
    id: 'chunk-3',
    source: 'mlops_mlflow.md',
    text: 'MLflow tracks experiment parameters, metrics, and model artifacts, while DVC versions large datasets.',
    keywords: ['mlflow', 'dvc', 'mlops', 'tracking', 'metrics', 'version', 'artifacts'],
  },
  {
    id: 'chunk-4',
    source: 'rag_architecture.md',
    text: 'RAG splits documents into overlapping chunks, embeds them into vectors, and retrieves top-k context via cosine similarity.',
    keywords: ['rag', 'retrieval', 'chunks', 'embeddings', 'vector', 'cosine', 'context'],
  },
];

function scoreChunk(query: string, keywords: string[]): number {
  const words = query.toLowerCase().split(/\W+/).filter(Boolean);
  if (!words.length) return 0.12;
  let hits = 0;
  for (const w of words) {
    if (keywords.some((k) => k.includes(w) || w.includes(k))) hits += 1;
  }
  return Math.min(0.98, 0.18 + (hits / Math.max(2, words.length)) * 0.78);
}

export function RagPlayground() {
  const [query, setQuery] = useState('How does LangGraph handle cyclic agent state?');
  const [threshold, setThreshold] = useState(0.45);

  const ranked = useMemo(() => {
    return DOC_CHUNKS.map((c) => ({
      ...c,
      score: scoreChunk(query, c.keywords),
    })).sort((a, b) => b.score - a.score);
  }, [query]);

  const retrieved = ranked.filter((r) => r.score >= threshold);

  return (
    <div className="lab-card">
      <div className="lab-header">
        <div className="lab-title">
          <Database size={16} />
          Live Lab: RAG Retrieval & Prompt Augmentation Pipeline
        </div>
        <span className="lab-badge">INTERACTIVE</span>
      </div>
      <div className="lab-body">
        <div className="control-group">
          <div className="control-label">
            <span>User Query</span>
            <span>Cosine Threshold: {threshold.toFixed(2)}</span>
          </div>
          <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
            <input
              className="lab-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask about LangGraph, FastAPI, MLflow, or RAG..."
            />
          </div>
          <input
            type="range"
            min={0.2}
            max={0.85}
            step={0.05}
            value={threshold}
            onChange={(e) => setThreshold(parseFloat(e.target.value))}
          />
        </div>

        <div className="lab-grid">
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 8, color: 'var(--text-secondary)' }}>
              <Search size={12} style={{ verticalAlign: 'middle' }} /> Vector Store Top-K Matches
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {ranked.map((chunk) => {
                const kept = chunk.score >= threshold;
                return (
                  <div
                    key={chunk.id}
                    className="stat-box"
                    style={{
                      opacity: kept ? 1 : 0.45,
                      borderColor: kept ? 'var(--accent-emerald)' : 'var(--border-subtle)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <strong>{chunk.source}</strong>
                      <span style={{ color: kept ? 'var(--accent-emerald)' : 'var(--text-muted)' }}>
                        sim={chunk.score.toFixed(2)} {kept ? '✓' : 'filtered'}
                      </span>
                    </div>
                    <div style={{ fontFamily: 'var(--font-sans)', color: 'var(--text-secondary)' }}>{chunk.text}</div>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 8, color: 'var(--text-secondary)' }}>
              Augmented LLM Prompt Context
            </div>
            <div className="stat-box" style={{ whiteSpace: 'pre-wrap', lineHeight: 1.5 }}>
              {`System: Answer using ONLY the retrieved context.\n\nContext (${retrieved.length} chunks):\n${
                retrieved.length
                  ? retrieved.map((r) => `- [${r.source}] ${r.text}`).join('\n')
                  : '(No chunks passed similarity threshold — model should say "I do not know")'
              }\n\nQuestion: ${query}`}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
