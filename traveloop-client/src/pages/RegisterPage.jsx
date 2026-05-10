// src/pages/RegisterPage.jsx
import AuthLayout from "../components/layout/AuthLayout.jsx";
import RegisterForm from "../features/auth/RegisterForm.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";

const RegisterPage = () => {
  usePageTitle("Create Account");
  return (
    <AuthLayout title="Start your journey" subtitle="Create a free account and start planning today">
      <RegisterForm />
    </AuthLayout>
  );
};

export default RegisterPage;
