interface IconProps {
  className?: string;
}

export function GitHubIcon({ className = 'size-6' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.726-4.043-1.416-4.043-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.605-2.665-.304-5.466-1.333-5.466-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.536-1.524.117-3.176 0 0 1.008-.323 3.301 1.23a11.52 11.52 0 0 1 3.003-.404c1.02.005 2.047.138 3.006.404 2.291-1.553 3.297-1.23 3.297-1.23.655 1.653.243 2.874.12 3.176.77.84 1.235 1.91 1.235 3.221 0 4.61-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222 0 1.606-.014 2.898-.014 3.293 0 .322.216.694.825.576C20.565 22.092 24 17.595 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

export function FigmaIcon({ className = 'size-6' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      aria-hidden="true"
    >
      <rect x="5.5" y="1.5" width="6.5" height="7" rx="3.25" />
      <rect x="12" y="1.5" width="6.5" height="7" rx="3.25" />
      <rect x="5.5" y="8.5" width="6.5" height="7" rx="3.25" />
      <circle cx="15.25" cy="12" r="3.25" />
      <rect x="5.5" y="15.5" width="6.5" height="7" rx="3.25" />
    </svg>
  );
}

export function ReactIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-[18px]"
      fill="none"
      stroke="#61dafb"
      strokeWidth="1.2"
      aria-hidden="true"
    >
      <ellipse cx="12" cy="12" rx="9.5" ry="3.7" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.7" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.7" transform="rotate(120 12 12)" />
      <circle cx="12" cy="12" r="1.8" fill="#61dafb" stroke="none" />
    </svg>
  );
}

export function ViteIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-[18px]" aria-hidden="true">
      <path
        d="M2 4.4 11.2 21c.35.65 1.27.65 1.62 0L22 4.4c.4-.72-.21-1.57-1.02-1.42L12 4.55 3.02 2.98C2.21 2.83 1.6 3.68 2 4.4Z"
        fill="#836af0"
      />
      <path d="m13.3 2.2-6.2 10.6h4.2l-.8 8.8 7-12h-4.3l2.2-7.4Z" fill="#ffcf57" />
    </svg>
  );
}
