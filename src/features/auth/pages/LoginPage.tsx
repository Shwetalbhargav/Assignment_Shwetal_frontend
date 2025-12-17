import { Link, useLocation, useNavigate } from "react-router-dom";
import { LoginForm } from "../components/LoginForm";

export function LoginPage() {
  const nav = useNavigate();
  const location = useLocation();

  const from = (location.state as any)?.from ?? "/app";

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-linear-to-b from-white to-slate-50">
      <div className="w-full max-w-md rounded-2xl border bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold">Welcome back</h1>
        <p className="mt-1 text-sm text-slate-600">Sign in to manage your tasks.</p>

        <div className="mt-6">
          <LoginForm onSuccess={() => nav(from, { replace: true })} />
        </div>

        <p className="mt-6 text-sm text-slate-600">
          New here?{" "}
          <Link className="font-medium text-slate-900 underline underline-offset-4" to="/register">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
