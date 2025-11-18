import { TextInput } from "../ui/TextInput";
import { UserTypeSelector } from "../ui/UserTypeSelector";
import { SelectAgencies } from "../ui/SelectAgencies";
import { useBusinessRole } from "../../hooks/useBusinessRoles";
import { useAuth } from "../../context";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAgencies } from "../../hooks/useAgenciesRoles";
export const RegisterForm = () => {
  //const { userType, handleUserTypeChange } = useUserType();
  const {
    items: roles,
    selectedId: selectedTypeRoles,
    handleSelect: handleSelectRole,
  } = useBusinessRole();
  const {
    items: agencies,
    selectedId: selectedTypeAgencies,
    handleSelect: handleSelectAgencies,
  } = useAgencies();

  const optionsRoles = roles.map((role) => ({
    label: role.name,
    value: role.id,
  }));

  const optionsAgencies = agencies.map((agency) => ({
    label: agency.name,
    value: agency.id,
  }));

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    username: "",
    name: "",
    confirmPassword: "",
    agency: 0,
    business_role: 0,
  });
  //const [confirmPassword, setConfirmPassword] = useState("");
  const [profilePicture, setProfilePicture] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [selectedAgency, setSelectedAgency] = useState<number | null>(null);

  const { register, isLoading, clearError } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as any)?.from?.pathname || "/dashboard";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();

    console.log("📦 Datos finales que van al servicio:", {
      username: formData.username,
      email: formData.email,
      name: formData.name,
      password: formData.password,
      image_strapi: profilePicture,
      agency: selectedTypeAgencies,
      business_role: selectedTypeRoles,
    });

    try {
      console.log("validación", setSelectedAgency);

      await register(
        formData.username,
        formData.email, // ✅ segundo
        formData.name, // ✅ tercero
        formData.password, // ✅ cuarto
        undefined,
        profilePicture!,
        selectedTypeAgencies!,
        selectedTypeRoles!,
      );
      navigate(from, { replace: true });
    } catch (error) {
      console.error("Error ", error);
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setProfilePicture(file);
      const preview = URL.createObjectURL(file);
      setPreviewUrl(preview);
    }
  };

  return (
    <form
      className="mt-8 space-y-6"
      onSubmit={handleSubmit}
      encType="multipart/form-data"
    >
      <div className="flex flex-col items-center space-y-4">
        <div className="relative">
          <img
            alt="Avatar preview"
            className="w-24 h-24 rounded-full object-cover border-4 border-muted-foreground"
            id="avatar-preview"
            src={
              previewUrl ||
              "https://lh3.googleusercontent.com/aida-public/AB6AXuCDW6w3C06GZI8vHVm5jMK5HEwCkAEtdwtYX5PsdzFOdIAGeM3ZVpFNO7g7Xwdmh3TxmdyQvq-SufXFt1g2-PU5t898NUnu2CxMN89xgdZZTded28oywNhJKfpG40E7gOyIqdy6nZcQ-AUxjBxqC9PtTtw4kST51qtIL0FG3gi9Cuc047_ShxlntL-S8Yq59C8jLl2Fazchn-XCBJLCKvxnRGmT8izwMP2SQiOkN8s4rc6ZSoPTYBoytVUWFCMuTjUoDn43xwSl1DW2"
            }
          />
          <label
            className="absolute bottom-0 right-0 bg-primary text-white rounded-full p-1.5 cursor-pointer hover:bg-primary/90 transition-colors"
            htmlFor="image_strapi"
          >
            <span className="material-symbols-outlined text-sm">
              photo_camera
            </span>
          </label>
          <input
            type="file"
            accept="image/*"
            capture="user"
            className="sr-only"
            id="image_strapi"
            name="image_strapi"
            onChange={handleImageChange}
          />
        </div>
        <p className="text-sm text-muted-light2">Añade tu foto de perfil</p>
      </div>
      <div className="rounded-lg shadow-sm -space-y-px">
        <TextInput
          id="name"
          type="text"
          label="Nombre completo"
          placeholder="Nombre completo"
          autoComplete="name"
          className="rounded-t-lg"
          value={formData.name}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, name: e.target.value }))
          }
        />
        <TextInput
          id="username"
          type="text"
          label="Nombre usuario"
          placeholder="Nombre usuario"
          autoComplete="name"
          className="rounded-t-lg"
          value={formData.username}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, username: e.target.value }))
          }
        />
        <TextInput
          id="email"
          type="email"
          label="Email"
          placeholder="Email"
          autoComplete="email"
          value={formData.email}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, email: e.target.value }))
          }
        />
        <TextInput
          id="password"
          name="password"
          type="password"
          label="Contraseña"
          placeholder="Contraseña"
          autoComplete="new-password"
          value={formData.password}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, password: e.target.value }))
          }
        />
        <TextInput
          id="confirm-password"
          type="password"
          label="Confirmar contraseña"
          placeholder="Confirmar contraseña"
          autoComplete="new-password"
          className="rounded-b-lg"
          onChange={(e) =>
            setFormData((prev) => ({
              ...prev,
              confirmPassword: e.target.value,
            }))
          }
        />
      </div>

      {/* Selector de tipo usuario */}
      {roles.length === 0 ? (
        <p>Cargando roles...</p>
      ) : (
        <UserTypeSelector
          options={optionsRoles}
          onChange={handleSelectRole}
          value={selectedTypeRoles}
        />
      )}

      {/* Selector de tipo agencies */}
      {selectedTypeRoles === 9 && (
        <SelectAgencies
          options={optionsAgencies}
          onChange={handleSelectAgencies}
          value={selectedTypeAgencies}
        />
      )}

      <div>
        <button
          className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-secondary hover:bg-secondary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary transition-colors cursor-pointer"
          type="submit"
          disabled={!isLoading}
        >
          {!isLoading ? "Creando cuenta..." : "Crear cuenta"}
        </button>
      </div>
    </form>
  );
};
