import { useEffect, useRef, useState } from 'react';
import CodeSnippet from '@/shared/components/CodeSnippet';
import regularSource from '../MobileNav/MobileNavBase.tsx?raw';
import animatedSource from '../MobileNav/AnimatedNav.tsx?raw';
import { MobileNavBase } from '@/shared/components/MobileNav';
import { MobileNavRoutes } from '@/shared/constants';
import './home.css';

type View = 'preview' | 'code';
type Option = 'regular' | 'animated';
type CopyState = 'idle' | 'copied' | 'failed';

const snippets: Record<Option, string> = { regular: regularSource, animated: animatedSource };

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

export default function HomeMobileShowcase() {
  const [view, setView] = useState<View>('preview');
  const [option, setOption] = useState<Option>('regular');
  const [activeRoute, setActiveRoute] = useState('/profile');
  const [copyState, setCopyState] = useState<CopyState>('idle');
  const copyTimer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (copyTimer.current !== null) window.clearTimeout(copyTimer.current);
    },
    [],
  );

  const selectOption = (next: Option) => {
    setOption(next);
    setCopyState('idle');
  };

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(snippets[option]);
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
      id="mobile-navigation"
      className="home-enterprise-bg"
      aria-labelledby="mobile-showcase-title"
    >
      <div className="mx-auto min-h-[1019px] w-[calc(100%-40px)] max-w-[1200px] border-x border-[#dcd6fa] px-5 pt-28 sm:w-full sm:px-10 lg:px-20 lg:pt-[179px]">
        <h2
          id="mobile-showcase-title"
          className="text-[30px] font-semibold leading-tight tracking-tight text-[#30354a]"
        >
          Mobile navigation
        </h2>
        <p className="mt-3 max-w-[825px] text-base leading-[1.6] text-[#5e6e99]">
          Keeps core destinations within easy reach on smaller screens using tab bars, bottom
          navigation, or compact menus. Clear labels and touch-friendly controls help users move
          between tasks.
        </p>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 lg:mt-[77px]">
          <div
            role="tablist"
            aria-label="Mobile navigation showcase view"
            className="inline-flex items-center rounded-xl bg-white p-2"
          >
            <button
              type="button"
              role="tab"
              id="mobile-preview-tab"
              aria-selected={view === 'preview'}
              aria-controls="mobile-showcase-panel"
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
              id="mobile-code-tab"
              aria-selected={view === 'code'}
              aria-controls="mobile-showcase-panel"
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
          id="mobile-showcase-panel"
          role="tabpanel"
          aria-labelledby={view === 'preview' ? 'mobile-preview-tab' : 'mobile-code-tab'}
          className="home-preview-grid relative mt-[14px] h-[600px] overflow-hidden rounded-xl px-4 pt-[51px] sm:px-6"
        >
          <div className="mx-auto flex w-fit rounded-xl bg-white p-2 text-sm">
            <button
              type="button"
              aria-pressed={option === 'regular'}
              onClick={() => {
                selectOption('regular');
              }}
              className={`${focusRing} rounded-lg px-3 py-1.5 ${option === 'regular' ? 'bg-[#836af0] text-white' : 'text-[#30354a]'}`}
            >
              Option 1
            </button>
            <button
              type="button"
              aria-pressed={option === 'animated'}
              onClick={() => {
                selectOption('animated');
              }}
              className={`${focusRing} rounded-lg px-3 py-1.5 ${option === 'animated' ? 'bg-[#836af0] text-white' : 'text-[#30354a]'}`}
            >
              Option 2
            </button>
          </div>

          {view === 'preview' ? (
            <div className="home-mobile-preview absolute bottom-[120px] left-1/2 w-[266px] -translate-x-1/2 sm:w-[290px]">
              <div className="w-[332px] origin-bottom-left scale-[0.8] sm:scale-[0.873]">
                <MobileNavBase
                  routes={MobileNavRoutes}
                  activeRoute={activeRoute}
                  onNavigate={setActiveRoute}
                  variant={option}
                />
              </div>
            </div>
          ) : (
            <CodeSnippet
              code={snippets[option]}
              language="tsx"
              filename={option === 'regular' ? 'MobileNavBase.tsx' : 'AnimatedNav.tsx'}
              showCopyButton={false}
              className="mx-auto mt-8 max-h-[440px] w-full max-w-[918px]"
            />
          )}
        </div>
      </div>
    </section>
  );
}
