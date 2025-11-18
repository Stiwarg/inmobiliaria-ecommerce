import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { TextInput } from "../ui/TextInput";
import { UserTypeSelector } from "../ui/UserTypeSelector";
import { SelectAgencies } from "../ui/SelectAgencies";
import { useUserType } from "../../hooks/userUserType";
import { useAuth } from "../../context";
import { useNotification } from "../../hooks/useNotification"; // 🆕 Hook para notificaciones

// 🆕 Interfaz para los datos del formulario
interface RegisterFormData {
  username: string;
  email: string;
  password: string;
  fullName: string;
  confirmPassword: string;
  profilePicture?: File;
  agencyId?: number;
  userType: string;
}

// 🆕 Hook personalizado para manejar el formulario
const useRegisterForm = () => {
  const [formData, setFormData] = useState<RegisterFormData>({
    username: "",
    email: "",
    password: "",
    fullName: "",
    confirmPassword: "",
    userType: "buyer"
  });
  const [errors, setErrors] = useState<Partial<RegisterFormData>>({});

  const updateField = <K extends keyof RegisterFormData>(
    field: K, 
    value: RegisterFormData[K]
  ) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Limpiar error del campo cuando el usuario escribe
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return { formData, errors, updateField, setErrors };
};

export const RegisterForm = () => {
  const { userType, handleUserTypeChange } = useUserType();
  const { register, isLoading, clearError } = useAuth();
  const { showError, showSuccess } = useNotification(); // 🆕 Notificaciones
  const navigate = useNavigate();
  const location = useLocation();
  
  const { formData, errors, updateField, setErrors } = useRegisterForm();
  const [profilePicture, setProfilePicture] = useState<File | null>(null);

  const from = (location.state as any)?.from?.pathname || "/dashboard";

  // 🆕 Validación del formulario
  const validateForm = (): boolean => {
    const newErrors: Partial<RegisterFormData> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "El nombre completo es requerido";
    }

    if (!formData.username.trim()) {
      newErrors.username = "El nombre de usuario es requerido";
    }

    if (!formData.email.trim()) {
      newErrors.email = "El email es requerido";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "El formato del email es inválido";
    }

    if (!formData.password) {
      newErrors.password = "La contraseña es requerida";
    } else if (formData.password.length < 6) {
      newErrors.password = "La contraseña debe tener al menos 6 caracteres";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Las contraseñas no coinciden";
    }

    if (!userType) {
      showError("Debes seleccionar un tipo de usuario");
      return false;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 🆕 Función para subir imagen (si existe)
  const uploadProfilePicture = async (token: string): Promise<string | undefined> => {
    if (!profilePicture) return undefined;

    try {
      const formData = new FormData();
      formData.append('files', profilePicture);

      const response = await fetch(`${process.env.STRAPI_URL}/api/upload`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      if (!response.ok) throw new Error('Error subiendo imagen');

      const uploadData = await response.json();
      return uploadData[0]?.url;
    } catch (error) {
      console.error('Error subiendo imagen:', error);
      showError('Error al subir la imagen de perfil');
      return undefined;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();

    if (!validateForm()) {
      return;
    }

    try {
      // 🆕 Registrar usuario primero
      const registerResult = await register(
        formData.username,
        formData.email,
        formData.password
      );

      // 🆕 Subir imagen y actualizar perfil (si hay imagen o datos adicionales)
      if (profilePicture || formData.fullName || userType) {
        const imageUrl = await uploadProfilePicture(registerResult.jwt);
        
        // 🆕 Actualizar perfil con datos adicionales
        await updateUserProfile(registerResult.jwt, {
          fullName: formData.fullName,
          userType,
          agencyId: formData.agencyId,
          imageUrl
        });
      }

      showSuccess("¡Cuenta creada exitosamente!");
      navigate(from, { replace: true });
    } catch (error) {
      console.error("Error en registro:", error);
      showError("Error al crear la cuenta. Intenta nuevamente.");
    }
  };

  // 🆕 Preview de imagen
  const [imagePreview, setImagePreview] = useState<string>("https://lh3.googleusercontent.com/aida-public/AB6AXuCDW6w3C06GZI8vHVm5jMK5HEwCkAEtdwtYX5PsdzFOdIAGeM3ZVpFNO7g7Xwdmh3TxmdyQvq-SufXFt1g2-PU5t898NUnu2CxMN89xgdZZTded28oywNhJKfpG40E7gOyIqdy6nZcQ-AUxjBxqC9PtTtw4kST51qtIL0FG3gi9Cuc047_ShxlntL-S8Yq59C8jLl2Fazchn-XCBJLCKvxnRGmT8izwMP2SQiOkN8s4rc6ZSoPTYBoytVUWFCMuTjUoDn43xwSl1DW2");

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setProfilePicture(file);
      // 🆕 Crear preview local
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
    }
  };

  return (
    <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
      {/* Sección de imagen de perfil */}
      <div className="flex flex-col items-center space-y-4">
        <div className="relative">
          <img
            alt="Avatar preview"
            className="w-24 h-24 rounded-full object-cover border-4 border-muted-foreground"
            src={imagePreview}
          />
          <label
            className="absolute bottom-0 right-0 bg-primary text-white rounded-full p-1.5 cursor-pointer hover:bg-primary/90 transition-colors"
            htmlFor="profile-picture-upload"
          >
            <span className="material-symbols-outlined text-sm">
              photo_camera
            </span>
          </label>
          <input
            type="file"
            accept="image/*"
            className="sr-only"
            id="profile-picture-upload"
            onChange={handleImageChange}
          />
        </div>
        <p className="text-sm text-muted-light2">Añade tu foto de perfil</p>
      </div>

      {/* Campos del formulario */}
      <div className="rounded-lg shadow-sm -space-y-px">
        <TextInput
          id="fullName"
          type="text"
          label="Nombre completo"
          placeholder="Nombre completo"
          autoComplete="name"
          value={formData.fullName}
          error={errors.fullName}
          onChange={(e) => updateField('fullName', e.target.value)}
        />
        
        <TextInput
          id="username"
          type="text"
          label="Nombre usuario"
          placeholder="Nombre usuario"
          autoComplete="username"
          value={formData.username}
          error={errors.username}
          onChange={(e) => updateField('username', e.target.value)}
        />
        
        <TextInput
          id="email"
          type="email"
          label="Email"
          placeholder="Email"
          autoComplete="email"
          value={formData.email}
          error={errors.email}
          onChange={(e) => updateField('email', e.target.value)}
        />
        
        <TextInput
          id="password"
          type="password"
          label="Contraseña"
          placeholder="Contraseña"
          autoComplete="new-password"
          value={formData.password}
          error={errors.password}
          onChange={(e) => updateField('password', e.target.value)}
        />
        
        <TextInput
          id="confirmPassword"
          type="password"
          label="Confirmar contraseña"
          placeholder="Confirmar contraseña"
          autoComplete="new-password"
          value={formData.confirmPassword}
          error={errors.confirmPassword}
          onChange={(e) => updateField('confirmPassword', e.target.value)}
        />
      </div>

      {/* Selector de tipo usuario */}
      <UserTypeSelector
        options={[
          { label: "Comprador", value: "buyer" },
          { label: "Inmobiliaria", value: "realtor" },
        ]}
        onChange={handleUserTypeChange}
        value={userType}
      />

      {/* Selector de agencias (solo para realtors) */}
      {userType === "realtor" && (
        <SelectAgencies 
          onAgencySelect={(agencyId) => updateField('agencyId', agencyId)}
          selectedAgency={formData.agencyId}
        />
      )}

      <div>
        <button
          className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-secondary hover:bg-secondary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          type="submit"
          disabled={isLoading}
        >
          {isLoading ? "Creando cuenta..." : "Crear cuenta"}
        </button>
      </div>
    </form>
  );
};

// 🆕 Función auxiliar para actualizar perfil (necesitarías implementarla)
async function updateUserProfile(token: string, profileData: {
  fullName?: string;
  userType?: string;
  agencyId?: number;
  imageUrl?: string;
}) {
  // Implementar llamada a tu API para actualizar el perfil
  // Esto depende de cómo esté estructurado tu backend
}


// src/services/shared/api.endpoints.ts

// 🔹 TODOS los endpoints de la aplicación en un solo lugar
const API_ENDPOINTS = {
  // 🔐 AUTH
  AUTH: {
    LOGIN: '/api/auth/local',
    REGISTER: '/api/auth/local/register',
    FORGOT_PASSWORD: '/api/auth/forgot-password',
    RESET_PASSWORD: '/api/auth/reset-password',
    CHANGE_PASSWORD: '/api/auth/change-password',
    ME: '/api/users/me',
  },
  
  // 👥 USERS
  USERS: {
    BASE: '/api/users',
    PROFILE: '/api/users/me',
    UPDATE_PROFILE: '/api/users/me',
    UPLOAD_AVATAR: '/api/users/me/avatar',
    BY_ID: (id: number) => `/api/users/${id}`,
  },
  
  // 📝 POSTS
  POSTS: {
    BASE: '/api/posts',
    BY_ID: (id: number) => `/api/posts/${id}`,
    BY_USER: (userId: number) => `/api/posts?user=${userId}`,
    FEATURED: '/api/posts?featured=true',
    SEARCH: (query: string) => `/api/posts?search=${encodeURIComponent(query)}`,
    WITH_COMMENTS: '/api/posts?populate=comments',
  },
  
  // 🏢 PROPERTIES (Listings)
  PROPERTIES: {
    BASE: '/api/listings',
    FEATURED: '/api/listings?filters[is_featured][$eq]=true',
    BY_TYPE: (type: string) => `/api/listings?filters[type][$eq]=${type}`,
    SEARCH: '/api/listings/search',
    BY_ID: (id: number) => `/api/listings/${id}`,
    AGENCY_PROPERTIES: (agencyId: number) => `/api/listings?filters[agency][id][$eq]=${agencyId}`,
  },
  
  // 🏢 AGENCIES
  AGENCIES: {
    BASE: '/api/agencies',
    BY_ID: (id: number) => `/api/agencies/${id}`,
    AGENTS: (agencyId: number) => `/api/agencies/${agencyId}/agents`,
  },
  
  // 💬 COMMENTS
  COMMENTS: {
    BASE: '/api/comments',
    BY_POST: (postId: number) => `/api/comments?post=${postId}`,
    BY_ID: (id: number) => `/api/comments/${id}`,
  },
  
  // 📁 UPLOADS
  UPLOADS: {
    UPLOAD: '/api/upload',
    FILES: '/api/upload/files',
    FILE_BY_ID: (id: number) => `/api/upload/files/${id}`,
  },
} as const;

// 🔹 Tipo inferido automáticamente para mejor autocompletado
export type ApiEndpoints = typeof API_ENDPOINTS;

export default API_ENDPOINTS;