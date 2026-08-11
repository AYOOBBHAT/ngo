import Link from "next/link";
import { type ButtonHTMLAttributes, type ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "outline";
type Size = "md" | "lg" | "sm";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-white shadow-[var(--shadow-sm)] hover:bg-accent-hover hover:-translate-y-0.5",
  secondary:
    "bg-surface text-foreground border border-border-strong hover:bg-accent-soft/60 hover:-translate-y-0.5",
  ghost: "bg-transparent text-foreground hover:bg-black/[0.04]",
  outline:
    "bg-transparent text-accent border border-accent/25 hover:bg-accent-soft hover:border-accent/40",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-[0.9375rem]",
};

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
};

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps | "href"> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps & {
  href: string;
  onClick?: () => void;
};

export type ButtonProps = ButtonAsButton | ButtonAsLink;

function classesFor(variant: Variant, size: Size, className: string) {
  return [
    "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 ease-out",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
    "disabled:opacity-50 disabled:pointer-events-none disabled:translate-y-0",
    variants[variant],
    sizes[size],
    className,
  ].join(" ");
}

export function Button(props: ButtonProps) {
  if (typeof props.href === "string") {
    const {
      href,
      children,
      onClick,
      variant = "primary",
      size = "md",
      className = "",
    } = props;

    return (
      <Link
        href={href}
        className={classesFor(variant, size, className)}
        onClick={onClick}
      >
        {children}
      </Link>
    );
  }

  const {
    children,
    variant = "primary",
    size = "md",
    className = "",
    type = "button",
    ...rest
  } = props;

  return (
    <button
      className={classesFor(variant, size, className)}
      type={type}
      {...rest}
    >
      {children}
    </button>
  );
}
