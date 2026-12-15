import { useEffect, useRef, useState } from 'react';
import CodeSnippet from '@/shared/components/CodeSnippet';
import sourceCode from '../Sidebar/Sidebar.tsx?raw';
import Sidebar from '@/shared/components/Sidebar';
import { SIDEBAR_ROUTES } from '@/shared/constants';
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

export default function HomeSaasShowcase() {
  const [view, setView] = useState<View>('preview');
  const [activeRoute, setActiveRoute] = useState('');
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

  return (
    <section
      id="large-saas-platform"
      className="home-enterprise-bg"
      aria-labelledby="saas-showcase-title"
    >
      <div className="mx-auto min-h-[1148px] w-[calc(100%-40px)] max-w-[1200px] border-x border-[#dcd6fa] px-5 pb-5 pt-28 sm:w-full sm:px-10 lg:px-20 lg:pt-[160px]">
        <h2
          id="saas-showcase-title"
          className="text-[30px] font-semibold leading-tight tracking-tight text-[#30354a]"
        >
          Large Saas Platform
        </h2>
        <p className="mt-3 max-w-[820px] text-base leading-[1.6] text-[#5e6e99]">
          Structures a complex cloud platform into workspaces, modules, and settings. Layered
          navigation helps users move between tools, manage teams and permissions, and stay oriented
          across workflows.
        </p>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 lg:mt-[77px]">
          <div
            role="tablist"
            aria-label="Large Saas Platform showcase view"
            className="inline-flex items-center rounded-xl bg-white p-2"
          >
            <button
              type="button"
              role="tab"
              id="saas-preview-tab"
              aria-selected={view === 'preview'}
              aria-controls="saas-showcase-panel"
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
              id="saas-code-tab"
              aria-selected={view === 'code'}
              aria-controls="saas-showcase-panel"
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
          id="saas-showcase-panel"
          role="tabpanel"
          aria-labelledby={view === 'preview' ? 'saas-preview-tab' : 'saas-code-tab'}
          className="home-preview-grid mt-[14px] flex h-[728px] justify-center overflow-hidden rounded-xl px-4 pt-[48px]"
        >
          {view === 'preview' ? (
            <div
              className="home-saas-stage relative h-[633px] w-[170px] shrink-0"
              onSubmitCapture={(event) => {
                event.preventDefault();
                event.stopPropagation();
              }}
            >
              <div className="absolute left-0 top-0 w-[296px] origin-top-left scale-[0.574]">
                <Sidebar
                  groups={SIDEBAR_ROUTES}
                  activeRoute={activeRoute}
                  onNavigate={setActiveRoute}
                  user={{
                    name: 'Steven Olakunle',
                    email: 'olakunle@email.com',
                    onSignOut: () => {
                      setActiveRoute('');
                    },
                  }}
                  className="!h-[1103px]"
                />
              </div>
            </div>
          ) : (
            <CodeSnippet
              code={snippet}
              language="tsx"
              filename="Sidebar.tsx"
              showCopyButton={false}
              className="max-h-[632px] w-full max-w-[930px]"
            />
          )}
        </div>
      </div>
    </section>
  );
}
