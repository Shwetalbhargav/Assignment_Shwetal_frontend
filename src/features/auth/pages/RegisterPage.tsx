import { Link, useNavigate } from "react-router-dom";
import { RegisterForm } from "../components/RegisterForm";

export function RegisterPage() {
  const nav = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-linear-to-b from-white to-slate-50">
      <div className="w-full max-w-md rounded-2xl border bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold">Create your account</h1>
        <p className="mt-1 text-sm text-slate-600">One minute and you’re in.</p>

        <div className="mt-6">
          <RegisterForm onSuccess={() => nav("/")} />
        </div>

        <p className="mt-6 text-sm text-slate-600">
          Already have an account?{" "}
          <Link className="font-medium text-slate-900 underline underline-offset-4" to="/login">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
