import { useEffect, useId, useRef, useState } from 'react';
import { Icon } from '@iconify/react';
import { AnimatePresence, motion } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { classNames } from '../utils/classNames';
import PreviewLink from '../common/PreviewLink';
import logo from './logo.svg';
import { defaultLinks } from './content';
import type { AnimatedPortfolioNavProps, PortfolioNavLink } from './types';

const pillTransition = {
  duration: 0.4,
  ease: [0.4, 0, 0.2, 1],
} as const;

const contentTransition = { duration: 0.4, ease: [0.4, 0, 0.2, 1] } as const;

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9cc0f4]';

const mobileNavFont =
  'font-["Helvetica_Now_Display","Helvetica_Neue","Segoe_UI",Helvetica,Arial,sans-serif]';

function isCurrent(href: string, current: string, links: readonly PortfolioNavLink[]) {
  if (!current) return false;
  const matches = links.filter((link) => {
    if (current === link.href) return true;
    if (link.href === '/') return false;
    return current.startsWith(`${link.href}/`);
  });
  matches.sort((left, right) => right.href.length - left.href.length);
  return matches.length > 0 && matches[0].href === href;
}

function MenuItem({
  link,
  expanded,
  current,
  onHoverStart,
  onHoverEnd,
  onNavigate,
}: {
  link: PortfolioNavLink;
  expanded: boolean;
  current: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onNavigate?: (href: string) => void;
}) {
  const content = (
      <motion.span
        layout
        initial={false}
        animate={{
          width: expanded ? 'auto' : 56,
          paddingLeft: expanded ? 16 : 0,
          paddingRight: expanded ? 16 : 0,
          backgroundColor: expanded ? '#f5f6fa' : '#4b7ce6',
          borderColor: expanded ? '#f5f6fa' : '#9cc0f4',
          color: expanded ? '#4b7ce6' : '#ffffff',
        }}
        transition={pillTransition}
        className="relative flex h-14 min-w-14 items-center justify-center overflow-hidden rounded-lg border border-solid"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {expanded ? (
            <motion.span
              key="label"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 18 }}
              transition={contentTransition}
              className="whitespace-nowrap text-[14px] font-normal leading-none"
            >
              {link.label}
            </motion.span>
          ) : (
            <motion.span
              key="icon"
              initial={{ opacity: 0, y: -18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={contentTransition}
              className="inline-flex text-white"
            >
              <Icon icon={link.icon} fontSize={24} aria-hidden="true" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.span>
  );

  const props = {
    'aria-label': link.label,
    'aria-current': current ? ('page' as const) : undefined,
    onMouseEnter: onHoverStart,
    onMouseLeave: onHoverEnd,
    onFocus: onHoverStart,
    onBlur: onHoverEnd,
    className: focusRing,
  };

  return onNavigate ? (
    <button type="button" onClick={() => { onNavigate(link.href); }} {...props}>
      {content}
    </button>
  ) : (
    <Link to={link.href} {...props}>
      {content}
    </Link>
  );
}

export default function AnimatedPortfolioNav({
  brandName = 'BLK Labs',
  brandHref = '/',
  links = defaultLinks,
  activeHref,
  onNavigate,
  defaultHoveredId = null,
  mobileViewportHeight,
  className,
}: AnimatedPortfolioNavProps) {
  const location = useLocation();
  const current = activeHref ?? location.pathname;
  const [hoveredId, setHoveredId] = useState<string | null>(defaultHoveredId);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileContentVisible, setMobileContentVisible] = useState(false);
  const [mobileButtonHovered, setMobileButtonHovered] = useState(false);
  const [keepCloseLabel, setKeepCloseLabel] = useState(false);
  const closeLabelTimer = useRef<number | null>(null);
  const mobileMenuId = useId();

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setMobileButtonHovered(false);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setMobileContentVisible(false);
      setKeepCloseLabel(false);
    }
  };

  useEffect(
    () => () => {
      if (closeLabelTimer.current !== null) window.clearTimeout(closeLabelTimer.current);
    },
    [],
  );

  useEffect(() => {
    if (!mobileOpen || onNavigate) return;
    const desktopQuery = window.matchMedia('(min-width: 960px)');
    const previousOverflow = document.body.style.overflow;
    const updateOverflow = () => {
      document.body.style.overflow = desktopQuery.matches ? previousOverflow : 'hidden';
    };
    updateOverflow();
    desktopQuery.addEventListener('change', updateOverflow);
    return () => {
      document.body.style.overflow = previousOverflow;
      desktopQuery.removeEventListener('change', updateOverflow);
    };
  }, [mobileOpen, onNavigate]);

  const toggleMobileMenu = () => {
    if (mobileOpen) {
      closeMobileMenu();
    } else {
      if (closeLabelTimer.current !== null) {
        window.clearTimeout(closeLabelTimer.current);
        closeLabelTimer.current = null;
      }
      setKeepCloseLabel(false);
      setMobileContentVisible(true);
      setMobileOpen(true);
    }
  };
  const showCloseLabel = mobileContentVisible || mobileButtonHovered || keepCloseLabel;

  return (
    <header className={classNames('@container relative bg-[#3660da]', className)}>
      <div className="relative h-[124px] @min-[960px]:hidden">
        <PreviewLink
          to={brandHref}
          preview={Boolean(onNavigate)}
          className={classNames('absolute right-4 top-11 size-14 rounded-full', focusRing)}
          ariaLabel={brandName}
        >
          <img src={logo} alt="" className="size-14 rounded-full" />
        </PreviewLink>

        <div
          className={classNames(
            'absolute left-5 top-11 z-10 overflow-hidden rounded-lg border border-[#9cc0f4] bg-[#4b7ce6] transition-[width,height] motion-reduce:transition-none',
            mobileOpen
              ? 'h-[calc(100dvh-124px)] w-[calc(100%-36px)] duration-[330ms] ease-[cubic-bezier(0.16,1.2,0.3,1)]'
              : 'h-14 w-[70px] duration-[250ms] ease-in',
          )}
          onTransitionEnd={(event) => {
            if (
              event.target === event.currentTarget &&
              event.propertyName === 'height' &&
              !mobileOpen
            ) {
              setMobileContentVisible(false);
              setKeepCloseLabel(true);
              if (closeLabelTimer.current !== null) window.clearTimeout(closeLabelTimer.current);
              closeLabelTimer.current = window.setTimeout(() => {
                setKeepCloseLabel(false);
                closeLabelTimer.current = null;
              }, 700);
            }
          }}
          style={
            mobileViewportHeight === undefined || !mobileOpen
              ? undefined
              : { height: Math.max(mobileViewportHeight - 44, 56) }
          }
        >
          <button
            type="button"
            aria-controls={mobileMenuId}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={toggleMobileMenu}
            onMouseEnter={() => {
              setMobileButtonHovered(true);
            }}
            onMouseLeave={() => {
              setMobileButtonHovered(false);
            }}
            className={classNames(
              'absolute right-0 top-0 z-10 h-14 w-[70px] overflow-hidden text-sm text-white',
              focusRing,
            )}
          >
            <span
              aria-hidden="true"
              className={classNames(
                'absolute inset-0 flex items-center justify-center transition-[translate,opacity] duration-200 ease-in-out motion-reduce:transition-none',
                showCloseLabel ? '-translate-y-full opacity-0' : 'translate-y-0 opacity-100',
              )}
            >
              Menu
            </span>
            <span
              aria-hidden="true"
              className={classNames(
                'absolute inset-0 flex items-center justify-center transition-[translate,opacity] duration-200 ease-in-out motion-reduce:transition-none',
                showCloseLabel ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0',
              )}
            >
              Close
            </span>
          </button>

          <nav
            id={mobileMenuId}
            aria-label="Mobile primary"
            aria-hidden={!mobileOpen}
            inert={!mobileOpen}
            className={classNames(
              'h-full overflow-y-auto px-4 pt-[58px] pb-4 text-white transition-opacity motion-reduce:transition-none',
              mobileNavFont,
              mobileOpen
                ? 'opacity-100 delay-[70ms] duration-[120ms]'
                : 'opacity-0 delay-[100ms] duration-[80ms]',
              !mobileContentVisible && 'invisible',
            )}
          >
            <ul>
              {links.map((link) => (
                <li key={link.id} className="border-b border-[#83a5ef]">
                  <PreviewLink
                    to={link.href}
                    preview={Boolean(onNavigate)}
                    ariaLabel={link.label}
                    ariaCurrent={isCurrent(link.href, current, links) ? 'page' : undefined}
                    onClick={onNavigate ? () => {
                      onNavigate(link.href);
                      closeMobileMenu();
                    } : undefined}
                    className={classNames(
                      'flex h-[69px] w-full items-center gap-2 text-[28px] leading-9 font-light',
                      focusRing,
                    )}
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#3660da]">
                      <Icon icon={link.icon} fontSize={16} aria-hidden="true" />
                    </span>
                    <span>{link.label}</span>
                  </PreviewLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="mx-auto hidden max-w-360 items-center justify-between gap-6 px-5 py-[26px] @min-[960px]:flex @min-[960px]:px-20">
        <PreviewLink to={brandHref} preview={Boolean(onNavigate)} className={classNames('shrink-0', focusRing)} ariaLabel={brandName}>
          <img src={logo} alt="" className="size-[52px] rounded-full" />
        </PreviewLink>

        <nav aria-label="Primary" className="flex items-center justify-end gap-2">
          {links.map((link) => {
            const currentPage = isCurrent(link.href, current, links);
            const expanded = hoveredId === link.id;
            return (
              <MenuItem
                key={link.id}
                link={link}
                expanded={expanded}
                current={currentPage}
                onHoverStart={() => {
                  setHoveredId(link.id);
                }}
                onHoverEnd={() => {
                  setHoveredId(null);
                }}
                onNavigate={onNavigate}
              />
            );
          })}
        </nav>
      </div>
    </header>
  );
}
