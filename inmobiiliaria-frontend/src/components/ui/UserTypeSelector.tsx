import type { Props } from "../../types/components.type";

export const UserTypeSelector = ({ options, onChange, value }: Props) => {
  return (
    <div>
      <p className="text-sm font-medium text-muted mb-2">Soy un:</p>
      <div className="grid grid-cols-2 gap-4">
        {options.map((option) => (
          <label
            key={option.value}
            className="group relative w-full flex justify-center py-3 px-4 border text-sm font-medium rounded-lg cursor-pointer transition-colors has-[:checked]:bg-primary/10 has-[:checked]:text-primary has-[:checked]:border-primary border-border text-muted-light2 hover:bg-muted-foreground/20"
          >
            <input
              type="radio"
              className="sr-only"
              name="business_role"
              onChange={() => onChange(option.value)}
              value={option.value}
              checked={value === option.value}
            />
            {option.label}
          </label>
        ))}
      </div>
    </div>
  );
};
