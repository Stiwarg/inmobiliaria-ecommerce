//Logica del negocio de autenticación
import type {
  IApiClient,
  IAuthCredentials,
  IAuthRepository,
  ILoginResponse,
  IRegisterData,
  IUser,
} from "../../../types/auth.types";
import API_ENDPOINTS from "../../shared/api.endpoints";

/**
 * Repositorio de autenticación que maneja las operaciones relacionadas con el inicio de sesión, registro y obtención de datos del usuario actual.
 * Es la logica del negocio relacionada con la autenticación.
 */
export class AuthRepository implements IAuthRepository {
  private apiClient: IApiClient;
  constructor(apiClient: IApiClient) {
    this.apiClient = apiClient;
  }

  async login(credentials: IAuthCredentials): Promise<ILoginResponse> {
    const authData = await this.apiClient.post<ILoginResponse>(
      API_ENDPOINTS.AUTH.LOGIN,
      {
        identifier: credentials.email,
        password: credentials.password,
      },
    );

    const userData = await this.getCurrentUser(authData.jwt);

    return {
      jwt: authData.jwt,
      user: userData,
    };
  }

  async register(userData: IRegisterData): Promise<ILoginResponse> {
    let formData;
    if (userData.image_strapi) {
      formData = new FormData();
      formData.append("name", userData.name);
      console.log("Verificación de name:", userData.name);
      formData.append("username", userData.username);
      formData.append("email", userData.email);
      formData.append("password", userData.password);
      formData.append("image_strapi", userData.image_strapi);
      if (userData.agency)
        formData.append("agency", userData.agency.toString());
      if (userData.business_role)
        formData.append("business_role", userData.business_role.toString());
      if (userData.image_url) formData.append("image_url", userData.image_url);
    } else {
      formData = {
        ...userData,
      };
    }

    const authData = await this.apiClient.post<ILoginResponse>(
      API_ENDPOINTS.AUTH.REGISTER,

      formData,
    );

    const fullUserData = await this.getCurrentUser(authData.jwt);
    return {
      jwt: authData.jwt,
      user: fullUserData,
    };
  }

  async getCurrentUser(token: string): Promise<IUser> {
    console.log("Token recibido en getCurrentUser:", token);
    return this.apiClient.get<IUser>(API_ENDPOINTS.AUTH.ME, token);
  }
}

/*
Download the React DevTools for a better development experience: https://react.dev/link/react-devtools
authService.ts:23 Este es el apiClient  StrapiApiClient {baseUrl: 'http://localhost:1337'}
api.client.ts:39 Este es el response strapi:  Response {type: 'cors', url: 'http://localhost:1337/api/business-roles?filters[name][$in][0]=Agent&filters[name][$in][1]=Client', redirected: false, status: 200, ok: true, …}
businessRoles.repository.ts:22 respuesta del backend: (2) [{…}, {…}]
useFetchEntities.ts:18 ✅ Roles de negocio cargadas: (2) [{…}, {…}]
api.client.ts:39 Este es el response strapi:  Response {type: 'cors', url: 'http://localhost:1337/api/agencies', redirected: false, status: 200, ok: true, …}
useFetchEntities.ts:18 ✅ Agencias cargadas: [{…}]
api.client.ts:39 Este es el response strapi:  Response {type: 'cors', url: 'http://localhost:1337/api/business-roles?filters[name][$in][0]=Agent&filters[name][$in][1]=Client', redirected: false, status: 200, ok: true, …}
businessRoles.repository.ts:22 respuesta del backend: (2) [{…}, {…}]
useFetchEntities.ts:18 ✅ Roles de negocio cargadas: (2) [{…}, {…}]
api.client.ts:39 Este es el response strapi:  Response {type: 'cors', url: 'http://localhost:1337/api/agencies', redirected: false, status: 200, ok: true, …}
useFetchEntities.ts:18 ✅ Agencias cargadas: [{…}]
useFetchEntities.ts:39 📌 Roles de negocio seleccionada: 7
RegisterForm.tsx:55 📦 Datos finales que van al servicio: {username: 'stiwar', email: 'jhonestiven325@hotmail.com', name: 'zurimotoaa', password: '123456789', image_strapi: File, …}
RegisterForm.tsx:66 validación ƒ dispatchSetState(fiber, queue, action) {
        var args = arguments;
        "function" === typeof args[3] && console.error(
          "State updates from the useState() and useReducer() Hooks don'…
authService.ts:41 Verificación de datos service: stiwar zurimotoaa jhonestiven325@hotmail.com 123456789 undefined File {name: 'dd.png', lastModified: 1760653679961, lastModifiedDate: Thu Oct 16 2025 17:27:59 GMT-0500 (hora estándar de Colombia), webkitRelativePath: '', size: 262259, …} null 7
auth.repository.ts:44 Verificación de name: zurimotoaa
api.client.ts:16 Estos son los datos de data: FormData {}
api.client.ts:24 Este es el response Response {type: 'cors', url: 'http://localhost:1337/api/auth/custom-register', redirected: false, status: 200, ok: true, …}
api.client.ts:39 Este es el response strapi:  Response {type: 'cors', url: 'http://localhost:1337/api/users/me?populate=business_role&image_strapi&image_url&agency', redirected: false, status: 200, ok: true, …}

*/
