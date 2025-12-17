import { Badge } from "@/components/ui/Badge";
import type { AuditLog } from "@/api/audit.api";

function fmtDateTime(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(d);
}

function prettyAction(action: string) {
  // Keep it simple + readable; backend can send enums like STATUS_CHANGED, TASK_ASSIGNED, etc.
  return action
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/(^\w|\s\w)/g, (m) => m.toUpperCase());
}

function badgeVariant(action: string) {
  const a = action.toUpperCase();
  if (a.includes("STATUS")) return "default";
  if (a.includes("ASSIGN")) return "success";
  if (a.includes("PRIORITY")) return "warning";
  if (a.includes("DELETE")) return "destructive";
  return "secondary";
}

export function AuditLogList({
  items,
}: {
  items: AuditLog[];
}) {
  return (
    <div className="space-y-3">
      {items.map((log) => (
        <div
          key={log.id}
          className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-sm font-semibold text-slate-900">
                {prettyAction(log.action)}
              </div>

              <div className="mt-1 text-sm text-slate-600">
                <span className="font-medium">Actor:</span> {log.actorId}
                <span className="mx-2 text-slate-300">•</span>
                <span className="font-medium">Task:</span> {log.taskId}
              </div>

              {log.meta && (
                <div className="mt-2 rounded-xl bg-slate-50 p-3 text-xs text-slate-700">
                  <pre className="whitespace-pre-wrap break-words">
                    {JSON.stringify(log.meta, null, 2)}
                  </pre>
                </div>
              )}
            </div>

            <Badge variant={badgeVariant(log.action)}>{fmtDateTime(log.createdAt)}</Badge>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            <Badge variant="outline">#{log.id.slice(0, 8)}</Badge>
            <Badge variant="outline">{log.action}</Badge>
          </div>
        </div>
      ))}
    </div>
  );
}
