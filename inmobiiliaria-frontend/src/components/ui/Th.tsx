import type { ReactNode } from "react";

interface IThProps {
  as?: "th" | "td";
  children: ReactNode;
  className?: string;
}
export const Th = ({ as = "th", children }: IThProps) => {
  const Component = as;
  return (
    <Component
      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
      scope="col"
    >
      {children}
    </Component>
  );
};

export const TableCellManagenement = ({
  as = "td",
  children,
  className,
}: IThProps) => {
  const Component = as;
  return (
    <Component
      className={`p-4 text-left text-black text-sm font-medium leading-normal ${className ?? ""}`}
    >
      {children}
    </Component>
  );
};
