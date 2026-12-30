import { useState } from 'react';
import { GitBranch, Play, RotateCcw, ShieldCheck, ShieldAlert } from 'lucide-react';

type GraphNode = 'START' | 'agent' | 'human_approval' | 'tools' | 'final_answer' | 'END';

interface GraphState {
  messages: string[];
  needsTool: boolean;
  approved: boolean | null;
  stepCount: number;
}

const INITIAL_STATE: GraphState = {
  messages: ['User: Check GPU server cost & restart worker'],
  needsTool: true,
  approved: null,
  stepCount: 0,
};

export function LangGraphPlayground() {
  const [node, setNode] = useState<GraphNode>('START');
  const [state, setState] = useState<GraphState>(INITIAL_STATE);

  const reset = () => {
    setNode('START');
    setState(INITIAL_STATE);
  };

  const stepNext = (decision?: boolean) => {
    if (node === 'START') {
      setNode('agent');
      setState((s) => ({
        ...s,
        stepCount: s.stepCount + 1,
        messages: [...s.messages, 'Agent: Decided to call tool `restart_gpu_worker()`'],
      }));
    } else if (node === 'agent') {
      if (state.needsTool) {
        setNode('human_approval');
      } else {
        setNode('final_answer');
      }
    } else if (node === 'human_approval') {
      const ok = decision ?? true;
      if (ok) {
        setNode('tools');
        setState((s) => ({
          ...s,
          approved: true,
          stepCount: s.stepCount + 1,
          messages: [...s.messages, 'Human: Approved tool execution ✓'],
        }));
      } else {
        setNode('final_answer');
        setState((s) => ({
          ...s,
          approved: false,
          needsTool: false,
          stepCount: s.stepCount + 1,
          messages: [...s.messages, 'Human: Rejected tool execution ✗'],
        }));
      }
    } else if (node === 'tools') {
      setNode('agent');
      setState((s) => ({
        ...s,
        needsTool: false,
        stepCount: s.stepCount + 1,
        messages: [...s.messages, 'ToolMessage: Worker restarted (cost: $0.42/hr)'],
      }));
    } else if (node === 'final_answer') {
      setNode('END');
      setState((s) => ({
        ...s,
        stepCount: s.stepCount + 1,
        messages: [
          ...s.messages,
          s.approved === false
            ? 'Assistant: Action cancelled per human review.'
            : 'Assistant: Worker restarted safely. Current cost is $0.42/hr.',
        ],
      }));
    }
  };

  const nodes: { id: GraphNode; label: string }[] = [
    { id: 'START', label: 'START' },
    { id: 'agent', label: 'agent (LLM)' },
    { id: 'human_approval', label: 'interrupt (HITL)' },
    { id: 'tools', label: 'tools' },
    { id: 'final_answer', label: 'respond' },
    { id: 'END', label: 'END' },
  ];

  return (
    <div className="lab-card">
      <div className="lab-header">
        <div className="lab-title">
          <GitBranch size={16} />
          Live Lab: LangGraph StateGraph & Human-in-the-Loop Execution
        </div>
        <span className="lab-badge">INTERACTIVE</span>
      </div>
      <div className="lab-body">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
          {nodes.map((n, idx) => (
            <div key={n.id} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span
                className={`seg-btn ${node === n.id ? 'active' : ''}`}
                style={{
                  cursor: 'default',
                  borderColor: node === n.id ? 'var(--accent-emerald)' : undefined,
                  background: node === n.id ? 'var(--accent-emerald)' : undefined,
                  color: node === n.id ? '#022c22' : undefined,
                }}
              >
                {n.label}
              </span>
              {idx < nodes.length - 1 && <span style={{ color: 'var(--text-muted)' }}>→</span>}
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
          {node === 'human_approval' ? (
            <>
              <button type="button" className="primary-btn" style={{ padding: '7px 14px', fontSize: 13 }} onClick={() => stepNext(true)}>
                <ShieldCheck size={14} /> Approve & Resume
              </button>
              <button type="button" className="secondary-btn" style={{ padding: '7px 14px', fontSize: 13, color: 'var(--accent-rose)' }} onClick={() => stepNext(false)}>
                <ShieldAlert size={14} /> Reject Tool
              </button>
            </>
          ) : (
            <button
              type="button"
              className="primary-btn"
              style={{ padding: '7px 14px', fontSize: 13 }}
              disabled={node === 'END'}
              onClick={() => stepNext()}
            >
              <Play size={14} /> {node === 'END' ? 'Graph Finished' : 'Step Next Node'}
            </button>
          )}
          <button type="button" className="secondary-btn" style={{ padding: '7px 12px', fontSize: 13 }} onClick={reset}>
            <RotateCcw size={14} /> Reset Checkpoint
          </button>
        </div>

        <div className="lab-grid">
          <div className="stat-box">
            <div style={{ fontWeight: 700, marginBottom: 6, color: 'var(--accent-secondary)' }}>
              Checkpointed State Snapshot (step={state.stepCount})
            </div>
            <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>
              {JSON.stringify({ currentNode: node, needsTool: state.needsTool, approved: state.approved }, null, 2)}
            </pre>
          </div>
          <div className="stat-box">
            <div style={{ fontWeight: 700, marginBottom: 6, color: 'var(--accent-emerald)' }}>
              add_messages Reducer History
            </div>
            {state.messages.map((m, i) => (
              <div key={i} style={{ marginBottom: 4, color: 'var(--text-secondary)' }}>
                [{i + 1}] {m}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
