import { Routes, Route, Navigate } from "react-router-dom";
import { ROUTES } from "./routes";
import { MainPrimary } from "../components/home/MainPrimary";
import { LoginPage } from "../pages/LoginPage";
import { RegisterPage } from "../pages/RegisterPage";
import { ProtectedRoute } from "../components/router/ProtectedRoute";
import { DashboardPage } from "../pages/DashboardPage";
import { UserDashboardPage } from "../pages/UserDashboardPage";
import { NewPropertyPage } from "../pages/properties/NewPropertyPage";
import { AllPropertiesPage } from "../pages/properties/AllPropertiesPage";
import { ManagementPropertiesPage } from "../pages/properties/ManagementPropertiesPage";
import { DetailsPropertyPage } from "../pages/properties/DetaillsPropertyPage";
import { FiltersPropertiesPage } from "../pages/filters/FiltersPropertiesPage";

export const AppRoutes = () => {
  {
    /* Página pública */
  }
  return (
    <Routes>
      {/* Página pública */}
      <Route path={ROUTES.PUBLIC.HOME} element={<MainPrimary />} />

      {/* Páginas de autenticación */}
      <Route path={ROUTES.AUTH.LOGIN} element={<LoginPage />} />
      <Route path={ROUTES.AUTH.REGISTER} element={<RegisterPage />} />

      {/* Rutas protegidas (solo para usuarios autenticados) */}

      {/*<Route
        path={ROUTES.PROFILE.DASHBOARD}
        element={
          <ProtectedRoute requiredRole={["Agent", "Admin","Client"]}>
            <DashboardPage />
          </ProtectedRoute>
        }
      />*/}
      <Route path={ROUTES.PROFILE.DASHBOARD} element={<DashboardPage />} />
      {/*<Route
        path={ROUTES.PROFILE.USER_DASHBOARD}
        element={
          <ProtectedRoute requiredRole={["Agent", "Admin", "Client"]}>
            <UserDashboardPage />
          </ProtectedRoute>
        }
      />*/}

      <Route
        path={ROUTES.PROFILE.USER_DASHBOARD}
        element={<UserDashboardPage />}
      />

      <Route
        path={ROUTES.PROPERTY.ADD_PROPERTY}
        element={<NewPropertyPage />}
      />

      <Route
        path={ROUTES.PROPERTY.ALL_PROPERTY}
        element={<AllPropertiesPage />}
      />

      <Route
        path={ROUTES.PROPERTY.MANAGEMENT_PROPERTIES}
        element={<ManagementPropertiesPage />}
      />

      <Route
        path={ROUTES.PUBLIC.DETAILS_PROPERTY}
        element={<DetailsPropertyPage />}
      />

      <Route
        path={ROUTES.PUBLIC.FILTERS_PROPERTIES}
        element={<FiltersPropertiesPage />}
      />

      {/* Acceso denegado */}
      <Route
        path={ROUTES.ERROR.UNAUTHROIZED}
        element={<h1 className="text-center text-red-600">Acceso denegado</h1>}
      />

      {/* 404 */}
      <Route
        path={ROUTES.ERROR.NOT_FOUND}
        element={<Navigate to={ROUTES.PUBLIC.HOME} replace />}
      />
    </Routes>
  );
};
