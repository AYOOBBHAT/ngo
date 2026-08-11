import Link from "next/link";
import { org } from "@/content/site";

type LogoProps = {
  className?: string;
  showWordmark?: boolean;
  compact?: boolean;
};

export function Logo({
  className = "",
  showWordmark = true,
  compact = false,
}: LogoProps) {
  return (
    <Link
      href="/#home"
      className={`group inline-flex items-center gap-3 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${className}`}
      aria-label={`${org.name} home`}
    >
      <span
        className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-white shadow-[var(--shadow-sm)] transition-transform duration-300 group-hover:scale-[1.03]"
        aria-hidden
      >
        <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none">
          <path
            d="M16 7c0 4.5-3.2 7.2-6.8 8.4C12.8 16.6 16 19.3 16 23.8c0-4.5 3.2-7.2 6.8-8.4C19.2 14.2 16 11.5 16 7Z"
            fill="currentColor"
            opacity="0.95"
          />
          <circle cx="16" cy="16" r="10.5" stroke="currentColor" strokeOpacity="0.35" />
        </svg>
      </span>
      {showWordmark ? (
        <span
          className={`font-medium tracking-tight text-foreground ${
            compact
              ? "max-w-[11rem] truncate text-sm sm:max-w-none"
              : "text-sm leading-snug sm:text-[0.9375rem]"
          }`}
        >
          <span className="block sm:hidden">Syeda Memorial</span>
          <span className="hidden sm:block">
            Syeda Memorial Charitable
            <span className="block text-muted text-[0.8em] font-normal">
              Health Foundation
            </span>
          </span>
        </span>
      ) : null}
    </Link>
  );
}
