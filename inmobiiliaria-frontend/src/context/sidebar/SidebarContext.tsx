import { createContext } from "react";
import type { ISidebarContextProps } from "../../types/sidebar.type";

export const SidebarContext = createContext<ISidebarContextProps | undefined>(
  undefined,
);
