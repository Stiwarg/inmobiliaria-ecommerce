import type { TextareaHTMLAttributes } from "react";

interface FormTexTareaContactProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  id: string;
}

export const FormTexTarea = ({
  label,
  id,
  ...props
}: FormTexTareaContactProps) => {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-medium text-gray-700 mb-2"
      >
        {label}
      </label>
      <textarea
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
      ></textarea>
    </div>
  );
};
