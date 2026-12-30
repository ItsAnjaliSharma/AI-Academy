import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { CodeExample } from '../types/notes';

export function CodeBlock({ example }: { example: CodeExample }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(example.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored in restricted contexts
    }
  };

  return (
    <div className="code-wrap">
      <div className="code-header">
        <span>
          <strong>{example.title}</strong>
          {example.filename ? ` · ${example.filename}` : ''} · {example.language}
        </span>
        <button className="copy-btn" onClick={handleCopy} type="button">
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="code-pre">
        <code>{example.code}</code>
      </pre>
    </div>
  );
}
