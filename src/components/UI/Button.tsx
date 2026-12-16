
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "secondary" | "ghost" | "outline" | "glass";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
};

const variantClasses: Record<NonNullable<ButtonProps["variant"]>, string> = {
  default:
    "bg-[linear-gradient(135deg,#5b5ce2_0%,#7c6cf4_52%,#8b5cf6_100%)] text-white shadow-soft hover:shadow-lg",

  secondary:
    "border border-border bg-secondary text-secondary-foreground hover:bg-muted",

  ghost:
    "bg-transparent text-foreground hover:bg-muted",

  outline:
    "border border-border bg-card text-card-foreground hover:bg-muted",

  glass:
    "glass border border-[var(--glass-border)] text-foreground hover:-translate-y-0.5 hover:shadow-lg",
};

const sizeClasses: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
};

export function Button({
  className,
  variant = "default",
  size = "md",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50",
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
