import { AuthLayout } from "../components/auth/AuthLayout";
import { RegisterForm } from "../components/auth/RegisterForm";
import { ROUTES } from "../routes/routes";

export const RegisterPage = () => {
  return (
    <AuthLayout
      title="Crea tu cuenta en Urban Nest"
      subtitle={
        <>
          ¿Ya tienes una cuenta?{" "}
          <a
            className="font-medium text-primary hover:text-primary/90"
            href={ROUTES.AUTH.LOGIN}
          >
            Inicia sesión
          </a>
          .
        </>
      }
    >
      <RegisterForm />
    </AuthLayout>
  );
};
