import { ProfileCard } from "../components/dashboard/ProfileCard";
import { SaverdProperties } from "../components/dashboard/SavedProperties";
import { ContactHistory } from "../components/dashboard/ContactHistory";
import { Sidebar } from "../components/sidebar/Sidebar";
import { DashboardLayout } from "../components/layouts/DashboardLayout";
import { useAuth } from "../context";
import { STRAPI_URL } from "../utils/consts";
export const DashboardPage = () => {
  const { user } = useAuth();

  return (
    <DashboardLayout title="My Dashboard">
      {/* ProfileCard */}
      <ProfileCard
        name={user?.name || "Usuario Invitado"}
        email={user?.email || "Usuario con correo no identificado"}
        avataUrl={
          user?.image_strapi?.url
            ? STRAPI_URL + user.image_strapi.url
            : user?.image_url || "/default-user.jpg"
        }
        onEdit={() => console.log("Editar perfil")}
      />
      {/* SavedProperties */}
      <SaverdProperties />
      {/* ContactHistory */}
      <ContactHistory />
    </DashboardLayout>
  );
};
