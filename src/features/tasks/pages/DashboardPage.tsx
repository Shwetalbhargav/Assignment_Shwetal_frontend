import { useMemo } from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { useTasks } from "../hooks/useTasks";
import { TaskList } from "../components/TaskList";
import { Badge } from "@/components/ui/Badge";

export default function DashboardPage() {
  const list = useTasks({ sortBy: "dueDate", sortOrder: "asc" });

  const stats = useMemo(() => {
    const tasks = list.data ?? [];
    const byStatus = tasks.reduce<Record<string, number>>((acc, t) => {
      acc[t.status] = (acc[t.status] ?? 0) + 1;
      return acc;
    }, {});
    return { total: tasks.length, byStatus };
  }, [list.data]);

  return (
    <div className="mx-auto w-full max-w-5xl space-y-5 p-4 md:p-6">
      <PageHeader
        title="Dashboard"
        subtitle="Quick overview of work across statuses."
      />

      <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
        <div className="rounded-2xl border bg-white p-4 shadow-sm">
          <div className="text-sm text-slate-600">Total Tasks</div>
          <div className="mt-1 text-2xl font-semibold">{stats.total}</div>
        </div>

        {Object.entries(stats.byStatus).slice(0, 3).map(([status, count]) => (
          <div key={status} className="rounded-2xl border bg-white p-4 shadow-sm">
            <div className="text-sm text-slate-600">Status</div>
            <div className="mt-1 flex items-center gap-2">
              <Badge>{status}</Badge>
              <span className="text-2xl font-semibold">{count}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border bg-white p-4 shadow-sm">
        <h2 className="mb-3 text-base font-semibold">Upcoming Tasks</h2>
        <TaskList
          tasks={list.data}
          isLoading={list.isLoading}
          isError={list.isError}
          errorMessage={(list.error as any)?.message}
          onRetry={() => list.refetch()}
        />
      </div>
    </div>
  );
}
