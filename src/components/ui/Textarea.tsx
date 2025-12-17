import * as React from "react";

function cn(...classes: Array<string | undefined | false>) {
  return classes.filter(Boolean).join(" ");
}

type Props = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  hint?: string;
  error?: string;
};

export const Textarea = React.forwardRef<HTMLTextAreaElement, Props>(
  ({ className, label, hint, error, id, ...props }, ref) => {
    const textareaId = id ?? React.useId();

    return (
      <div className="space-y-1.5">
        {label && (
          <label
            htmlFor={textareaId}
            className="text-sm font-medium text-gray-800"
          >
            {label}
          </label>
        )}

        <textarea
          ref={ref}
          id={textareaId}
          className={cn(
            "min-h-24 w-full rounded-xl border bg-white px-3 py-2 text-sm text-gray-900 shadow-sm",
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
Textarea.displayName = "Textarea";
