/*interface ISidebarHeaderProps {
  setIsMobileMenuOpen: (isOpen: boolean) => void;
  setIsSidebarExpanded: (isExpanded: boolean) => void;
  isSidebarExpanded: boolean;
}*/

import { useSidebar } from "../../hooks/useSidebar";

export const SidebarHeader = () => {
  const { isSidebarExpanded, toggleSidebar, setIsMobileMenuOpen } =
    useSidebar();
  return (
    <div className="flex justify-between items-center mb-6">
      <h2
        className={`text-2xl font-bold text-gray-900 transition-opacity duration-200 ease-in-out ${isSidebarExpanded ? "opacity-100" : "opacity-0 w-0 overflow-hidden"}`}
      >
        Dashboard
      </h2>
      <button
        className="p-2 hidden rounded-full text-gray-600 hover:bg-primary/20 hover:text-primary transition-colors lg:flex"
        onClick={toggleSidebar}
      >
        <span className="material-symbols-outlined">
          {isSidebarExpanded ? "chevron_left" : "chevron_right"}
        </span>
      </button>
    </div>
  );
};
