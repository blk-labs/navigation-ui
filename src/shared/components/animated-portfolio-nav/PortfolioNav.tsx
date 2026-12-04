import { useId, useState } from 'react';
import { Icon } from '@iconify/react';
import { useLocation } from 'react-router-dom';
import PreviewLink from '../common/PreviewLink';
import { classNames } from '../utils/classNames';
import { defaultLinks } from './content';
import logo from './logo.svg';
import type { PortfolioNavProps } from './types';

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9cc0f4]';

export default function PortfolioNav({
  brandName = 'BLK Labs',
  brandHref = '/',
  links = defaultLinks,
  activeHref,
  onNavigate,
  mobileViewportHeight,
  className,
}: PortfolioNavProps) {
  const location = useLocation();
  const current = activeHref ?? location.pathname;
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuId = useId();

  const select = (href: string) => {
    onNavigate?.(href);
    setMobileOpen(false);
  };

  return (
    <header className={classNames('@container relative w-full bg-[#3660da] text-white', className)}>
      <div className="relative flex h-[124px] items-center justify-between px-5 @min-[960px]:hidden">
        <button
          type="button"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls={menuId}
          onClick={() => {
            setMobileOpen((value) => !value);
          }}
          className={classNames(
            'flex h-14 min-w-[70px] items-center justify-center rounded-lg border border-[#9cc0f4] bg-[#4b7ce6] text-sm',
            focusRing,
          )}
        >
          {mobileOpen ? 'Close' : 'Menu'}
        </button>
        <PreviewLink
          to={brandHref}
          preview={Boolean(onNavigate)}
          ariaLabel={brandName}
          className={focusRing}
        >
          <img src={logo} alt="" className="size-14 rounded-full" />
        </PreviewLink>
        {mobileOpen && (
          <nav
            id={menuId}
            aria-label="Mobile primary"
            className="absolute inset-x-0 top-[124px] z-20 overflow-y-auto bg-[#4b7ce6] px-5 py-5"
            style={
              mobileViewportHeight === undefined
                ? { height: 'calc(100dvh - 124px)' }
                : { height: Math.max(mobileViewportHeight - 124, 0) }
            }
          >
            <ul>
              {links.map((link) => (
                <li key={link.id} className="border-b border-[#83a5ef]">
                  <PreviewLink
                    to={link.href}
                    preview={Boolean(onNavigate)}
                    ariaCurrent={current === link.href ? 'page' : undefined}
                    onClick={
                      onNavigate
                        ? () => {
                            select(link.href);
                          }
                        : () => {
                            setMobileOpen(false);
                          }
                    }
                    className={classNames(
                      'flex h-[69px] w-full items-center gap-2 text-left text-[28px] font-light',
                      focusRing,
                    )}
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#3660da]">
                      <Icon icon={link.icon} fontSize={16} aria-hidden="true" />
                    </span>
                    {link.label}
                  </PreviewLink>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>

      <div className="mx-auto hidden max-w-360 items-center justify-between gap-6 px-5 py-5 @min-[960px]:flex @min-[960px]:px-20">
        <PreviewLink
          to={brandHref}
          preview={Boolean(onNavigate)}
          ariaLabel={brandName}
          className={classNames('shrink-0', focusRing)}
        >
          <img src={logo} alt="" className="size-[52px] rounded-full" />
        </PreviewLink>
        <nav aria-label="Primary" className="flex flex-wrap items-center justify-end gap-2">
          {links.map((link) => (
            <PreviewLink
              key={link.id}
              to={link.href}
              preview={Boolean(onNavigate)}
              ariaCurrent={current === link.href ? 'page' : undefined}
              onClick={
                onNavigate
                  ? () => {
                      select(link.href);
                    }
                  : undefined
              }
              className={classNames(
                'flex h-14 items-center gap-2 rounded-lg border px-4 text-sm',
                current === link.href
                  ? 'border-[#f5f6fa] bg-[#f5f6fa] text-[#3660da]'
                  : 'border-[#9cc0f4] bg-[#4b7ce6] text-white',
                focusRing,
              )}
            >
              <Icon icon={link.icon} fontSize={20} aria-hidden="true" />
              {link.label}
            </PreviewLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
