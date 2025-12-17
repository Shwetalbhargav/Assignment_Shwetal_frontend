import { useSearchParams } from "react-router-dom";
import { PageHeader } from "@/components/common/PageHeader";
import { EmptyState } from "@/components/common/EmptyState";
import { ErrorState } from "@/components/common/ErrorState";
import { AuditLogList } from "../components/AuditLogList";
import { AuditLogSkeleton } from "../components/AuditLogSkeleton";
import { useAuditLogs } from "../hooks/useAuditLogs";

export default function AuditPage() {
  const [params] = useSearchParams();
  const taskId = params.get("taskId"); // optional: /audit?taskId=xyz

  const { data, isLoading, isError, error, refetch } = useAuditLogs({ taskId });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Audit Logs"
        subtitle={
          taskId
            ? `Showing audit logs for task: ${taskId}`
            : "A history of your recent task-related activity."
        }
      />

      {isLoading && <AuditLogSkeleton />}

      {isError && (
        <ErrorState
          title="Couldn’t load audit logs"
          message={(error as Error)?.message ?? "Something went wrong."}
          onRetry={() => refetch()}
        />
      )}

      {!isLoading && !isError && (data?.length ?? 0) === 0 && (
        <EmptyState
          title="No audit logs yet"
          message={taskId ? "No activity recorded for this task." : "Nothing recorded yet."}
        />
      )}

      {!isLoading && !isError && data && data.length > 0 && (
        <AuditLogList items={data} />
      )}
    </div>
  );
}
