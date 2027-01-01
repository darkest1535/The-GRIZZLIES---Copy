import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import type { Size } from "@/types";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "inverse";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: Size;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[#F2F1ED] text-[#050505] border border-[#F2F1ED] hover:bg-transparent hover:text-[#F2F1ED]",
  secondary:
    "bg-transparent text-[#F2F1ED] border border-[#F2F1ED]/30 hover:border-[#F2F1ED] hover:bg-[#F2F1ED] hover:text-[#050505]",
  inverse:
    "bg-[#050505] text-[#F2F1ED] border border-[#050505] hover:bg-transparent hover:text-[#050505]",
  ghost:
    "bg-transparent text-[#F2F1ED] border border-transparent hover:border-[#F2F1ED]/30",
};

const sizeClasses: Record<Size, string> = {
  sm: "h-9 px-4 text-[11px]",
  md: "h-11 px-6 text-[11px]",
  lg: "h-13 px-8 text-xs",
};

export function Button({
  variant = "primary",
  size = "md",
  type = "button",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-none font-mono uppercase tracking-[0.18em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F2F1ED] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] disabled:pointer-events-none disabled:opacity-40 cursor-pointer",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    />
  );
}
