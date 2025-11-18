import type { Props } from "../../types/components.type";

export const SelectAgencies = ({
  options,
  onChange,
  value,
  disabled,
}: Props) => {
  return (
    <div id="realtor-field">
      <label className="sr-only" htmlFor="realtor-select">
        Inmobiliaria
      </label>
      <select
        value={value ?? ""}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value as unknown as number)}
        name="agency"
        id="agency"
        className="relative block w-full px-3 py-3 border border-border bg-background-light placeholder-muted-light2 text-foreground rounded-lg focus:outline-none focus-visible::ring-primary focus-visible:border-primary focus:ring-0 sm:text-sm focus:z-10"
      >
        <option value="">Selecciona tu inmobiliria</option>
        {options.map((option) => (
          <option
            value={option.value}
            key={option.value}
            aria-selected={value === option.value}
          >
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};
