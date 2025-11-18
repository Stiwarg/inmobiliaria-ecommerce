import React from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
}

/**
 * Componente Botón de Icono reutilizable.
 * * Renderiza un botón circular con estilos de hover predefinidos
 * y acepta un elemento de icono como contenido principal.
 * * @param param0 las propiedades del componente IconButton.
 * @param param0.icon El elemento de icono a mostrar dentro del botón.
 * @param param0.className Clases de Tailwind CSS adicionales para personalizar o sobrescribir estilos (opcional).
 * @param param0.rest Cualquier otra propiedad nativa de un botón HTML, como `onClick`, `disabled`, `type`, `aria-label`, etc.
 * @returns Un elemento <button> con los estilos de icono aplicados.
 */

export const IconButton: React.FC<IconButtonProps> = ({
  icon,
  className = "",
  ...rest
}) => {
  // Clases base de forma y transición
  const baseClasses =
    "items-center justify-center p-2 rounded-full transition-colors";
  // Clases para el esquema de color y el efecto hover.
  const colorClasses = "text-gray-600 hover:bg-gray-200";

  // Combinación de clases fijas con las clases personalizadas pasadas.
  const combinedClasses = `${baseClasses} ${colorClasses} ${className}`;

  return (
    <button className={combinedClasses} {...rest}>
      {icon}
    </button>
  );
};

export const IconButtonHeader: React.FC<IconButtonProps> = ({
  icon,
  className = "",
  ...rest
}) => {
  const baseClasses = "p-2 rounded-full";
  const colorClasses =
    "text-gray-600 hover:bg-primary/10 hover:text-primary transition-colors cursor-pointer";

  const combinedClasses = `${baseClasses} ${colorClasses} ${className}`;

  return (
    <button className={combinedClasses} {...rest}>
      {icon}
    </button>
  );
};
