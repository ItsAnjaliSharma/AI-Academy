import { useState } from 'react';
import { Server, Send } from 'lucide-react';

const DEFAULT_PAYLOAD = JSON.stringify(
  {
    prompt: 'Explain attention in 2 sentences',
    temperature: 0.7,
    max_tokens: 128,
  },
  null,
  2
);

export function FastApiPlayground() {
  const [body, setBody] = useState(DEFAULT_PAYLOAD);
  const [status, setStatus] = useState<number>(200);
  const [responseJson, setResponseJson] = useState<string>(
    JSON.stringify(
      {
        status: 'ok',
        model: 'gpt-4o-mini',
        usage: { prompt_tokens: 7, completion_tokens: 34 },
        latency_ms: 142,
      },
      null,
      2
    )
  );

  const sendRequest = () => {
    try {
      const parsed = JSON.parse(body);
      const errors: { loc: string[]; msg: string; type: string }[] = [];

      if (typeof parsed.prompt !== 'string' || parsed.prompt.trim().length < 3) {
        errors.push({ loc: ['body', 'prompt'], msg: 'String should have at least 3 characters', type: 'string_too_short' });
      }
      if (typeof parsed.temperature !== 'number' || parsed.temperature < 0 || parsed.temperature > 2) {
        errors.push({ loc: ['body', 'temperature'], msg: 'Input should be between 0 and 2', type: 'value_error' });
      }
      if (!Number.isInteger(parsed.max_tokens) || parsed.max_tokens < 1 || parsed.max_tokens > 4096) {
        errors.push({ loc: ['body', 'max_tokens'], msg: 'Input should be an integer between 1 and 4096', type: 'int_range' });
      }

      if (errors.length > 0) {
        setStatus(422);
        setResponseJson(JSON.stringify({ detail: errors }, null, 2));
      } else {
        setStatus(200);
        setResponseJson(
          JSON.stringify(
            {
              status: 'ok',
              validated_prompt: parsed.prompt,
              temperature: parsed.temperature,
              max_tokens: parsed.max_tokens,
              answer: 'Self-attention lets each token weigh every other token in the sequence...',
            },
            null,
            2
          )
        );
      }
    } catch {
      setStatus(400);
      setResponseJson(JSON.stringify({ detail: 'Invalid JSON syntax in request body' }, null, 2));
    }
  };

  return (
    <div className="lab-card">
      <div className="lab-header">
        <div className="lab-title">
          <Server size={16} />
          Live Lab: FastAPI + Pydantic v2 Request Validator
        </div>
        <span className="lab-badge">INTERACTIVE</span>
      </div>
      <div className="lab-body">
        <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 10 }}>
          Try breaking <code>temperature</code> (e.g. <code>5.0</code>) or <code>prompt</code> (e.g. <code>"hi"</code>) to see FastAPI's automatic <code>422 Unprocessable Entity</code> validation!
        </div>
        <div className="lab-grid">
          <div>
            <div className="control-label">
              <span>POST /v1/generate (JSON Body)</span>
            </div>
            <textarea className="lab-textarea" rows={7} value={body} onChange={(e) => setBody(e.target.value)} />
            <button type="button" className="primary-btn" style={{ marginTop: 10, padding: '8px 14px', fontSize: 13 }} onClick={sendRequest}>
              <Send size={14} /> Send Request
            </button>
          </div>
          <div>
            <div className="control-label">
              <span>HTTP Response</span>
              <span style={{ color: status === 200 ? 'var(--accent-emerald)' : 'var(--accent-rose)' }}>
                Status: {status} {status === 200 ? 'OK' : status === 422 ? 'Unprocessable Entity' : 'Bad Request'}
              </span>
            </div>
            <div className="stat-box" style={{ minHeight: 158 }}>
              <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{responseJson}</pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
