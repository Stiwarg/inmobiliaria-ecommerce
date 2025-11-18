import { useContext } from "react";
import { SidebarContext } from "../context/sidebar/SidebarContext";
import type { ISidebarContextProps } from "../types/sidebar.type";

export const useSidebar = (): ISidebarContextProps => {
  const context = useContext(SidebarContext);
  if (!context)
    throw new Error("useSidebar must be used within a SidebarProvider");
  return context;
};
