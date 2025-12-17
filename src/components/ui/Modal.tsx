import * as React from "react";

function cn(...classes: Array<string | undefined | false>) {
  return classes.filter(Boolean).join(" ");
}

type Props = {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
};

export function Modal({ open, onClose, title, children, footer, className }: Props) {
  React.useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-[2px] animate-[fadeIn_160ms_ease-out]"
        onClick={onClose}
      />
      <div className="absolute inset-0 grid place-items-center p-4">
        <div
          role="dialog"
          aria-modal="true"
          className={cn(
            "w-full max-w-lg rounded-2xl border bg-white shadow-xl",
            "animate-[popIn_180ms_ease-out]",
            className
          )}
          onClick={(e) => e.stopPropagation()}
        >
          {(title || footer) && (
            <div className="border-b px-5 py-4">
              {title && <h2 className="text-base font-semibold text-gray-900">{title}</h2>}
            </div>
          )}

          <div className="px-5 py-4">{children}</div>

          {footer && <div className="border-t px-5 py-4">{footer}</div>}
        </div>
      </div>

      {/* keyframes */}
      <style>
        {`
          @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
          @keyframes popIn {
            from { opacity: 0; transform: translateY(6px) scale(0.98) }
            to { opacity: 1; transform: translateY(0) scale(1) }
          }
        `}
      </style>
    </div>
  );
}
