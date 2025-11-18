import { TextInput } from "../ui/TextInput";
import { RoleSelector } from "../ui/RoleSelector";
import { useAuth } from "../../context";
export const LoginForm = () => {
  const { login, isLoading, clearError } = useAuth();
  return (
    <form className="mt-8 space-y-6">
      <div className="rounded-lg shadow-sm -space-y-px">
        <TextInput
          id="email"
          type="email"
          label="Email"
          placeholder="Email"
          autoComplete="email"
        />
        <TextInput
          id="password"
          type="password"
          label="Contraseña"
          placeholder="Contraseña"
          autoComplete="current-password"
        />
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <input
            type="checkbox"
            className="h-4 w-4 text-primary focus:ring-primary border-border rounded"
            id="remember-me"
            name="remember-me"
          />
          <label
            htmlFor="remember-me"
            className="ml-2 block text-sm text-muted-light2"
          >
            Recuérdame
          </label>
        </div>

        <div className="text-sm">
          <a
            href="#"
            className="font-medium text-primary hover:text-primary/90"
          >
            ¿Olvidaste tu contraseña?
          </a>
        </div>
      </div>

      <RoleSelector
        roles={[
          { label: "Comprador", value: "buyer" },
          { label: "Inmobiliaria", value: "agency" },
        ]}
      />

      <button
        type="submit"
        className="w-full py-3 px-4 rounded-lg bg-secondary text-white font-medium hover:bg-secondary/90"
      >
        Iniciar Sesión
      </button>
    </form>
  );
};
