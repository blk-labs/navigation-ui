import { useEffect, useRef, useState } from 'react';
import type { BaseProps } from '.';
import MobileNavIcon from './MobileNavIcon';
import { motion, AnimatePresence } from 'motion/react';
import { ICON } from '@/shared/utils/icon';

const springBody = { type: 'spring', stiffness: 450, damping: 40, mass: 0.9 } as const;

const springWiggle = { type: 'spring', stiffness: 520, damping: 13, mass: 0.8 } as const;

const springIcon = { type: 'spring', stiffness: 200, damping: 20, mass: 1.1 } as const;
const springLabelClose = { type: 'spring', stiffness: 170, damping: 19, mass: 1.1 } as const;
const springLabelOpen = { type: 'spring', stiffness: 360, damping: 26, mass: 0.8 } as const;
const springRotate = { type: 'spring', stiffness: 200, damping: 18, mass: 1 } as const;

const LABEL_OPEN_DELAY = 650;
const LABEL_CLOSE_DURATION = 600;
const ICON_CLOSE_DURATION = 750;

const ITEM_STEP = 56;

export default function AnimatedNav({
  activeRoute,
  onNavigate,
  routes,
  maxVisibleRoutes,
}: BaseProps) {
  const max = Math.max(1, maxVisibleRoutes ?? 5);
  const visible = routes.slice(0, max);
  const overflow = routes.slice(max);
  const hasOverflow = overflow.length > 0;
  const overflowActive = overflow.some((r) => r.route === activeRoute);

  const [moreOpen, setMoreOpen] = useState(false);
  const [iconsShown, setIconsShown] = useState(false);
  const [labelsShown, setLabelsShown] = useState(false);
  const [xRotated, setXRotated] = useState(false);

  const timers = useRef<number[]>([]);
  const clearTimers = () => {
    timers.current.forEach((t) => {
      window.clearTimeout(t);
    });
    timers.current = [];
  };
  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };
  useEffect(() => clearTimers, []);

  const openMenu = () => {
    clearTimers();
    setMoreOpen(true);
    setXRotated(true);
    setIconsShown(true);
    later(() => {
      setLabelsShown(true);
    }, LABEL_OPEN_DELAY);
  };

  const closeMenu = () => {
    clearTimers();
    setMoreOpen(false);
    setLabelsShown(false);
    later(() => {
      setIconsShown(false);
    }, LABEL_CLOSE_DURATION);
    later(() => {
      setXRotated(false);
    }, LABEL_CLOSE_DURATION + ICON_CLOSE_DURATION);
  };

  return (
    <nav className="w-full relative mt-auto flex items-center justify-between gap-2 p-2 rounded-3xl bg-accent-600">
      {visible.map((r) => {
        const active = r.route === activeRoute;
        return (
          <motion.button
            key={r.route}
            layout
            transition={springBody}
            whileTap={{ scale: 0.94 }}
            type="button"
            aria-current={active ? 'page' : undefined}
            onClick={() => {
              onNavigate(r.route);
              closeMenu();
            }}
            style={{ borderRadius: 16 }}
            className={`relative flex-center cursor-pointer text-xs gap-1 h-12 border-none ${
              active ? 'w-[35%] px-3 text-neutral-50' : 'size-12 text-accent-300'
            }`}
          >
            <AnimatePresence initial={false}>
              {active && (
                <motion.span
                  key="pill"
                  initial={{ scaleX: 0.7, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.12 } }}
                  transition={{ scaleX: springWiggle, opacity: { duration: 0.1 } }}
                  style={{ borderRadius: 16, originX: 0.5 }}
                  className="absolute inset-0 bg-accent-500"
                />
              )}
            </AnimatePresence>

            <motion.span
              layout="position"
              transition={springBody}
              className="relative z-10 flex-center"
            >
              <MobileNavIcon icon={active ? (r.activeIcon ?? r.icon) : r.icon} />
            </motion.span>

            <AnimatePresence initial={false} mode="popLayout">
              {active && (
                <motion.span
                  key="label"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -6 }}
                  transition={{ ...springBody, opacity: { duration: 0.15 } }}
                  className="relative z-10 max-w-[80%] truncate"
                >
                  {r.label}
                </motion.span>
              )}
            </AnimatePresence>
            {r.badge !== undefined ? (
              <span className="absolute right-2 top-1.5 z-20 grid size-3.5 place-items-center rounded-full bg-[#ef4444] text-[8px] font-semibold leading-none text-white">
                {r.badge}
              </span>
            ) : null}
          </motion.button>
        );
      })}

      {hasOverflow && (
        <div className="absolute right-0 bottom-full mb-8 flex flex-col items-end gap-2">
          <AnimatePresence>
            {iconsShown &&
              overflow.map((r, i) => {
                const active = r.route === activeRoute;
                const fromToggle = overflow.length - 1 - i; // 0 = nearest the toggle
                // Every icon starts (and returns to) the toggle's position, so they all
                // travel straight up/down together, each covering its own distance.
                const offset = (fromToggle + 1) * ITEM_STEP;
                return (
                  <motion.div
                    key={r.route}
                    // Stage 1: straight vertical spring, no stagger, no scale
                    initial={{ opacity: 0, y: offset }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      transition: { y: springIcon, opacity: { duration: 0.2 } },
                    }}
                    // Last stage of closing: the same straight spring back down
                    exit={{
                      opacity: 0,
                      y: offset,
                      transition: { y: springIcon, opacity: { duration: 0.3, delay: 0.2 } },
                    }}
                  >
                    <motion.button
                      type="button"
                      onClick={() => {
                        onNavigate(r.route);
                        closeMenu();
                      }}
                      // Collapsed icons sit 8px inset (centered over the toggle); flush right when expanded
                      animate={{ marginRight: labelsShown ? 0 : 8 }}
                      transition={labelsShown ? springLabelOpen : springLabelClose}
                      className={`flex items-center h-12 rounded-full bg-accent-600 text-gray-50 cursor-pointer text-xs ${
                        active ? 'font-medium' : ''
                      }`}
                    >
                      {/* Stage 2: all labels spring open together (no stagger), faster than they close */}
                      <motion.span
                        initial={false}
                        animate={{
                          width: labelsShown ? 'auto' : 0,
                          opacity: labelsShown ? 1 : 0,
                        }}
                        transition={{
                          width: labelsShown ? springLabelOpen : springLabelClose,
                          opacity: { duration: labelsShown ? 0.15 : 0.25 },
                        }}
                        className="overflow-hidden"
                      >
                        <span className="block pl-4 whitespace-nowrap">{r.label}</span>
                      </motion.span>

                      <span className="size-12 flex-center shrink-0">
                        <MobileNavIcon icon={active ? (r.activeIcon ?? r.icon) : r.icon} />
                      </span>
                    </motion.button>
                  </motion.div>
                );
              })}
          </AnimatePresence>

          <button
            type="button"
            aria-label={moreOpen ? 'Close menu' : 'More navigation'}
            aria-expanded={moreOpen}
            onClick={() => {
              if (moreOpen) closeMenu();
              else openMenu();
            }}
            className={`relative z-10 flex-center size-16 rounded-full bg-accent-600 text-gray-50 cursor-pointer ${
              overflowActive && !moreOpen && !xRotated ? 'ring-2 ring-accent-200' : ''
            }`}
          >
            <motion.span
              animate={{ rotate: xRotated ? 45 : 0 }}
              transition={springRotate}
              className="flex-center"
            >
              <MobileNavIcon icon={ICON.PLUS} size={30} />
            </motion.span>
          </button>
        </div>
      )}
    </nav>
  );
}
