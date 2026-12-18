import { useEffect, useState } from 'react';
import { AnimatePresence, motion, type Variants } from 'motion/react';

import Icon from '../ecommerce-nav/EcommerceIcon';
import Logo from '../Logo';
import logo from './logo.svg';
import { classNames } from '../utils/classNames';
import Searchbox from '../Search/Searchbox';
import type { EcomNavProps, EcomNavRoute, SubRoute, MobileMenuProps } from './types';
import { Link, useNavigate } from 'react-router-dom';
import { useContainerWidth } from '@/shared/hooks/useContainerWidth';
const MOBILE_MAX = 768;

const btnClass =
  'flex-center hover:bg-primary transition-all duration-200 ease-in-out gap-1 cursor-pointer py-2 rounded-xl px-1.5';

const groupSubRoutes = (subRoutes: SubRoute[]) => {
  const map = new Map<string, SubRoute[]>();
  subRoutes.forEach((s) => {
    const key = s.group ?? '';
    map.set(key, [...(map.get(key) ?? []), s]);
  });
  return [...map.entries()];
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function EcomNav({ routes, activeSubRoute, onNavigate }: EcomNavProps) {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState<string | null>(null);
  const [preview, setPreview] = useState<SubRoute | null>(null);
  const [headerRef, width] = useContainerWidth<HTMLElement>();
  const isMobile = width !== null && width < MOBILE_MAX;
  const isControlled = activeSubRoute !== undefined;
  const [menuOpen, setMenuOpen] = useState(false);
  const [openRoute, setOpenRoute] = useState<string | null>(null);
  const activeRoute = routes.find((r) => r.label === hovered);
  const selectedCategory = activeSubRoute
    ? routes.find(
        (route) =>
          route.route === activeSubRoute ||
          route.subRoutes?.some((sub) => sub.route === activeSubRoute),
      )
    : undefined;
  const subRoutes = activeRoute?.subRoutes;
  const showPanel = !!subRoutes?.length;
  const image = preview ?? subRoutes?.[0];

  const close = () => {
    setHovered(null);
    setPreview(null);
  };

  useEffect(() => {
    const sources = new Set(
      routes.flatMap((route) => route.subRoutes?.map((sub) => sub.image) ?? []),
    );
    sources.forEach((src) => {
      if (!src) return;
      const img = new Image();
      img.src = src;
    });
  }, [routes]);

  const closeMenu = () => {
    setMenuOpen(false);
    setOpenRoute(null);
  };

  const navigateCategory = (route: EcomNavRoute) => {
    const destination = route.route ?? `/${route.label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
    if (isControlled) onNavigate?.(destination);
    else void navigate(destination);
    close();
    closeMenu();
  };

  if (!isMobile && menuOpen) closeMenu();

  return (
    <header ref={headerRef} className="@container relative flex flex-col w-full">
      <section className="w-full relative">
        <AnimatePresence>
          {isMobile && menuOpen && (
            <motion.div
              key="menu-bg"
              aria-hidden
              className="absolute inset-x-0 top-0 z-0 h-screen origin-top bg-accent-600 will-change-transform"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              exit={{ scaleY: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
            />
          )}
        </AnimatePresence>
        <nav className="relative z-10 w-full h-max text-sm px-4 pt-14 py-6 @md:px-16 text-neutral-50 @md:py-7 bg-accent-600 flex-between">
          <Logo src={logo} hasLabel={!isMobile} inert={isControlled} />
          {!isMobile && <Searchbox variant="animated" />}
          {isMobile ? (
            <button
              type="button"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => {
                if (menuOpen) {
                  closeMenu();
                } else setMenuOpen(true);
              }}
              className="cursor-pointer flex-center size-10"
            >
              <BurgerIcon open={menuOpen} />
            </button>
          ) : (
            <aside className="flex-center gap-6">
              <button className={btnClass}>
                Account <Icon icon="ri:user-6-fill" />
              </button>
              <button className={btnClass}>
                Help <Icon icon="ri:question-line" />
              </button>
              <button className={classNames(btnClass, 'bg-accent-500 px-2.5! py-4!')}>
                <Icon icon="ri:shopping-cart-2-fill" fontSize={20} />
                Cart
              </button>
            </aside>
          )}
        </nav>

        {isMobile ? (
          <AnimatePresence>
            {menuOpen && (
              <MobileMenu
                key="mobile-menu"
                routes={routes}
                openRoute={openRoute}
                onToggle={(label) => {
                  setOpenRoute((cur) => (cur === label ? null : label));
                }}
                onCategoryNavigate={navigateCategory}
                activeSubRoute={activeSubRoute}
                onNavigate={onNavigate}
                onClose={closeMenu}
              />
            )}
          </AnimatePresence>
        ) : (
          <div className="relative w-full bg-white" onMouseLeave={close}>
            <div className="flex-center gap-6 h-16">
              {routes.map((el) => (
                <button
                  key={el.label}
                  type="button"
                  aria-current={selectedCategory === el ? 'page' : undefined}
                  onMouseEnter={() => {
                    setHovered(el.label);
                    setPreview(null);
                  }}
                  onFocus={() => {
                    setHovered(el.label);
                    setPreview(null);
                  }}
                  onClick={() => {
                    if (!el.subRoutes?.length) navigateCategory(el);
                  }}
                  className="relative py-1.5 px-4 cursor-pointer"
                >
                  {(hovered === el.label || (!hovered && selectedCategory === el)) && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute inset-0 rounded-full bg-accent-500"
                      transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                    />
                  )}
                  <span
                    className={classNames(
                      'relative z-10 transition-colors duration-200',
                      hovered === el.label || (!hovered && selectedCategory === el)
                        ? 'text-white'
                        : 'text-neutral-950',
                    )}
                  >
                    {el.label}
                  </span>
                </button>
              ))}
            </div>

            <AnimatePresence>
              {showPanel && activeRoute && (
                <motion.div
                  key="panel"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}

                  className="absolute  inset-x-0 pt-5 mx-auto z-50 w-[calc(100%-8rem)]"
                >
                  <div className="flex justify-between gap-10 rounded-[40px] bg-accent-500 p-14 text-white">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeRoute.label}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.12 }}
                        className="flex gap-16 pt-16"
                      >
                        {groupSubRoutes(subRoutes).map(([group, items]) => (
                          <div key={group} className="flex flex-col gap-3">
                            {group && <h4 className="text-[#C5D9F8] mb-2">{group}</h4>}
                            {items.map((link) => {
                              const isActive = isControlled && activeSubRoute === link.route;
                              const linkContent = (
                                <>
                                  <span className="block transition-transform duration-500 ease-out group-hover:translate-y-full">
                                    {link.label}
                                  </span>
                                  <span
                                    aria-hidden
                                    className={classNames(
                                      'absolute inset-0 block -translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0',
                                      isActive && 'underline underline-offset-4',
                                    )}
                                  >
                                    {link.label}
                                  </span>
                                </>
                              );

                              return isControlled ? (
                                <button
                                  key={link.route}
                                  type="button"
                                  onClick={() => {
                                    onNavigate?.(link.route);

                                    setHovered(null);
                                  }}
                                  onMouseEnter={() => {
                                    setPreview(link);
                                  }}
                                  className={classNames(
                                    'group relative cursor-pointer block overflow-hidden text-left text-lg leading-normal text-neutral-50',
                                    isActive && 'underline underline-offset-4',
                                  )}
                                >
                                  {linkContent}
                                </button>
                              ) : (
                                <Link
                                  key={link.route}
                                  to={link.route}
                                  onMouseEnter={() => {
                                    setPreview(link);
                                  }}
                                  onClick={() => {
                                    setHovered(null);
                                  }}
                                  className="group relative block overflow-hidden text-lg leading-normal text-neutral-50"
                                >
                                  {linkContent}
                                </Link>
                              );
                            })}
                          </div>
                        ))}
                      </motion.div>
                    </AnimatePresence>

                    <PreviewImage src={image?.image} index={image?.imageIndex} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </section>
    </header>
  );
}

function PreviewImage({ src, index }: { src?: string; index?: number }) {
  return (
    <div className="relative size-56 shrink-0 overflow-hidden rounded-3xl">
      <AnimatePresence initial={false}>
        {src && (
          <motion.img
            loading="lazy"
            key={`${src}:${String(index ?? 'full')}`}
            src={src}
            alt=""
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { delay: 0.25, duration: 0 } }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className={classNames(
              'absolute object-cover',
              index === undefined ? 'inset-0 size-full' : 'max-w-none',
            )}
            style={
              index === undefined
                ? undefined
                : {
                    width: '300%',
                    height: '300%',
                    left: `${String(-(index % 3) * 100)}%`,
                    top: `${String(-Math.floor(index / 3) * 100)}%`,
                  }
            }
          />
        )}
      </AnimatePresence>
    </div>
  );
}

const listVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.04, delayChildren: 0.12 } },
};

const rowVariants: Variants = {
  hidden: { opacity: 0, y: -12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE } },
};

const panelVariants: Variants = {
  closed: { height: 0, opacity: 0, transition: { duration: 0.3, ease: EASE } },
  open: {
    height: 'auto',
    opacity: 1,
    transition: { duration: 0.35, ease: EASE, staggerChildren: 0.03, delayChildren: 0.06 },
  },
};

const subItemVariants: Variants = {
  closed: { opacity: 0, y: -8 },
  open: { opacity: 1, y: 0, transition: { duration: 0.25, ease: EASE } },
};

function BurgerIcon({ open }: { open: boolean }) {
  const transition = { duration: 0.35, ease: EASE };
  const line = 'absolute inset-x-0 top-1/2 -mt-px h-0.5 rounded-full bg-current';

  return (
    <span aria-hidden className="relative block h-6 w-6">
      <motion.span
        className={line}
        animate={{ y: open ? 0 : -7, rotate: open ? 45 : 0 }}
        transition={transition}
      />
      <motion.span
        className={line}
        animate={{ opacity: open ? 0 : 1, scaleX: open ? 0 : 1 }}
        transition={transition}
      />
      <motion.span
        className={line}
        animate={{ y: open ? 0 : 7, rotate: open ? -45 : 0 }}
        transition={transition}
      />
    </span>
  );
}

function MobileMenu({
  routes,
  openRoute,
  onToggle,
  activeSubRoute,
  onNavigate,
  onCategoryNavigate,
  onClose,
}: MobileMenuProps) {
  const isControlled = activeSubRoute !== undefined;

  return (
    <motion.ul
      variants={listVariants}
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
      className="absolute inset-x-0 top-full z-10 max-h-[calc(100vh-100%)] overflow-y-auto px-4 pt-2 pb-8 text-neutral-50 flex flex-col"
    >
      {routes.map((el) => {
        const hasSub = !!el.subRoutes?.length;
        const isOpen = openRoute === el.label;
        const panelId = `mobile-panel-${el.label.replace(/\s+/g, '-')}`;

        return (
          <motion.li
            key={el.label}
            variants={rowVariants}
            className="w-full border-b-[0.5px] border-b-accent-400"
          >
            <button
              type="button"
              aria-current={!hasSub && activeSubRoute === el.route ? 'page' : undefined}
              aria-expanded={hasSub ? isOpen : undefined}
              aria-controls={hasSub ? panelId : undefined}
              onClick={() => {
                if (hasSub) {
                  onToggle(el.label);
                } else onCategoryNavigate(el);
              }}
              className={classNames(
                'w-full cursor-pointer text-lg py-2 flex-between',
                !hasSub && activeSubRoute === el.route && 'underline underline-offset-4',
              )}
            >
              {el.label}
              {hasSub && (
                <motion.span
                  className="size-6 flex-center"
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                >
                  <Icon icon="ph:caret-down-bold" />
                </motion.span>
              )}
            </button>

            <AnimatePresence initial={false}>
              {isOpen && el.subRoutes && (
                <motion.div
                  key="panel"
                  id={panelId}
                  variants={panelVariants}
                  initial="closed"
                  animate="open"
                  exit="closed"
                  className="overflow-hidden"
                >
                  <div className="flex flex-col gap-3 pl-3 pb-4">
                    {groupSubRoutes(el.subRoutes).map(([group, items]) => (
                      <div key={group} className="flex flex-col">
                        {group && (
                          <motion.h4
                            variants={subItemVariants}
                            className="text-sm text-[#C5D9F8] mb-1"
                          >
                            {group}
                          </motion.h4>
                        )}
                        {items.map((link: SubRoute) => {
                          const isActive = isControlled && activeSubRoute === link.route;
                          const cls = classNames(
                            'block w-full py-2 text-left text-base text-neutral-50',
                            isActive && 'underline underline-offset-4',
                          );

                          return (
                            <motion.div key={link.route} variants={subItemVariants}>
                              {isControlled ? (
                                <button
                                  type="button"
                                  onClick={() => {
                                    onNavigate?.(link.route);
                                    onClose();
                                  }}
                                  className={classNames(cls, 'cursor-pointer')}
                                >
                                  {link.label}
                                </button>
                              ) : (
                                <Link to={link.route} onClick={onClose} className={cls}>
                                  {link.label}
                                </Link>
                              )}
                            </motion.div>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.li>
        );
      })}
    </motion.ul>
  );
}
