import type { TAuthAction, IAuthState } from "../../types/context.types";

// Encapsulamiento de la logica de actualización del estado.

/**
 * Función reductora que actualiza el estado de autenticación basado en la acción recibida.
 * @param state { IAuthState } Estado actual de autenticación
 * @param action { TAuthAction } Acción que describe el cambio a realizar en el estado
 * @returns { IAuthState } Nuevo estado de autenticación después de aplicar la acción
 */
export const authReducer = (
  state: IAuthState,
  action: TAuthAction,
): IAuthState => {
  switch (action.type) {
    case "AUTH_START": //INICIO DE AUTENTICACIÓN
      return { ...state, isLoading: true, error: null };
    case "AUTH_SUCCESS": //AUTENTICACIÓN EXITOSA
      return {
        ...state,
        isLoading: false,
        user: action.payload.user,
        token: action.payload.token,
        error: null,
      };
    case "AUTH_FAILURE": //AUTENTICACIÓN FALLIDA
      return {
        ...state,
        isLoading: false,
        error: action.payload.payload,
        user: null,
        token: null,
      };
    case "AUTH_LOGOUT": //CERRAR SESIÓN DE AUTENTICACIÓN
      return {
        ...state,
        user: null,
        token: null,
        error: null,
      };
    case "CLEAR_ERROR": //BORRAR ERROR
      return {
        ...state,
        error: null,
      };
    default:
      return state;
  }
};
