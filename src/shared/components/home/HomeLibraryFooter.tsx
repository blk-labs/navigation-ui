import { GitHubIcon } from './HomeIcons';
import logo from './logo.svg';

export default function HomeLibraryFooter() {
  return (
    <footer className="bg-[#f6f2fd] px-5 pb-5" aria-labelledby="library-footer-title">
      <div className="mx-auto flex min-h-[800px] w-full max-w-[1400px] flex-col items-center rounded-[20px] bg-[#5f42e0] px-6 pt-20 text-white sm:min-h-[972px] sm:pt-[121px]">
        <img src={logo} alt="" className="size-16 rounded-full sm:size-[88px]" />

        <h2
          id="library-footer-title"
          className="mt-10 text-center text-[40px] font-semibold leading-[1.1] sm:mt-[57px] sm:text-[60px]"
        >
          Get the library
        </h2>
        <p className="mt-[9px] max-w-[680px] text-center text-base leading-7 text-[#f1efff] sm:text-[18px] sm:tracking-[0.015em]">
          Every component, variant and state, free to use in your own projects.
        </p>

        <a
          href="https://github.com/blk-labs/navigation-ui"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-12 flex min-h-[265px] w-full max-w-[856px] flex-col rounded-[24px] bg-[#6d53e6] px-7 pb-10 pt-12 text-white transition-colors hover:bg-[#765ceb] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:mt-[55px] sm:px-[55px] sm:pb-[50px] sm:pt-[63px]"
        >
          <GitHubIcon className="size-[42px]" />
          <span className="mt-10 text-[24px] font-semibold leading-[30px] sm:-ml-[7px] sm:mt-[46px] sm:tracking-[-0.02em]">
            View on GitHub
          </span>
          <span className="mt-2 text-base leading-6 text-[#f1efff] sm:-ml-[7px]">
            Source codes built for React with Vite
          </span>
        </a>

        <p className="mt-[56px] text-center text-base leading-6 text-[#f1efff]">
          © BLK Labs. All Rights Reserved
        </p>
      </div>
    </footer>
  );
}
