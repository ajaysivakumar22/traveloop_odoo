// src/features/auth/LoginForm.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Lock, ArrowRight } from "lucide-react";
import Input from "../../components/ui/Input.jsx";
import Button from "../../components/ui/Button.jsx";
import { useAuth } from "./useAuth.js";
import { ROUTES } from "../../router/routes.js";

const LoginForm = () => {
  const { handleLogin, loading } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.email) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Invalid email";
    if (!form.password) e.password = "Password is required";
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    await handleLogin(form);
  };

  const onChange = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
      <Input
        label="Email"
        type="email"
        placeholder="you@example.com"
        value={form.email}
        onChange={onChange("email")}
        error={errors.email}
        required
        autoComplete="email"
      />
      <Input
        label="Password"
        type="password"
        placeholder="••••••••"
        value={form.password}
        onChange={onChange("password")}
        error={errors.password}
        required
        autoComplete="current-password"
      />

      <Button
        type="submit"
        loading={loading}
        size="lg"
        className="w-full mt-1"
        iconRight={ArrowRight}
      >
        Sign in
      </Button>

      <p className="text-center text-sm text-surface-500">
        Don&apos;t have an account?{" "}
        <Link to={ROUTES.REGISTER} className="text-brand-400 hover:text-brand-300 font-medium">
          Create one free
        </Link>
      </p>

      {/* Demo hint */}
      <div className="rounded-lg border border-surface-700 bg-surface-800/50 p-3 text-xs text-surface-400 space-y-0.5">
        <p className="font-medium text-surface-300">Demo account</p>
        <p>Email: <span className="text-surface-200">demo@traveloop.app</span></p>
        <p>Password: <span className="text-surface-200">password123</span></p>
      </div>
    </form>
  );
};

export default LoginForm;
