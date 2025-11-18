interface RoleOPtion {
  label: string; // Texto que se mostrara al usuario
  value: string; // Valor interno
}

interface RoleSelectorProps {
  roles: RoleOPtion[];
}

export const RoleSelector = ({ roles }: RoleSelectorProps) => {
  return (
    <div>
      <p className="text-sm font-medium text-muted-light2 mb-2">
        Registrarse como:
      </p>
      <div className="grid grid-cols-2 gap-4">
        {roles.map((role) => (
          <button
            key={role.value}
            type="button"
            className="group relative w-full flex justify-center py-3 px-4 border border-border text-muted hover:bg-muted-foreground/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors rounded-lg"
          >
            {role.label}
          </button>
        ))}
      </div>
    </div>
  );
};
