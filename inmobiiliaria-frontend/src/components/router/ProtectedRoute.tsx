import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { ROUTES } from "../../routes/routes";

interface IProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: string[];
}
/**
 * Componente de ruta protegida que verifica la autenticación y autorización del usuario
 * @param props { IProtectedRouteProps } Props del componente
 * @returns { React.FC } Componente de ruta protegida
 */
export const ProtectedRoute: React.FC<IProtectedRouteProps> = ({
  children,
  requiredRole,
}) => {
  const { user, token, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!token || !user) {
    return (
      <Navigate to={ROUTES.AUTH.LOGIN} state={{ from: location }} replace />
    );
  }

  if (requiredRole && !requiredRole.includes(user.business_role?.name || "")) {
    return <Navigate to={ROUTES.ERROR.UNAUTHROIZED} replace />;
  }

  return <>{children}</>;
};
