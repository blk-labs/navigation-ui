import { useEffect, useRef, useState } from 'react';
import CodeSnippet from '@/shared/components/CodeSnippet';
import regularSource from '../website-nav/WebsiteNav.tsx?raw';
import animatedSource from '../animated-company-nav/AnimatedCompanyNav.tsx?raw';
import WebsiteNav from '@/shared/components/website-nav';
import AnimatedCompanyNav from '@/shared/components/animated-company-nav';
import {
  libraryWebsiteItems,
  websitePagePath,
} from '@/shared/components/website-nav/libraryContent';
import {
  animatedCompanyPagePath,
  libraryCompanyLinks,
  libraryCompanyPrimaryAction,
  libraryCompanySecondaryAction,
} from '@/shared/components/animated-company-nav/libraryContent';
import './home.css';

type View = 'preview' | 'code';
type Option = 'regular' | 'animated';
type CopyState = 'idle' | 'copied' | 'failed';

const snippets: Record<Option, string> = { regular: regularSource, animated: animatedSource };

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

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#836af0]';

export default function HomeWebsiteShowcase() {
  const [view, setView] = useState<View>('preview');
  const [option, setOption] = useState<Option>('regular');
  const [activeWebsiteHref, setActiveWebsiteHref] = useState(libraryWebsiteItems[0]?.href ?? '');
  const [activeCompanyHref, setActiveCompanyHref] = useState(libraryCompanyLinks[0]?.href ?? '');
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
    <section id="website-navigation" aria-labelledby="website-showcase-title">
      <div className="mx-auto min-h-[1051px] w-[calc(100%-40px)] max-w-[1200px] border-x border-[#ded8f7] px-5 pb-24 pt-28 sm:w-full sm:px-10 lg:px-20 lg:pt-[270px]">
        <h2
          id="website-showcase-title"
          className="text-[30px] font-semibold leading-tight tracking-tight text-[#4b5575]"
        >
          Website Navigation
        </h2>
        <p className="mt-3 max-w-[780px] text-base leading-[1.6] text-[#7583ad]">
          Organizes website pages into clear menus and categories so visitors can find information,
          understand where they are, and move easily between key sections.
        </p>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 lg:mt-[77px]">
          <div
            role="tablist"
            aria-label="Showcase view"
            className="inline-flex items-center rounded-xl bg-white p-2"
          >
            <button
              type="button"
              role="tab"
              id="website-preview-tab"
              aria-selected={view === 'preview'}
              aria-controls="website-showcase-panel"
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
              id="website-code-tab"
              aria-selected={view === 'code'}
              aria-controls="website-showcase-panel"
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
          id="website-showcase-panel"
          role="tabpanel"
          aria-labelledby={view === 'preview' ? 'website-preview-tab' : 'website-code-tab'}
          className={`home-preview-grid mt-4 overflow-hidden rounded-xl px-4 pt-[51px] sm:px-6 ${view === 'preview' ? (option === 'animated' ? 'h-[810px]' : 'h-[1140px] sm:h-[960px] xl:h-[650px]') : 'h-[450px]'}`}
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
            <div className="mx-auto mt-[52px] w-full max-w-[932px]">
              <div
                style={{
                  width: '107.5269%',
                  transform: 'scale(0.93)',
                  transformOrigin: 'top left',
                }}
              >
                {option === 'regular' ? (
                  <WebsiteNav
                    brandHref={websitePagePath}
                    items={libraryWebsiteItems}
                    activeHref={activeWebsiteHref}
                    onNavigate={setActiveWebsiteHref}
                    login={{ label: 'Our projects', href: `${websitePagePath}/projects` }}
                    signup={{ label: 'Book a call', href: `${websitePagePath}/contact` }}
                  />
                ) : (
                  <AnimatedCompanyNav
                    brandHref={animatedCompanyPagePath}
                    links={libraryCompanyLinks}
                    activeHref={activeCompanyHref}
                    onNavigate={setActiveCompanyHref}
                    primaryAction={libraryCompanyPrimaryAction}
                    secondaryAction={libraryCompanySecondaryAction}
                    openHeight={690}
                  />
                )}
              </div>
            </div>
          ) : (
            <CodeSnippet
              code={snippets[option]}
              language="tsx"
              filename={option === 'regular' ? 'WebsiteNav.tsx' : 'AnimatedCompanyNav.tsx'}
              showCopyButton={false}
              className="mx-auto mt-8 max-h-[440px] w-full max-w-[932px]"
            />
          )}
        </div>
      </div>
    </section>
  );
}
