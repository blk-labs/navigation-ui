import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-router-dom';
import { FigmaIcon, GitHubIcon } from './HomeIcons';
import logo from './logo.svg';
import './home.css';

const links = [
  { label: 'Home', href: '/' },
  { label: 'Websites', href: '/website-nav' },
  { label: 'Dashboard', href: '/enterprise-nav' },
  { label: 'Ecommerce', href: '/ecommerce-nav' },
  { label: 'Mobile', href: '/components#mobile-navigation' },
  { label: 'Govt. Portal', href: '/components#government-portal' },
  { label: 'Large Saas', href: '/components#large-saas' },
  { label: 'Portfolio website', href: '/animated-portfolio-nav' },
] as const;

const desktopLinkClass =
  'whitespace-nowrap text-[16px] font-medium leading-6 text-[#5e6e99] transition-colors hover:text-[#30354a] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#836af0]';

const mobileLinkClass =
  'flex h-[75px] items-center border-b border-[#dcd5ff] text-base font-medium capitalize text-[#5e6e99] transition-colors hover:text-[#382f79] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#836af0]';

function NavItem({
  label,
  href,
  mobile = false,
  onClick,
}: (typeof links)[number] & { mobile?: boolean; onClick?: () => void }) {
  const className = mobile ? mobileLinkClass : desktopLinkClass;
  return href.includes('#') ? (
    <a href={href} className={className} onClick={onClick}>
      {label}
    </a>
  ) : (
    <Link to={href} className={className} onClick={onClick}>
      {label}
    </Link>
  );
}

export default function HomeNavbar() {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const menuButton = menuButtonRef.current;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
      if (event.key !== 'Tab') return;

      const focusable = overlayRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      menuButton?.focus();
    };
  }, [open]);

  return (
    <header className="relative z-30 w-full border-b border-[#ddd6f6] bg-[#f5f2fe]">
      <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between px-7 min-[1280px]:h-[112px] min-[1280px]:justify-start min-[1280px]:px-4 min-[1360px]:px-0">
        <Link
          to="/"
          aria-label="Navigation UI home"
          className="shrink-0 rounded-full shadow-[10px_12px_15px_rgba(35,30,82,0.17)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#836af0]"
        >
          <img src={logo} alt="" className="size-[52px] rounded-full min-[1280px]:size-[66px]" />
        </Link>

        <nav
          aria-label="Homepage"
          className="ml-[72px] hidden items-center gap-12 min-[1280px]:flex"
        >
          {links.map((item) => (
            <NavItem key={item.href} {...item} />
          ))}
        </nav>

        <a
          href="https://github.com/blk-labs/navigation-ui"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View Navigation UI on GitHub"
          className="ml-auto hidden size-[52px] items-center justify-center rounded-xl border border-[#dcd5ff] bg-[#f0edfc] text-[#382f79] transition-colors hover:bg-[#e9e3ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#836af0] min-[1280px]:flex"
        >
          <GitHubIcon className="size-[26px]" />
        </a>

        <button
          ref={menuButtonRef}
          type="button"
          aria-label="Open navigation menu"
          aria-controls={menuId}
          aria-expanded={open}
          onClick={() => {
            setOpen(true);
          }}
          className="flex size-10 flex-col items-center justify-center gap-[4px] rounded-xl border border-[#dcd5ff] bg-[#f0edfc] text-[#382f79] transition-colors hover:bg-[#e9e3ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#836af0] min-[1280px]:hidden"
        >
          <span className="h-[2px] w-[19px] rounded-full bg-current" />
          <span className="h-[2px] w-[19px] rounded-full bg-current" />
          <span className="h-[2px] w-[19px] rounded-full bg-current" />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={overlayRef}
            id={menuId}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={reduceMotion ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: reduceMotion ? 0 : 0.24, ease: 'easeOut' }}
            className="home-hero-bg fixed inset-0 z-50 overflow-y-auto min-[1280px]:hidden"
          >
            <div className="mx-auto min-h-[100dvh] max-w-[500px] px-8">
              <div className="flex h-20 items-center justify-between">
                <Link
                  to="/"
                  aria-label="Navigation UI home"
                  onClick={() => {
                    setOpen(false);
                  }}
                  className="rounded-full shadow-[10px_12px_15px_rgba(35,30,82,0.17)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#836af0]"
                >
                  <img src={logo} alt="" className="size-[52px] rounded-full" />
                </Link>
                <button
                  ref={closeButtonRef}
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={() => {
                    setOpen(false);
                  }}
                  className="flex size-8 items-center justify-center text-[#382f79] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#836af0]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="size-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M6 6 18 18M18 6 6 18" />
                  </svg>
                </button>
              </div>

              <nav aria-label="Mobile homepage">
                <ul>
                  {links.map((item) => (
                    <li key={item.href} className="first:[&_a]:h-[66px] first:[&_a]:pt-[9px]">
                      <NavItem
                        {...item}
                        mobile
                        onClick={() => {
                          setOpen(false);
                        }}
                      />
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="flex gap-4 pt-6">
                <a
                  href="https://github.com/blk-labs/navigation-ui"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View Navigation UI on GitHub"
                  className="flex size-[52px] items-center justify-center rounded-xl border border-[#dcd5ff] bg-[#f0edfc] text-[#382f79] transition-colors hover:bg-[#e9e3ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#836af0]"
                >
                  <GitHubIcon className="size-[25px]" />
                </a>
                <a
                  href="https://www.figma.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Figma"
                  className="flex size-[52px] items-center justify-center rounded-xl border border-[#dcd5ff] bg-[#f0edfc] text-[#382f79] transition-colors hover:bg-[#e9e3ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#836af0]"
                >
                  <FigmaIcon className="size-[25px]" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
