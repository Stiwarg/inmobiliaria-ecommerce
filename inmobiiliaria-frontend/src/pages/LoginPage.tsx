import { AuthLayout } from "../components/auth/AuthLayout";
import { LoginForm } from "../components/auth/LoginForm";
import { ROUTES } from "../routes/routes";

export const LoginPage = () => {
  return (
    <AuthLayout
      title="Bienvenido a Urban Nest"
      subtitle={
        <>
          Inicia sesión o{" "}
          <a
            href={ROUTES.AUTH.REGISTER}
            className="font-medium text-primary hover:text-primary/90"
          >
            créate una cuenta
          </a>{" "}
          para empezar.
        </>
      }
    >
      <LoginForm />
    </AuthLayout>
  );
};
