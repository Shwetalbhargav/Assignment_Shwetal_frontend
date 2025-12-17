
import { createBrowserRouter, Navigate, Outlet } from "react-router-dom";
import { AppLayout } from "@/app/layout/AppLayout";
import { ProtectedRoute } from "@/app/layout/ProtectedRoute";

import { LoginPage } from "@/features/auth/pages/LoginPage";
import { RegisterPage } from "@/features/auth/pages/RegisterPage";

function DashboardPage() {
  return <div className="rounded-2xl border bg-white p-4">Dashboard (placeholder)</div>;
}

function TasksPage() {
  return <div className="rounded-2xl border bg-white p-4">Tasks (placeholder)</div>;
}

function NotFoundPage() {
  return (
    <div className="min-h-screen grid place-items-center p-6">
      <div className="text-center">
        <div className="text-2xl font-semibold">404</div>
        <div className="mt-1 text-slate-600">Page not found</div>
      </div>
    </div>
  );
}

function AppShell() {
  return (
    <ProtectedRoute>
      <AppLayout>
        <Outlet />
      </AppLayout>
    </ProtectedRoute>
  );
}

export const router = createBrowserRouter([
  { path: "/", element: <Navigate to="/app" replace /> },

  { path: "/login", element: <LoginPage /> },
  { path: "/register", element: <RegisterPage /> },

  {
    path: "/app",
    element: <AppShell />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: "tasks", element: <TasksPage /> },
    ],
  },

  { path: "*", element: <NotFoundPage /> },
]);
