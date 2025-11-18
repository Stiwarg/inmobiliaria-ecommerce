import type { InputHTMLAttributes } from "react";

interface IFormRadioOptionProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const RadioInputOption = ({
  label,
  ...props
}: IFormRadioOptionProps) => {
  return (
    <label className="w-full flex items-center gap-2 py-2 px-3 border border-border rounded-lg flex-1 cursor-pointer has-[:checked]:bg-primary/10 has-[:checked]:border-primary transition-colors duration-200 text-sm">
      <input
        type="radio"
        className="text-primary focus:ring-primary/50 block"
        {...props}
      />
      <span>{label}</span>
    </label>
  );
};
