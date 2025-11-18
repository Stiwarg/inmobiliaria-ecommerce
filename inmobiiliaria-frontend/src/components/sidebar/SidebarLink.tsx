import clsx from "clsx";
import { Link } from "react-router-dom";

interface SidebarLinkProps {
  icon: string;
  label: string;
  href: string;
  active?: boolean;
  danger?: boolean;
  isSidebarExpanded: boolean;
}

export const SidebarLink = ({
  icon,
  label,
  href,
  active,
  danger,
  isSidebarExpanded,
}: SidebarLinkProps) => {
  return (
    <Link
      to={href}
      className={clsx(
        "flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all hover:translate-x-[5px] ease-in-out",
        {
          "bg-primary/10 text-primary font-semibold": active,
          "text-red-500 hover:bg-red-500/10": danger,
          "text-gray-600 hover:bg-primary/10 hover:text-primary":
            !active && !danger,
        },
      )}
    >
      <span className="material-symbols-outlined flex-shrink-0">{icon}</span>
      <span
        className={clsx(
          "transition-opacity duration-200 ease-in-out truncate",
          isSidebarExpanded
            ? "opacity-100 w-auto"
            : "opacity-0 w-0 overflow-hidden",
        )}
      >
        {label}
      </span>
    </Link>
  );
};
