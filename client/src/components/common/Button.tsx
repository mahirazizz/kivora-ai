import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  loading?: boolean;
  icon?: ReactNode;
}

function Button({
  children,
  className = "",
  variant = "primary",
  loading = false,
  disabled,
  icon,
  ...props
}: ButtonProps) {
  const variants: Record<string, string> = {
    primary:
      "bg-indigo-600 text-white hover:bg-indigo-500 focus-visible:ring-indigo-500",
    secondary:
      "bg-slate-900 text-white hover:bg-slate-800 focus-visible:ring-slate-500",
    ghost:
      "bg-white text-slate-700 hover:bg-slate-100 focus-visible:ring-slate-300",
    danger:
      "bg-red-50 text-red-700 hover:bg-red-100 focus-visible:ring-red-200",
  };

  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <span
          className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
          aria-label="Loading"
        />
      ) : icon ? (
        <span>{icon}</span>
      ) : null}
      {children}
    </button>
  );
}

export default Button;
