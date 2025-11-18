import { useEffect, useState } from "react";
import type { ISidebarProviderProps } from "../../types/sidebar.type";
import { SidebarContext } from "../sidebar/SidebarContext";

export const SidebarProvider = ({ children }: ISidebarProviderProps) => {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState<boolean>(() => {
    const stored = localStorage.getItem("sidebar-expanded");
    return stored ? JSON.parse(stored) : true;
  });
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    localStorage.setItem("sidebar-expanded", JSON.stringify(isSidebarExpanded));
  }, [isSidebarExpanded]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsMobileMenuOpen(false);
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleSidebar = () => setIsSidebarExpanded((prev) => !prev);
  const toggleMobileMenu = () => setIsMobileMenuOpen((prev) => !prev);

  return (
    <SidebarContext.Provider
      value={{
        isSidebarExpanded,
        setIsSidebarExpanded,
        isMobileMenuOpen,
        setIsMobileMenuOpen,
        toggleSidebar,
        toggleMobileMenu,
      }}
    >
      {children}
    </SidebarContext.Provider>
  );
};
