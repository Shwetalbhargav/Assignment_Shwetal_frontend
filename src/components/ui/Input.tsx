import * as React from "react";

function cn(...classes: Array<string | undefined | false>) {
  return classes.filter(Boolean).join(" ");
}

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  hint?: string;
  error?: string;
};

export const Input = React.forwardRef<HTMLInputElement, Props>(
  ({ className, label, hint, error, id, ...props }, ref) => {
    const inputId = id ?? React.useId();

    return (
      <div className="space-y-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-gray-800"
          >
            {label}
          </label>
        )}

        <input
          ref={ref}
          id={inputId}
          className={cn(
            "h-10 w-full rounded-xl border bg-white px-3 text-sm text-gray-900 shadow-sm",
            "transition-all duration-200 placeholder:text-gray-400",
            "focus:outline-none focus:ring-2 focus:ring-gray-300 focus:border-gray-300",
            error ? "border-red-300 focus:ring-red-200" : "border-gray-200",
            className
          )}
          {...props}
        />

        {error ? (
          <p className="text-xs text-red-600">{error}</p>
        ) : hint ? (
          <p className="text-xs text-gray-500">{hint}</p>
        ) : null}
      </div>
    );
  }
);
Input.displayName = "Input";
