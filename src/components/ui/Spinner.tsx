import * as React from "react";

function cn(...classes: Array<string | undefined | false>) {
  return classes.filter(Boolean).join(" ");
}

type Props = React.HTMLAttributes<HTMLDivElement> & {
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: "h-4 w-4 border-2",
  md: "h-5 w-5 border-2",
  lg: "h-6 w-6 border-[3px]",
};

export function Spinner({ size = "md", className, ...props }: Props) {
  return (
    <div
      className={cn(
        "inline-block animate-spin rounded-full border-gray-300 border-t-gray-900",
        sizes[size],
        className
      )}
      {...props}
      aria-label="Loading"
    />
  );
}
