import type { IApiClient } from "../../types/auth.types";

/**
 * Clase de cliente reusable con Strapi. Funciona para hacer peticiones HTTP a la API de Strapi.
 * Se puede extender para agregar más métodos si es necesario.
 */

export class StrapiApiClient implements IApiClient {
  private baseUrl: string;
  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  /**
   * Metodo POST genérico
   * - SI el body es FormData, no se establece el header 'Content-Type' para que el navegador lo maneje automáticamente.
   * - Si el body no es FormData, se establece el header 'Content-Type' a 'application/json'.
   * - Incluye token opcional.
   * @param endpoint { string }
   * @param data { unknown }
   * @returns { Promise<T> }
   */

  async post<T>(endpoint: string, data: unknown, token?: string): Promise<T> {
    const isFormData = data instanceof FormData;
    console.log("Estos son los datos de data:", data);
    const headers: HeadersInit = {};
    if (!isFormData) headers["Content-Type"] = "application/json";
    if (token) headers.Authorization = `Bearer ${token}`;
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: "POST",
      headers: Object.keys(headers).length > 0 ? headers : undefined,
      body: isFormData ? data : JSON.stringify(data),
    });
    console.log("Este es el response", response);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
  }

  /**
   * Método GET genérico
   * - Incluye token opcional
   */

  async get<T>(endpoint: string, token?: string): Promise<T> {
    const headers: HeadersInit = {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
    /*const headers: HeadersInit = token
      ? { Authorization: `Bearer ${token}` }
      : {};*/

    const response = await fetch(`${this.baseUrl}${endpoint}`, { headers });
    console.log("Este es el response strapi: ", response);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const json: T = await response.json();
    return json;
  }
}
