// 🔹 Re-exportar TODOS los tipos
export type {
  IUser,
  ILoginResponse,
  IRegisterData,
  IAuthRepository,
  IAuthCredentials,
} from "../../types/auth.types";

// 🔹 Re-exportar clases (si necesitas crearlas manualmente)
export { AuthRepository } from "../auth/repositories/auth.repository";
export { AuthService } from "./authService";

// 🔹 Exportar la instancia PRINCIPAL (la que más usarás)
export { authService } from "./authService";
