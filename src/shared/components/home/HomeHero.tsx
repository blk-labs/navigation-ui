import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { GitHubIcon, ReactIcon, ViteIcon } from './HomeIcons';
import './home.css';

const phrases = ['Websites', 'Online stores', 'SaaS products', 'Mobile apps'] as const;

type Phase = 'hold' | 'erase' | 'type';

function AnimatedHeading() {
  const reduceMotion = useReducedMotion();
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [characterCount, setCharacterCount] = useState(phrases[0].length);
  const [phase, setPhase] = useState<Phase>('hold');
  const phrase = phrases[phraseIndex];

  useEffect(() => {
    if (reduceMotion) return;

    const delay = phase === 'hold' ? 1100 : phase === 'erase' ? 48 : 95;
    const timeout = window.setTimeout(() => {
      if (phase === 'hold') {
        setPhase('erase');
      } else if (phase === 'erase') {
        if (characterCount > 0) {
          setCharacterCount(characterCount - 1);
        } else {
          setPhraseIndex((index) => (index + 1) % phrases.length);
          setPhase('type');
        }
      } else if (characterCount < phrase.length) {
        setCharacterCount(characterCount + 1);
      } else {
        setPhase('hold');
      }
    }, delay);

    return () => {
      window.clearTimeout(timeout);
    };
  }, [characterCount, phase, phrase.length, reduceMotion]);

  return (
    <h1 className="w-full text-left text-[clamp(1.9rem,9.6vw,2.35rem)] font-semibold leading-[1.04] tracking-[-0.01em] text-[#3d4667] sm:text-center sm:text-[clamp(2.35rem,5.9vw,5.75rem)]">
      <span className="block">Navigation for</span>
      <span className="sr-only">websites, online stores, SaaS products, and mobile apps</span>
      <span className="block min-h-[1.04em]" aria-hidden="true">
        <AnimatePresence initial={false} mode="popLayout">
          {Array.from(phrase.slice(0, reduceMotion ? phrase.length : characterCount)).map(
            (character, index) => (
              <motion.span
                key={`${phraseIndex.toString()}-${index.toString()}`}
                initial={{ opacity: 0.35, color: '#8c94ba' }}
                animate={{ opacity: 1, color: '#3d4667' }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                className="inline-block whitespace-pre"
              >
                {character}
              </motion.span>
            ),
          )}
        </AnimatePresence>
        {!reduceMotion && <span className="home-caret" />}
      </span>
    </h1>
  );
}

export default function HomeHero() {
  return (
    <div className="mx-auto w-[calc(100%-40px)] max-w-[1200px] overflow-hidden border-x border-[#ded8f7] sm:w-full">
      <section className="home-hero-bg relative overflow-hidden">
        <div className="mx-auto flex min-h-[458px] max-w-[1198px] flex-col px-5 pb-[34px] pt-[40px] sm:min-h-[664px] sm:items-center sm:px-6 sm:pb-[67px] sm:pt-[68px]">
          <AnimatedHeading />

          <p className="mt-[39px] max-w-[570px] text-left text-base leading-[1.65] text-[#5e6e99] sm:mt-[42px] sm:text-center sm:text-[22px] sm:leading-[1.55]">
            Reusable navigation components for marketing sites, online stores, SaaS products and
            mobile apps.
          </p>

          <a
            href="https://github.com/blk-labs/navigation-ui"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-[47px] inline-flex h-[52px] w-full items-center justify-center gap-3 rounded-xl bg-[#836af0] px-5 text-sm font-medium text-white transition-colors hover:bg-[#7057dc] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5941d2] sm:mt-[43px] sm:w-auto sm:min-w-[188px]"
          >
            <GitHubIcon className="size-[15px]" />
            Browse on Github
          </a>

          <div className="mt-auto flex items-center justify-center gap-1.5 self-center pt-10 text-sm text-[#5e6e99] sm:text-base">
            <span className="mr-1 flex size-5 items-center justify-center rounded-full bg-white">
              <ReactIcon />
            </span>
            <span>Built for</span>
            <strong className="font-semibold text-[#3d4667]">React</strong>
            <span>with</span>
            <span className="mx-1 flex size-5 items-center justify-center rounded-full bg-white">
              <ViteIcon />
            </span>
            <strong className="font-semibold text-[#3d4667]">Vite</strong>
          </div>
        </div>
      </section>

      <section className="bg-[#937df2] pb-20 sm:pb-0" aria-label="Navigation component preview">
        <div className="mx-auto max-w-[1198px]">
          <img
            src="/images/homehero.svg"
            alt="BLK Labs dashboard sidebar navigation preview"
            width="1198"
            height="629"
            className="block w-[780px] max-w-none sm:w-full"
          />
        </div>
      </section>
    </div>
  );
}
