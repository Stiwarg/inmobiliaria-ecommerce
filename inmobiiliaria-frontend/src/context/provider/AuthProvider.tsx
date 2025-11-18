// Logica del provider y conexión con authService
import { useEffect, useReducer } from "react";
import { AuthContext } from "../auth/AuthContext";
import { authReducer } from "../auth/authReducer";
import type { IAuthState } from "../../types/context.types";
import { AuthTokenName, AuthActionTypes } from "../../utils/consts";
import { authService } from "../../services/auth/authService";

/**
 * Proveedor de autenticación que envuelve la aplicación y proporciona el estado y las funciones de autenticación
 * @param children { React.ReactNode } Componentes hijos que consumirán el contexto de autenticación
 * @returns { React.FC } Componente proveedor de autenticación
 */
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(authReducer, {
    user: null,
    token: null,
    isLoading: false,
    error: null,
  } as IAuthState);

  // Verificación de sesión al iniciar
  useEffect(() => {
    const checkAuth = async () => {
      dispatch({ type: AuthActionTypes.AUTH_START });
      const token = localStorage.getItem(AuthTokenName.AUTH_TOKEN);
      if (!token) {
        dispatch({ type: AuthActionTypes.AUTH_LOGOUT });
        return;
      }
      try {
        const user = await authService.getMe(token);
        dispatch({
          type: AuthActionTypes.AUTH_SUCCESS,
          payload: { user, token },
        });
      } catch (error) {
        localStorage.removeItem(AuthTokenName.AUTH_TOKEN);
        dispatch({
          type: AuthActionTypes.AUTH_FAILURE,
          payload: { payload: "Sesión expirada" },
        });
      }
    };

    checkAuth();
  }, []);

  // Login
  const login = async (email: string, password: string) => {
    try {
      dispatch({ type: AuthActionTypes.AUTH_START });
      const { user, jwt } = await authService.login(email, password);
      localStorage.setItem(AuthTokenName.AUTH_TOKEN, jwt);
      dispatch({
        type: AuthActionTypes.AUTH_SUCCESS,
        payload: { user, token: jwt },
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Error de autenticación";
      dispatch({
        type: AuthActionTypes.AUTH_FAILURE,
        payload: { payload: message },
      });
      throw error;
    }
  };

  // Registro
  const register = async (
    username: string,
    email: string,
    name: string,
    password: string,
    image_url?: string,
    image_strapi?: File,
    agency?: number,
    business_role?: number,
  ) => {
    try {
      dispatch({ type: AuthActionTypes.AUTH_START });
      const { user, jwt } = await authService.register(
        username,
        email,
        name,
        password,
        image_url,
        image_strapi,
        agency,
        business_role,
      );
      localStorage.setItem(AuthTokenName.AUTH_TOKEN, jwt);
      dispatch({
        type: AuthActionTypes.AUTH_SUCCESS,
        payload: { user, token: jwt },
      });
      console.log("🧩 Usuario autenticado desde Strapi:", user);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Error en el registro";
      dispatch({
        type: AuthActionTypes.AUTH_FAILURE,
        payload: { payload: message },
      });
      throw error;
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem(AuthTokenName.AUTH_TOKEN);
    dispatch({ type: AuthActionTypes.AUTH_LOGOUT });
  };

  // Clear Error
  const clearError = () => dispatch({ type: AuthActionTypes.CLEAR_ERROR });

  const value = {
    ...state,
    login,
    register,
    logout,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
