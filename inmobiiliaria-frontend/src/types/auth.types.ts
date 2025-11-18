// Interfaces especificas y cohesivas
export interface IUser {
  id: number;
  name: string;
  username: string;
  email: string;
  business_role?: { id: number; name: string };
  image_url?: string;
  image_strapi?: { url: string };
  agency?: { id: number; name: string };
}

export interface ILoginResponse {
  jwt: string;
  user: IUser;
}

export interface IAuthCredentials {
  email: string;
  password: string;
}

export interface IRegisterData {
  name: string;
  username: string;
  email: string;
  password: string;
  image_url?: string;
  image_strapi?: File;
  agency?: number;
  business_role?: number;
}

// Depende de abstracciones, no implementaciones
export interface IApiClient {
  post<T>(endpoint: string, data: unknown): Promise<T>;
  get<T>(endpoint: string, token?: string): Promise<T>;
}

/**
 * Repositorio de autenticación que define las operaciones disponibles para la autenticación de usuarios.
 */
export interface IAuthRepository {
  login(credentials: IAuthCredentials): Promise<ILoginResponse>;
  register(userData: IRegisterData): Promise<ILoginResponse>;
  getCurrentUser(token: string): Promise<IUser>;
}
