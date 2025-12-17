import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { registerSchema, type RegisterValues } from "../schemas/auth.schemas";
import { useRegister } from "../hooks/useRegister";
import { Button, Input } from "@/components/ui";

export function RegisterForm({
  onSuccess,
}: {
  onSuccess?: () => void;
}) {
  const registerMut = useRegister();

  const form = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", mobileNumber: "", password: "" },
  });

  const submit = form.handleSubmit(async (values) => {
    const payload = {
      ...values,
      mobileNumber: values.mobileNumber?.trim() ? values.mobileNumber.trim() : undefined,
    };
    await registerMut.mutateAsync(payload);
    onSuccess?.();
  });

  return (
    <motion.form
      onSubmit={submit}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full space-y-4"
    >
      <div className="space-y-2">
        <label className="text-sm font-medium">Name</label>
        <Input placeholder="Your name" autoComplete="name" {...form.register("name")} />
        {form.formState.errors.name && (
          <p className="text-sm text-red-600">{form.formState.errors.name.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Email</label>
        <Input
          placeholder="you@example.com"
          autoComplete="email"
          {...form.register("email")}
        />
        {form.formState.errors.email && (
          <p className="text-sm text-red-600">{form.formState.errors.email.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Mobile (optional)</label>
        <Input placeholder="9876543210" autoComplete="tel" {...form.register("mobileNumber")} />
        {form.formState.errors.mobileNumber && (
          <p className="text-sm text-red-600">{form.formState.errors.mobileNumber.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Password</label>
        <Input
          type="password"
          placeholder="••••••••"
          autoComplete="new-password"
          {...form.register("password")}
        />
        {form.formState.errors.password && (
          <p className="text-sm text-red-600">{form.formState.errors.password.message}</p>
        )}
      </div>

      {registerMut.isError && (
        <p className="text-sm text-red-600">
          Registration failed. Try a different email.
        </p>
      )}

      <Button type="submit" className="w-full" disabled={registerMut.isPending}>
        {registerMut.isPending ? "Creating account..." : "Create account"}
      </Button>
    </motion.form>
  );
}
