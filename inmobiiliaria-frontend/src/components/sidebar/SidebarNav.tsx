import { ROUTES } from "../../routes/routes";
import { SidebarLink } from "./SidebarLink";

interface ISidebarNavProps {
  isSidebarExpanded: boolean;
}

export const SidebarNav = ({ isSidebarExpanded }: ISidebarNavProps) => {
  return (
    <nav className="flex flex-col space-y-2 flex-1">
      <SidebarLink
        icon="person"
        label="Personal Information"
        href="#"
        active
        isSidebarExpanded={isSidebarExpanded}
      />
      <SidebarLink
        icon="favorite_border"
        label="Saved Properties"
        href="#"
        isSidebarExpanded={isSidebarExpanded}
      />
      <SidebarLink
        icon="history"
        label="Contact History"
        href="#"
        isSidebarExpanded={isSidebarExpanded}
      />
      <SidebarLink
        icon="settings"
        label="Settings"
        href="#"
        isSidebarExpanded={isSidebarExpanded}
      />
      <SidebarLink
        icon="add_business"
        label="Add Property"
        href={ROUTES.PROPERTY.ADD_PROPERTY}
        isSidebarExpanded={isSidebarExpanded}
      />
      <SidebarLink
        icon="villa"
        label="Mis Propiedades"
        href={ROUTES.PROPERTY.ALL_PROPERTY}
        isSidebarExpanded={isSidebarExpanded}
      />
      <SidebarLink
        icon="holiday_village"
        label="Gestión de Propiedades"
        href={ROUTES.PROPERTY.MANAGEMENT_PROPERTIES}
        isSidebarExpanded={isSidebarExpanded}
      />
      <SidebarLink
        icon="logout"
        label="Logout"
        href="#"
        danger
        isSidebarExpanded={isSidebarExpanded}
      />
    </nav>
  );
};
