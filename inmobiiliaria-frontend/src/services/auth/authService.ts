// La fachaada del servicio de autenticación
// Funciona como una capa de abstracción sobre el repositorio de autenticación
import { STRAPI_URL } from "../../utils/consts";
import { StrapiApiClient } from "../shared/api.client";
import { AuthRepository } from "./repositories/auth.repository";
import type {
  IAuthRepository,
  ILoginResponse,
  IUser,
} from "../../types/auth.types";

/**
 * Servicio de autenticación que proporciona métodos para el inicio de sesión, registro y obtención de datos del usuario actual.
 * Esto es una capa de abstracción sobre el repositorio de autenticación.
 * Cada método delega la operación al repositorio correspondiente.
 * *La fachada*
 */
export class AuthService {
  private repository: IAuthRepository;

  constructor() {
    const apiClient = new StrapiApiClient(STRAPI_URL);
    console.log("Este es el apiClient ", apiClient);
    this.repository = new AuthRepository(apiClient);
  }

  async login(email: string, password: string): Promise<ILoginResponse> {
    return this.repository.login({ email, password });
  }

  async register(
    username: string,
    email: string,
    name: string,
    password: string,
    image_url?: string,
    image_strapi?: File,
    agency?: number,
    business_role?: number,
  ): Promise<ILoginResponse> {
    console.log(
      "Verificación de datos service:",
      username,
      name,
      email,
      password,
      image_url,
      image_strapi,
      agency,
      business_role,
    );
    return this.repository.register({
      username,
      name,
      email,
      password,
      image_url,
      image_strapi,
      agency,
      business_role,
    });
  }

  async getMe(token: string): Promise<IUser> {
    return this.repository.getCurrentUser(token);
  }
}

// Single Export
export const authService = new AuthService();
