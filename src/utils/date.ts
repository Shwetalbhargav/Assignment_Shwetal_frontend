/**
 * Safely parse ISO or Date-like input into a Date.
 */
export function toDate(input?: string | Date | null) {
  if (!input) return null;
  const d = input instanceof Date ? input : new Date(input);
  return Number.isNaN(d.getTime()) ? null : d;
}

/**
 * Check if a date is overdue (and not completed).
 */
export function isOverdue(
  dueDate?: string | Date | null,
  status?: string
): boolean {
  if (!dueDate) return false;
  if (status === "Completed") return false;

  const d = toDate(dueDate);
  if (!d) return false;

  return d.getTime() < Date.now();
}

/**
 * Human-friendly date label
 * today / tomorrow / yesterday / Jan 12, 2025
 */
export function formatDueDate(input?: string | Date | null) {
  const d = toDate(input);
  if (!d) return "—";

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const target = new Date(d);
  target.setHours(0, 0, 0, 0);

  const diffDays =
    (target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24);

  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Tomorrow";
  if (diffDays === -1) return "Yesterday";

  return d.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: today.getFullYear() !== d.getFullYear() ? "numeric" : undefined,
  });
}

/**
 * Sort helper (soonest first)
 */
export function sortByDueDateAsc<T extends { dueDate?: string }>(list: T[]) {
  return [...list].sort((a, b) => {
    const da = toDate(a.dueDate)?.getTime() ?? Infinity;
    const db = toDate(b.dueDate)?.getTime() ?? Infinity;
    return da - db;
  });
}
