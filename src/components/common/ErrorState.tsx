import { Button } from "@/components/ui/Button";

type Props = {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function ErrorState({
  title = "Something went wrong",
  description = "Please try again. If the problem persists, contact support.",
  actionLabel = "Retry",
  onAction,
}: Props) {
  return (
    <div className="grid place-items-center rounded-2xl border bg-white p-10 text-center">
      <div className="max-w-md">
        <div className="mx-auto mb-4 h-12 w-12 rounded-2xl bg-red-50 border border-red-100" />
        <h3 className="text-base font-semibold text-gray-900">{title}</h3>
        <p className="mt-1 text-sm text-gray-600">{description}</p>

        {onAction && (
          <div className="mt-5">
            <Button onClick={onAction} variant="primary">
              {actionLabel}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
