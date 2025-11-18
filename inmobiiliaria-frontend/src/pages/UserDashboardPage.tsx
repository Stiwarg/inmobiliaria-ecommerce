import { ProfileSettingsSection } from "../components/dashboard/settings/ProfileSettingsSection";
import { DashboardLayout } from "../components/layouts/DashboardLayout";
export const UserDashboardPage = () => {
  return (
    <DashboardLayout>
      <ProfileSettingsSection />
    </DashboardLayout>
  );
};
