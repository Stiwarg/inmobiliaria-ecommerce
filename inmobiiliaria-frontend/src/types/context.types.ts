import type { IUser } from "./auth.types";
import { AuthActionTypes } from "../utils/consts";
// Interfaces y tipos

// Objeto del estado global de autenticación
/**
 * Interfaz que define el estado actual de autenticación
 */
export interface IAuthState {
  user: IUser | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
}

/**
 * Tipos de acciones para el estado de autenticación, estas son las que realizan el cambio en el estado global (Login, Logout, Register, etc...)
 */
export type TAuthAction =
  | { type: typeof AuthActionTypes.AUTH_START }
  | {
      type: typeof AuthActionTypes.AUTH_SUCCESS;
      payload: { user: IUser; token: string };
    }
  | { type: typeof AuthActionTypes.AUTH_FAILURE; payload: { payload: string } }
  | { type: typeof AuthActionTypes.AUTH_LOGOUT }
  | { type: typeof AuthActionTypes.CLEAR_ERROR };

export interface AuthContextType extends IAuthState {
  login: (email: string, password: string) => Promise<void>;
  register: (
    name: string,
    username: string,
    email: string,
    password: string,
    image_url?: string,
    image_strapi?: File,
    agency?: number,
    business_role?: number,
  ) => Promise<void>;
  logout: () => void;
  clearError: () => void;
}
