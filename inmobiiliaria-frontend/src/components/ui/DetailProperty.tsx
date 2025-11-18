import type { InputHTMLAttributes } from "react";

interface IDetailPropertyProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
}
export const DetailProperty = ({
  label,
  id,
  ...props
}: IDetailPropertyProps) => {
  return (
    <label htmlFor={id} className="flex flex-col w-full">
      <p className="text-sm font-medium leading-normal pb-2">{label}</p>
      <input
        {...props}
        className="flex w-full min-w-0 flex-1 h-12 rounded-lg 
          border border-gray-300 bg-background-light
          px-3 py-2 text-sm
          focus-visible:outline-none 
          focus-visible::ring-2 focus-visible:ring-primary 
          focus-visible:border-primary
          shadow-sm placeholder:text-shadow-muted-light leading-normal font-normal"
      />
    </label>
  );
};
