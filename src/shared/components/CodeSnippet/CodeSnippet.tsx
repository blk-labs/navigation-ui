import { useEffect, useRef, useState } from 'react';
import './codeSnippet.css';

export interface CodeSnippetProps {
  code: string;
  language: string;
  filename?: string;
  showLineNumbers?: boolean;
  highlightedLines?: number[];
  showCopyButton?: boolean;
  className?: string;
}

type CopyStatus = 'idle' | 'copied' | 'failed';

interface HighlightedCode {
  code: string;
  language: string;
  lines: string;
  html: string;
}

export default function CodeSnippet({
  code,
  language,
  filename,
  showLineNumbers = false,
  highlightedLines = [],
  showCopyButton = true,
  className = '',
}: CodeSnippetProps) {
  const [highlighted, setHighlighted] = useState<HighlightedCode | null>(null);
  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle');
  const copyTimer = useRef<number | null>(null);
  const lineKey = highlightedLines.join(',');

  useEffect(() => {
    let active = true;
    const lines = new Set(
      lineKey
        .split(',')
        .map(Number)
        .filter((line) => Number.isInteger(line) && line > 0),
    );

    async function highlight() {
      try {
        const { highlightSource } = await import('./highlightSource');
        const html = await highlightSource(code, language, lines);
        if (active) setHighlighted({ code, language, lines: lineKey, html });
      } catch {
        if (active) setHighlighted(null);
      }
    }

    void highlight();
    return () => {
      active = false;
    };
  }, [code, language, lineKey]);

  useEffect(
    () => () => {
      if (copyTimer.current !== null) window.clearTimeout(copyTimer.current);
    },
    [],
  );

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('failed');
    }
    if (copyTimer.current !== null) window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => {
      setCopyStatus('idle');
      copyTimer.current = null;
    }, 2000);
  };

  const currentHtml =
    highlighted?.code === code && highlighted.language === language && highlighted.lines === lineKey
      ? highlighted.html
      : null;

  return (
    <div
      className={`code-snippet flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#e3e4e8] bg-white ${className}`}
    >
      <div className="flex min-h-11 shrink-0 items-center justify-between gap-3 border-b border-[#e3e4e8] bg-[#f8f8fa] px-4 py-2 text-xs text-[#5c5f70] sm:px-5">
        <span className="min-w-0 truncate font-mono" title={filename ?? language}>
          {filename ?? language}
        </span>
        {showCopyButton && (
          <button
            type="button"
            onClick={() => void copyCode()}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1 font-medium text-[#30354a] hover:bg-[#e9e8f1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#836af0]"
            aria-label={copyStatus === 'copied' ? 'Code copied' : 'Copy code'}
          >
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
              className="size-4"
            >
              <rect x="7" y="6" width="10" height="11" rx="1.5" />
              <path d="M13 6V4.5A1.5 1.5 0 0 0 11.5 3h-7A1.5 1.5 0 0 0 3 4.5v8A1.5 1.5 0 0 0 4.5 14H7" />
            </svg>
            {copyStatus === 'copied' ? 'Copied' : copyStatus === 'failed' ? 'Copy failed' : 'Copy'}
          </button>
        )}
        <span className="sr-only" role="status" aria-live="polite">
          {copyStatus === 'copied'
            ? 'Code copied to clipboard'
            : copyStatus === 'failed'
              ? 'Unable to copy code'
              : ''}
        </span>
      </div>
      <div
        className={`min-h-0 overflow-auto ${showLineNumbers ? 'code-snippet-numbered' : ''}`}
        tabIndex={0}
      >
        {currentHtml === null ? (
          <pre className="code-snippet-fallback">
            <code>{code}</code>
          </pre>
        ) : (
          <div dangerouslySetInnerHTML={{ __html: currentHtml }} />
        )}
      </div>
    </div>
  );
}
