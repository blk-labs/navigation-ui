import { useEffect, useRef, useState, type MouseEvent } from 'react';
import CodeSnippet from '@/shared/components/CodeSnippet';
import sourceCode from '../enterprise-nav/EnterpriseNav.tsx?raw';
import EnterpriseNav from '@/shared/components/enterprise-nav';
import './home.css';

type View = 'preview' | 'code';
type CopyState = 'idle' | 'copied' | 'failed';

const snippet = sourceCode;

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#836af0]';

function EyeIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
      className="size-4"
    >
      <path d="M1.8 10s2.9-5 8.2-5 8.2 5 8.2 5-2.9 5-8.2 5-8.2-5-8.2-5Z" />
      <circle cx="10" cy="10" r="2.2" />
    </svg>
  );
}

function CodeIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-4"
    >
      <path d="m7 5-5 5 5 5M13 5l5 5-5 5M11.5 3 8.5 17" />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-4"
    >
      <rect x="7" y="6" width="10" height="11" rx="1.5" />
      <path d="M13 6V4.5A1.5 1.5 0 0 0 11.5 3h-7A1.5 1.5 0 0 0 3 4.5v8A1.5 1.5 0 0 0 4.5 14H7" />
    </svg>
  );
}

export default function HomeEnterpriseShowcase() {
  const [view, setView] = useState<View>('preview');
  const [activeHref, setActiveHref] = useState('/');
  const [collapsed, setCollapsed] = useState(false);
  const [copyState, setCopyState] = useState<CopyState>('idle');
  const copyTimer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (copyTimer.current !== null) window.clearTimeout(copyTimer.current);
    },
    [],
  );

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopyState('copied');
    } catch {
      setCopyState('failed');
    }
    if (copyTimer.current !== null) window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => {
      setCopyState('idle');
      copyTimer.current = null;
    }, 2000);
  };

  const handlePreviewClick = (event: MouseEvent<HTMLDivElement>) => {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest('a[href]');
    if (!link || !event.currentTarget.contains(link)) return;
    event.preventDefault();
    setActiveHref(new URL((link as HTMLAnchorElement).href).pathname);
  };

  return (
    <section
      id="enterprise-dashboard"
      className="home-enterprise-bg"
      aria-labelledby="enterprise-showcase-title"
    >
      <div className="mx-auto min-h-[1055px] w-[calc(100%-40px)] max-w-[1200px] border-x border-[#dcd6fa] px-5 pb-16 pt-28 sm:w-full sm:px-10 lg:pb-0 lg:px-20 lg:pt-[154px]">
        <h2
          id="enterprise-showcase-title"
          className="text-[30px] font-semibold leading-tight tracking-tight text-[#30354a]"
        >
          Enterprise Dashboard
        </h2>
        <p className="mt-3 max-w-[790px] text-base leading-[1.6] text-[#5e6e99]">
          Brings business metrics, reports, and operational tools into one workspace. Clear
          navigation helps teams monitor performance, switch between departments, and access
          role-specific tasks.
        </p>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 lg:mt-[77px]">
          <div
            role="tablist"
            aria-label="Enterprise dashboard showcase view"
            className="inline-flex items-center rounded-xl bg-white p-2"
          >
            <button
              type="button"
              role="tab"
              id="enterprise-preview-tab"
              aria-selected={view === 'preview'}
              aria-controls="enterprise-showcase-panel"
              onClick={() => {
                setView('preview');
              }}
              className={`${focusRing} inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm ${view === 'preview' ? 'bg-[#836af0] text-white' : 'text-[#30354a]'}`}
            >
              <EyeIcon /> Preview
            </button>
            <button
              type="button"
              role="tab"
              id="enterprise-code-tab"
              aria-selected={view === 'code'}
              aria-controls="enterprise-showcase-panel"
              onClick={() => {
                setView('code');
              }}
              className={`${focusRing} inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm ${view === 'code' ? 'bg-[#836af0] text-white' : 'text-[#30354a]'}`}
            >
              <CodeIcon /> Source
            </button>
          </div>
          <button
            type="button"
            onClick={() => {
              void copyCode();
            }}
            className={`${focusRing} inline-flex min-h-9 items-center gap-2 rounded-lg bg-[#dcd5ff] px-3 text-sm text-[#30354a] transition-colors hover:bg-[#c9bdfd]`}
          >
            <CopyIcon />
            {copyState === 'copied'
              ? 'Copied!'
              : copyState === 'failed'
                ? 'Copy failed'
                : 'Copy file'}
          </button>
          <span className="sr-only" role="status" aria-live="polite">
            {copyState === 'copied'
              ? 'Code copied to clipboard'
              : copyState === 'failed'
                ? 'Unable to copy code'
                : ''}
          </span>
        </div>

        <div
          id="enterprise-showcase-panel"
          role="tabpanel"
          aria-labelledby={view === 'preview' ? 'enterprise-preview-tab' : 'enterprise-code-tab'}
          className="home-preview-grid mt-4 flex h-[660px] justify-center overflow-hidden rounded-xl px-4 pt-[35px]"
        >
          {view === 'preview' ? (
            <div
              className="home-enterprise-stage relative h-[590px] w-[169px] shrink-0"
              onClickCapture={handlePreviewClick}
            >
              <div
                className={`absolute top-0 w-[293px] origin-top-left scale-[0.577] transition-[left] duration-300 ${collapsed ? 'left-[57px]' : 'left-0'}`}
              >
                <EnterpriseNav
                  activeHref={activeHref}
                  collapsed={collapsed}
                  onCollapsedChange={setCollapsed}
                  className="!h-[1022px]"
                />
              </div>
            </div>
          ) : (
            <CodeSnippet
              code={snippet}
              language="tsx"
              filename="EnterpriseNav.tsx"
              showCopyButton={false}
              className="max-h-[590px] w-full max-w-[932px]"
            />
          )}
        </div>
      </div>
    </section>
  );
}
