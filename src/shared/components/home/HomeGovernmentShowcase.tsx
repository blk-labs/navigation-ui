import { useEffect, useRef, useState } from 'react';
import CodeSnippet from '@/shared/components/CodeSnippet';
import sourceCode from '../Navbar/Navbar.tsx?raw';
import { Navbar } from '@/shared/components/Navbar';
import { GOV_PORTAL_ROUTES } from '@/shared/constants';
import type { UserPortalProps } from '@/shared/components/UserPortal';
import './home.css';

type View = 'preview' | 'code';
type CopyState = 'idle' | 'copied' | 'failed';

const roles: UserPortalProps['roles'] = [
  { label: 'Business rep', value: 'business_rep' },
  { label: 'Citizen', value: 'citizen' },
];

const agencies: NonNullable<UserPortalProps['agencies']> = [
  { label: 'Agency 1', value: 'agency_1' },
  { label: 'Agency 2', value: 'agency_2' },
];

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
      <path d="M1.8 10s2.9-5 8.2-5 8.2 5 8.2 5-2.9 5-8.2 5-8.2-5Z" />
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

export default function HomeGovernmentShowcase() {
  const [view, setView] = useState<View>('preview');
  const [activeRoute, setActiveRoute] = useState('');
  const [role, setRole] = useState(roles[0].value);
  const [agency, setAgency] = useState(agencies[0].value);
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
      id="government-portal"
      className="home-enterprise-bg"
      aria-labelledby="government-showcase-title"
    >
      <div className="mx-auto min-h-[1130px] w-[calc(100%-40px)] max-w-[1200px] border-x border-[#dcd6fa] px-5 pb-20 pt-28 sm:w-full sm:px-10 lg:px-20 lg:pt-[289px]">
        <h2
          id="government-showcase-title"
          className="text-[30px] font-semibold leading-tight tracking-tight text-[#30354a]"
        >
          Government Portal
        </h2>
        <p className="mt-3 max-w-[870px] text-base leading-[1.6] text-[#5e6e99]">
          Organizes public services, official information, and online applications around citizens’
          needs. Accessible menus and clear categories help people find services, submit requests,
          and track progress.
        </p>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 lg:mt-[77px]">
          <div
            role="tablist"
            aria-label="Government portal showcase view"
            className="inline-flex items-center rounded-xl bg-white p-2"
          >
            <button
              type="button"
              role="tab"
              id="government-preview-tab"
              aria-selected={view === 'preview'}
              aria-controls="government-showcase-panel"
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
              id="government-code-tab"
              aria-selected={view === 'code'}
              aria-controls="government-showcase-panel"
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
            onClick={() => void copyCode()}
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
          id="government-showcase-panel"
          role="tabpanel"
          aria-labelledby={view === 'preview' ? 'government-preview-tab' : 'government-code-tab'}
          className="home-preview-grid mt-[14px] h-[600px] overflow-hidden rounded-xl px-4 pt-[55px] sm:px-6"
        >
          {view === 'preview' ? (
            <div className="home-government-preview mx-auto w-full max-w-[947px]">
              <div className="home-government-nav">
                <Navbar
                  routes={GOV_PORTAL_ROUTES}
                  activeRoute={activeRoute}
                  onNavigate={setActiveRoute}
                  userPortal={{
                    user: { name: 'Steven Olakunle', subtitle: 'Business rep' },
                    roles,
                    activeRole: role,
                    onRoleChange: setRole,
                    agencies,
                    activeAgency: agency,
                    onAgencyChange: setAgency,
                    onSignOut: () => {
                      setRole(roles[0].value);
                    },
                    defaultOpen: true,
                    defaultAgencyOpen: true,
                    contentClassName: 'home-government-account-menu',
                    agencyContentClassName: 'home-government-agency-menu',
                  }}
                />
              </div>
            </div>
          ) : (
            <CodeSnippet
              code={snippet}
              language="tsx"
              filename="Navbar.tsx"
              showCopyButton={false}
              className="mx-auto max-h-[490px] w-full max-w-[947px]"
            />
          )}
        </div>
      </div>
    </section>
  );
}
