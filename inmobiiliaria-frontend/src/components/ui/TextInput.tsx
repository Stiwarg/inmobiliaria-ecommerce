import type { InputHTMLAttributes } from "react";

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const TextInput = ({ id, ...props }: TextInputProps) => {
  return (
    <div>
      <label htmlFor="email-address" className="sr-only">
        Email
      </label>
      <input
        id={id}
        {...props}
        className="appearance-none relative block w-full px-3 py-3 border border-border bg-background-light placeholder-muted-light2 text-foreground focus:outline-none focus:ring-primary focus:border-primary focus:z-10 sm:text-sm"
      />
    </div>
  );
};

interface FormInputContactProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
}

export const FormInputContactAndAddress = ({
  label,
  id,
  ...props
}: FormInputContactProps) => {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-medium text-gray-700 mb-2"
      >
        {label}
      </label>
      <input
        id={id}
        {...props}
        className="
          block w-full rounded-lg 
          border border-gray-300 bg-background-light
          px-3 py-2 text-sm
          focus-visible:outline-none 
          focus-visible::ring-2 focus-visible:ring-primary 
          focus-visible:border-primary
          shadow-sm"
      />
    </div>
  );
};
