import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion, stagger, useReducedMotion, type Variants } from 'motion/react';
import { Link } from 'react-router-dom';
import { useContainerWidth } from '@/shared/hooks/useContainerWidth';
import { classNames } from '../utils/classNames';
import PreviewLink from '../common/PreviewLink';
import logo from './logo.svg';
import {
  defaultAnnouncement,
  defaultLinks,
  defaultPrimaryAction,
  defaultSecondaryAction,
} from './content';
import type { AnimatedCompanyNavProps } from './types';

const OPEN_HEIGHT = '70vh';
const MOBILE_OPEN_HEIGHT = '100dvh';
const OPEN_LAYER_INTERVAL = 0.18;
const CLOSE_LAYER_INTERVAL = 0.15;
const CLOSE_WIPE_DELAY = 0.22;
const LINK_REVEAL_DELAY = 0.42;

const overlayColors = ['bg-[#8a1c04]', 'bg-[#9775ed]', 'bg-[#412d9a]'];
const baseLayerCloseDelay = CLOSE_WIPE_DELAY + overlayColors.length * CLOSE_LAYER_INTERVAL;
const wipeTransition = {
  duration: 0.36,
  ease: [0.65, 0, 0.35, 1] as const,
};
const announcementTransition = { duration: 0.22, ease: 'easeInOut' } as const;
const instantTransition = { duration: 0 };

const linkVariants = {
  hidden: {
    opacity: 0,
    y: '100%',
    transition: { duration: 0.22, ease: 'easeIn' },
  },
  visible: {
    opacity: 1,
    y: '0%',
    transition: {
      opacity: { type: 'spring', mass: 1, stiffness: 100, damping: 20 },
      y: { duration: 0.28, ease: 'easeOut' },
    },
  },
} satisfies Variants;

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffd47e]';

const navFont = 'font-["Helvetica_Now_Display","Helvetica_Neue",system-ui,sans-serif]';

export default function AnimatedCompanyNav({
  brandName = 'BLK Labs',
  brandHref = '/',
  links = defaultLinks,
  activeHref,
  onNavigate,
  primaryAction = defaultPrimaryAction,
  secondaryAction = defaultSecondaryAction,
  announcement = defaultAnnouncement,
  openHeight,
  defaultOpen = false,
  className,
}: AnimatedCompanyNavProps) {
  const [open, setOpen] = useState(defaultOpen);
  const menuId = useId();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();
  const [containerRef, containerWidth] = useContainerWidth<HTMLDivElement>();
  const expandedHeight =
    openHeight ??
    (containerWidth !== null && containerWidth < 960 ? MOBILE_OPEN_HEIGHT : OPEN_HEIGHT);

  const close = useCallback(() => {
    setOpen(false);
  }, []);
  const toggle = useCallback(() => {
    setOpen((value) => !value);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      close();
      menuButtonRef.current?.focus();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, close]);

  const linkIntervals = Math.max(links.length - 1, 1);
  const menuVariants = {
    hidden: {
      transition: { delayChildren: stagger(Math.min(0.1, 0.4 / linkIntervals)) },
    },
    visible: {
      transition: {
        delayChildren: stagger(Math.min(0.14, 0.56 / linkIntervals), {
          startDelay: LINK_REVEAL_DELAY,
          from: 'last',
        }),
      },
    },
  } satisfies Variants;

  return (
    <div ref={containerRef} className={classNames('@container', className)}>
      <div className="relative isolate min-h-32 overflow-clip bg-[#3660da] @min-[960px]:min-h-20">
        <div className="pointer-events-none" aria-hidden="true">
          <motion.div
            initial={false}
            animate={{ height: open ? expandedHeight : 0 }}
            transition={
              reduceMotion
                ? instantTransition
                : { ...wipeTransition, delay: open ? 0 : baseLayerCloseDelay }
            }
            className="bg-[#f99300]"
          />
          {overlayColors.map((color, index) => (
            <motion.div
              key={color}
              initial={false}
              animate={{ scaleY: open ? 1 : 0 }}
              transition={
                reduceMotion
                  ? instantTransition
                  : {
                      ...wipeTransition,
                      delay: open
                        ? (index + 1) * OPEN_LAYER_INTERVAL
                        : CLOSE_WIPE_DELAY +
                          (overlayColors.length - 1 - index) * CLOSE_LAYER_INTERVAL,
                    }
              }
              style={{ height: expandedHeight }}
              className={classNames('absolute inset-x-0 top-0 origin-top', color)}
            />
          ))}
        </div>

        <div className="absolute inset-x-0 top-0 z-10 flex h-32 items-center justify-between gap-4 px-5 pt-7 text-white @min-[960px]:h-20 @min-[960px]:px-8 @min-[960px]:pt-0">
          <button
            ref={menuButtonRef}
            type="button"
            className={classNames(
              'inline-flex size-10 shrink-0 items-center justify-center rounded-lg text-white',
              focusRing,
            )}
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={toggle}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              aria-hidden="true"
              className="size-[30px] @min-[960px]:size-6"
            >
              <path d={open ? 'M5 5l14 14M19 5 5 19' : 'M4 6h16M4 12h16M4 18h16'} />
            </svg>
          </button>

          <PreviewLink
            to={brandHref}
            preview={Boolean(onNavigate)}
            className={classNames(
              'pointer-events-auto absolute left-1/2 top-[calc(50%+14px)] -translate-x-1/2 -translate-y-1/2 @min-[960px]:top-1/2',
              focusRing,
            )}
            ariaLabel={brandName}
          >
            <img src={logo} alt="" className="size-13 @min-[960px]:size-12" />
          </PreviewLink>

          <div className="flex shrink-0 items-center gap-2 @min-[960px]:gap-3">
            <PreviewLink
              to={primaryAction.href}
              preview={Boolean(onNavigate)}
              className={classNames(
                'hidden rounded-lg bg-white px-3.5 py-2 text-sm font-medium text-[#30354a] @min-[960px]:inline-flex @min-[960px]:px-4',
                focusRing,
              )}
            >
              {primaryAction.label}
            </PreviewLink>
            <PreviewLink
              to={secondaryAction.href}
              preview={Boolean(onNavigate)}
              className={classNames(
                'rounded-lg border border-white px-3.5 py-2 text-sm font-medium text-white @min-[960px]:px-4',
                focusRing,
              )}
            >
              {secondaryAction.label}
            </PreviewLink>
          </div>
        </div>

        <nav
          id={menuId}
          className="absolute inset-x-0 top-32 z-10 h-[calc(100dvh-8rem)] overflow-x-hidden overflow-y-auto px-6 text-white @min-[960px]:top-20 @min-[960px]:h-[calc(70vh-5rem)]"
          style={
            openHeight === undefined
              ? undefined
              : { height: `calc(${String(openHeight)}px - 8rem)` }
          }
          aria-label="Primary"
          aria-hidden={!open}
          inert={!open}
        >
          <AnimatePresence>
            {open ? (
              <motion.ul
                key="menu-links"
                initial={reduceMotion ? false : 'hidden'}
                animate="visible"
                exit={reduceMotion ? undefined : 'hidden'}
                variants={menuVariants}
                className={classNames(
                  'flex min-h-full flex-col items-center justify-start gap-9 pt-14 pb-6 text-center text-[40px]/[1.3] font-light @min-[960px]:justify-center @min-[960px]:gap-5.5 @min-[960px]:pt-2 @min-[960px]:text-3xl/[1.3]',
                  navFont,
                )}
              >
                {links.map((link) => {
                  const content = (
                    <>
                      <span>{link.label}</span>
                      <span
                        aria-hidden="true"
                        className={classNames(
                          'mt-1 h-px w-full bg-current transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none',
                          activeHref === link.href ? 'opacity-100' : 'opacity-0',
                        )}
                      />
                    </>
                  );

                  return (
                    <motion.li key={link.href} variants={linkVariants}>
                      {onNavigate ? (
                        <button
                          type="button"
                          aria-current={activeHref === link.href ? 'page' : undefined}
                          onClick={() => {
                            onNavigate(link.href);
                            close();
                          }}
                          className={classNames(
                            'group flex cursor-pointer flex-col items-stretch',
                            focusRing,
                          )}
                        >
                          {content}
                        </button>
                      ) : (
                        <Link
                          to={link.href}
                          aria-current={activeHref === link.href ? 'page' : undefined}
                          onClick={close}
                          className={classNames('group flex flex-col items-stretch', focusRing)}
                        >
                          {content}
                        </Link>
                      )}
                    </motion.li>
                  );
                })}
              </motion.ul>
            ) : null}
          </AnimatePresence>
        </nav>
      </div>

      <AnimatePresence initial={false}>
        {!open && announcement ? (
          <motion.p
            key="announcement"
            initial={{ height: 0, opacity: 0 }}
            animate={{
              height: 'auto',
              opacity: 1,
              transition: reduceMotion
                ? instantTransition
                : { ...announcementTransition, delay: baseLayerCloseDelay + 0.24 },
            }}
            exit={{ height: 0, opacity: 0 }}
            transition={reduceMotion ? instantTransition : announcementTransition}
            className="overflow-hidden bg-[#ffd47e] text-center text-sm text-[#30354a]"
          >
            <span className="block px-4 py-3.5 @min-[960px]:py-2.5">{announcement}</span>
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
