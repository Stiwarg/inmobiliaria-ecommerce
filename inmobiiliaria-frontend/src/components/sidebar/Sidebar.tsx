import { useEffect, useState } from "react";
import { SidebarHeader } from "./SidebarHeader";
import { SidebarNav } from "./SidebarNav";
import { useSidebar } from "../../hooks/useSidebar";
export const Sidebar = () => {
  /*const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsMobileMenuOpen(false);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);*/

  const { isSidebarExpanded, isMobileMenuOpen } = useSidebar();

  return (
    <aside
      className={`fixed lg:sticky top-16 h-[calc(100vh-4rem)] bg-white shadow-lg z-10 overflow-hidden lg:overflow-visible transition-all duration-300 ease-in-out ${isSidebarExpanded ? "w-[380px]" : "w-[80px]"} ${isMobileMenuOpen ? "translate-x-0" : "lg:translate-x-0 -translate-x-full"}`}
    >
      <div className="flex flex-col h-full p-4">
        <SidebarHeader />
        <SidebarNav isSidebarExpanded={isSidebarExpanded} />
      </div>
    </aside>
  );
};
