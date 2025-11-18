import { createContext, useContext } from "react";
import type { AuthContextType } from "../../types/context.types";

// Creación del context y el hook useAuth, El corazón del estado Global de Autenticación
/**
 * Creación del contexto de autenticación
 */
export const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);

/**
 * Hook personalizado para acceder al contexto de autenticación
 * @returns { AuthContextType } El contexto de autenticación
 */

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
