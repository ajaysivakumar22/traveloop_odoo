// src/pages/LoginPage.jsx
import AuthLayout from "../components/layout/AuthLayout.jsx";
import LoginForm from "../features/auth/LoginForm.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";

const LoginPage = () => {
  usePageTitle("Sign In");
  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to continue planning your adventures">
      <LoginForm />
    </AuthLayout>
  );
};

export default LoginPage;
