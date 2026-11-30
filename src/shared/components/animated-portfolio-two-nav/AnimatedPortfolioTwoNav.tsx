import { useCallback, useEffect, useId, useState } from 'react';
import { Icon } from '@iconify/react';
import { AnimatePresence, motion } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { ICON } from '@/shared/utils/icon';
import { classNames } from '../utils/classNames';
import logo from './logo.png';
import menuIcon from './menu-icon.svg';
import panelImage from './panel-image.svg';
import { defaultLegalLinks, defaultLinks, defaultSocialLinks } from './content';
import type {
  AnimatedPortfolioTwoNavProps,
  PortfolioTwoFooterLink,
  PortfolioTwoNavLink,
} from './types';

const navFont =
  'font-["Helvetica_Now_Display","Helvetica_Neue","Segoe_UI",Helvetica,Arial,sans-serif]';

const overlayTransition = {
  duration: 0.6,
  ease: [0.4, 0, 0.2, 1] as const,
};

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#727487]';

function isCurrent(href: string, current: string, links: readonly PortfolioTwoNavLink[]) {
  if (!current) return false;
  const matches = links.filter((link) => {
    if (current === link.href) return true;
    if (link.href === '/') return false;
    if (current.startsWith(`${link.href}/`)) return true;
    return link.children?.some(
      (child) => current === child.href || current.startsWith(`${child.href}/`),
    );
  });
  if (matches.length === 0) return false;
  return matches.sort((left, right) => right.href.length - left.href.length)[0].href === href;
}

function FooterGroup({
  links,
  onNavigate,
}: {
  links: readonly PortfolioTwoFooterLink[];
  onNavigate: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-4">
      {links.map((link) => (
        <Link
          key={link.href}
          to={link.href}
          onClick={onNavigate}
          className={classNames(
            'text-lg leading-6 text-[#727487] transition-colors hover:text-[#f1f2f5]',
            focusRing,
          )}
        >
          {link.label}
        </Link>
      ))}
    </div>
  );
}

export default function AnimatedPortfolioTwoNav({
  brandName = 'BLK Labs',
  brandHref = '/',
  links = defaultLinks,
  legalLinks = defaultLegalLinks,
  socialLinks = defaultSocialLinks,
  panelImageSrc = panelImage,
  activeHref,
  defaultOpen = false,
  defaultHoveredId = null,
  className,
}: AnimatedPortfolioTwoNavProps) {
  const location = useLocation();
  const current = activeHref ?? location.pathname;
  const [open, setOpen] = useState(defaultOpen);
  const [hoveredId, setHoveredId] = useState<string | null>(defaultHoveredId);
  const [hoveredChildHref, setHoveredChildHref] = useState<string | null>(null);
  const menuId = useId();

  const close = useCallback(() => {
    setOpen(false);
    setHoveredId(null);
    setHoveredChildHref(null);
  }, []);
  const openMenu = useCallback(() => {
    setOpen(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, close]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  const currentLink = links.find((link) => isCurrent(link.href, current, links));
  const focusedId = hoveredId ?? currentLink?.id ?? links[0]?.id;

  return (
    <div className={classNames('@container bg-[#14161f]', className)}>
      <header className="relative z-20 bg-[#101116] px-5 pt-4 @min-[960px]:px-16">
        <div className="flex items-center justify-between pb-4">
          <Link to={brandHref} className={classNames('shrink-0', focusRing)} aria-label={brandName}>
            <img src={logo} alt="" className="size-12 rounded-full" />
          </Link>

          <button
            type="button"
            className={classNames(
              'inline-flex size-6 items-center justify-center text-[#f1f2f5]',
              focusRing,
            )}
            aria-expanded={open}
            aria-controls={menuId}
            aria-label="Open menu"
            onClick={openMenu}
          >
            <img src={menuIcon} alt="" className="size-6" />
          </button>
        </div>
        <div className="h-px w-full bg-[#313341]" aria-hidden="true" />
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            key="overlay"
            id={menuId}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={overlayTransition}
            className="fixed inset-0 z-50 flex bg-[rgba(33,34,43,0.8)] backdrop-blur-[12px] will-change-transform"
          >
            <div className="hidden h-full w-[min(26%,374px)] shrink-0 overflow-hidden @min-[720px]:block">
              <img src={panelImageSrc} alt="" className="h-full w-full object-cover" />
            </div>

            <div className={classNames('relative flex min-h-0 flex-1 flex-col', navFont)}>
              <button
                type="button"
                className={classNames(
                  'absolute right-5 top-8 z-10 inline-flex size-5 items-center justify-center rounded-full border border-[#727487] text-[#f1f2f5] @min-[960px]:right-[68px]',
                  focusRing,
                )}
                aria-label="Close menu"
                onClick={close}
              >
                <Icon icon={ICON.CLOSE} fontSize={12} aria-hidden="true" />
              </button>

              <nav
                aria-label="Primary"
                className="flex flex-1 flex-col overflow-auto px-5 pb-10 pt-28 @min-[960px]:px-6 @min-[960px]:pt-[144px]"
              >
                <ul className="flex flex-col items-start gap-10">
                  {links.map((link) => {
                    const children = link.children ?? [];
                    const active = focusedId === link.id;
                    const dimmed = focusedId !== link.id;
                    return (
                      <li
                        key={link.id}
                        onMouseEnter={() => {
                          setHoveredId(link.id);
                        }}
                        onMouseLeave={() => {
                          setHoveredId(null);
                          setHoveredChildHref(null);
                        }}
                        onFocus={() => {
                          setHoveredId(link.id);
                        }}
                        onBlur={(event) => {
                          if (!event.currentTarget.contains(event.relatedTarget))
                            setHoveredId(null);
                        }}
                        className={classNames(
                          'flex flex-wrap items-end gap-x-8 gap-y-3 transition-opacity duration-200 @min-[960px]:grid @min-[960px]:grid-cols-[172px_minmax(0,1fr)] @min-[960px]:items-center @min-[960px]:gap-x-6',
                          dimmed && 'opacity-30',
                        )}
                      >
                        <Link
                          to={link.href}
                          onClick={close}
                          className={classNames(
                            'text-[30px] leading-[44px] font-light transition-colors @min-[960px]:text-[36px]',
                            active ? 'text-[#f1f2f5]' : 'text-[#727487]',
                            focusRing,
                          )}
                        >
                          {link.label}
                        </Link>

                        {children.length > 0 ? (
                          <div
                            className="flex flex-wrap items-center gap-x-6 gap-y-2 pb-1 @min-[960px]:pb-0"
                            onMouseLeave={() => {
                              setHoveredChildHref(null);
                            }}
                            onBlur={(event) => {
                              if (!event.currentTarget.contains(event.relatedTarget))
                                setHoveredChildHref(null);
                            }}
                          >
                            {children.map((child, index) => (
                              <div
                                key={child.href}
                                className={classNames(
                                  'transition-opacity duration-200',
                                  active &&
                                    hoveredChildHref !== null &&
                                    hoveredChildHref !== child.href &&
                                    'opacity-30',
                                )}
                              >
                                <Link
                                  to={child.href}
                                  onClick={close}
                                  onMouseEnter={() => {
                                    setHoveredChildHref(child.href);
                                  }}
                                  onFocus={() => {
                                    setHoveredChildHref(child.href);
                                  }}
                                  className={classNames(
                                    'text-[20px] leading-8 font-light transition-colors @min-[960px]:text-[24px]',
                                    active && hoveredChildHref === child.href
                                      ? 'text-[#f1f2f5]'
                                      : 'text-[#52556c]',
                                    focusRing,
                                  )}
                                >
                                  {`${child.label}${index < children.length - 1 ? ',' : ''}`}
                                </Link>
                              </div>
                            ))}
                          </div>
                        ) : null}
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-[min(50vh,450px)] flex flex-wrap items-center justify-between gap-6">
                  <FooterGroup links={legalLinks} onNavigate={close} />
                  <FooterGroup links={socialLinks} onNavigate={close} />
                </div>
              </nav>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
