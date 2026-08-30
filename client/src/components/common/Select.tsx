import type { SelectHTMLAttributes } from "react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
}

function Select({
  label,
  error,
  className = "",
  children,
  ...props
}: SelectProps) {
  return (
    <label className="block w-full text-sm font-medium text-slate-700">
      {label && <span className="mb-2 block">{label}</span>}
      <select
        className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-slate-900 shadow-sm transition focus:border-indigo-400 focus:outline-none focus:ring-4 focus:ring-indigo-100 ${
          error ? "border-red-300 bg-red-50" : "border-slate-200"
        } ${className}`}
        {...props}
      >
        {children}
      </select>
      {error && (
        <span className="mt-2 block text-xs font-medium text-red-600">
          {error}
        </span>
      )}
    </label>
  );
}

export default Select;
