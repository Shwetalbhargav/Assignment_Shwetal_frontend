import * as React from "react";

function cn(...classes: Array<string | undefined | false>) {
  return classes.filter(Boolean).join(" ");
}

type Option = { label: string; value: string; disabled?: boolean };

type Props = React.SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string;
  hint?: string;
  error?: string;
  options: Option[];
};

export const Select = React.forwardRef<HTMLSelectElement, Props>(
  ({ className, label, hint, error, id, options, ...props }, ref) => {
    const selectId = id ?? React.useId();

    return (
      <div className="space-y-1.5">
        {label && (
          <label
            htmlFor={selectId}
            className="text-sm font-medium text-gray-800"
          >
            {label}
          </label>
        )}

        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            className={cn(
              "h-10 w-full appearance-none rounded-xl border bg-white pl-3 pr-9 text-sm text-gray-900 shadow-sm",
              "transition-all duration-200",
              "focus:outline-none focus:ring-2 focus:ring-gray-300 focus:border-gray-300",
              error ? "border-red-300 focus:ring-red-200" : "border-gray-200",
              className
            )}
            {...props}
          >
            {options.map((o) => (
              <option key={o.value} value={o.value} disabled={o.disabled}>
                {o.label}
              </option>
            ))}
          </select>

          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
            ▼
          </span>
        </div>

        {error ? (
          <p className="text-xs text-red-600">{error}</p>
        ) : hint ? (
          <p className="text-xs text-gray-500">{hint}</p>
        ) : null}
      </div>
    );
  }
);
Select.displayName = "Select";
