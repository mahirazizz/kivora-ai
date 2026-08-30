import type { TextareaHTMLAttributes } from "react";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

function Textarea({ label, error, className = "", ...props }: TextareaProps) {
  return (
    <label className="block w-full text-sm font-medium text-slate-700">
      {label && <span className="mb-2 block">{label}</span>}
      <textarea
        className={`w-full resize-none rounded-xl border bg-white px-3.5 py-2.5 text-slate-900 shadow-sm transition focus:border-indigo-400 focus:outline-none focus:ring-4 focus:ring-indigo-100 ${
          error ? "border-red-300 bg-red-50" : "border-slate-200"
        } ${className}`}
        {...props}
      />
      {error && (
        <span className="mt-2 block text-xs font-medium text-red-600">
          {error}
        </span>
      )}
    </label>
  );
}

export default Textarea;
