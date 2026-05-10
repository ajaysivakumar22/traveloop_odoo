// src/features/auth/RegisterForm.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { User, Mail, Lock, ArrowRight } from "lucide-react";
import Input from "../../components/ui/Input.jsx";
import Button from "../../components/ui/Button.jsx";
import { useAuth } from "./useAuth.js";
import { ROUTES } from "../../router/routes.js";

const RegisterForm = () => {
  const { handleRegister, loading } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim() || form.name.trim().length < 2) e.name = "Name must be at least 2 characters";
    if (!form.email) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Invalid email";
    if (!form.password || form.password.length < 8) e.password = "Password must be at least 8 characters";
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    await handleRegister(form);
  };

  const onChange = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
      <Input
        label="Full Name"
        placeholder="Alex Traveler"
        value={form.name}
        onChange={onChange("name")}
        error={errors.name}
        required
        autoComplete="name"
      />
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
        placeholder="Min. 8 characters"
        value={form.password}
        onChange={onChange("password")}
        error={errors.password}
        required
        autoComplete="new-password"
        helperText="At least 8 characters"
      />

      <Button
        type="submit"
        loading={loading}
        size="lg"
        className="w-full mt-1"
        iconRight={ArrowRight}
      >
        Create account
      </Button>

      <p className="text-center text-sm text-surface-500">
        Already have an account?{" "}
        <Link to={ROUTES.LOGIN} className="text-brand-400 hover:text-brand-300 font-medium">
          Sign in
        </Link>
      </p>
    </form>
  );
};

export default RegisterForm;
