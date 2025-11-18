import type { SelectHTMLAttributes } from "react";

// 1. Define la interfaz para las opciones del select
export interface SelectOption {
  value: string; // El valor real que se enviará ( ej: 'USA' )
  label: string; // El texto que verá el usuario ( ej: 'United States' )
}

// 2. Define las props del componente SelectField
export interface SelectFieldProps
  extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  id: string; // Es crucial para la accesibilidad (conecta el label con el select)
  options: SelectOption[];
  placeholder?: string;
}

/**
 * Componente de campo de selección ( Select ) reutilizable.
 * * Renderiza un <select> con estilos de Tailwind y es compatible con el modo oscuro.
 * * @param { SelectFieldProps } props Las propiedades del componente.
 * @param { string } props.label La etiqueta descriptiva del campo.
 * @param {string} props.id El ID único para el campo y su etiqueta.
 * @param {SelectOption[]} props.options La lista de objetos {value, label} para las opciones.
 * @param {string} [props.placeholder] Un texto de placeholder para la primera opción (usualmente deshabilitada).
 * @param {string} [props.className] Clases adicionales de Tailwind para personalizar el select.
 * @param {SelectHTMLAttributes<HTMLSelectElement>} [props.rest] Todas las demás props nativas de <select> (como value, onChange, disabled, name, etc.).
 * @returns Un elemento <label> que contiene el campo <select> y sus opciones.
 */
export const SelectField = ({
  label,
  id,
  options,
  placeholder,
  className = "",
  ...rest
}: SelectFieldProps) => {
  const baseClassess =
    "block w-full rounded-lg shadow-sm text-sm px-3 py-[9px]";
  const colorClasses =
    "border border-gray-300 bg-background-light focus-visible:outline-none focus-visible::ring-2 focus-visible:ring-primary focus-visible:border-primary";
  const combinedClasses = `${baseClassess} ${colorClasses} ${className}`;

  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-medium text-gray-700 mb-2"
      >
        {label}
      </label>
      <select id={id} className={combinedClasses} {...rest}>
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}

        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};
