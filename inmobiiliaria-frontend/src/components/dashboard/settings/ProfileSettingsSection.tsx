import { IconButton } from "../../ui/IconButton";
import { ContactInfoForm } from "./subsections/ContactInfoForm";
import { ProfilePhoto } from "./subsections/ProfilePhoto";
import { AddressForm } from "./subsections/AddressForm";
import { FormActions } from "./subsections/FormActions";
export const ProfileSettingsSection = () => {
  return (
    <div className="lg:col-span-3">
      <section>
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Personal Information
            </h1>
            <p className="text-gray-500">
              Update your personal details, profile picture, and account
              settings here.
            </p>
          </div>
          <IconButton
            icon={<span className="material-symbols-outlined">Close</span>}
            className="hidden lg:flex"
            aria-label="Cerrar"
          />
        </div>

        <div className="bg-white p-8 rounded-xl shadow-sm">
          <form className="space-y-8">
            <ProfilePhoto
              photoUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuBnpoIbg_RXC-lhGvbigFPeSJW72lb2Qq5EFk3r_oEFy8Y-eSQ_cqGfnepwgnT8ytg0Syh5RhTKTjWpCfhE8Z7YmIwqwZ9N4PH0OGnIqhNg6bJSguXl1C1xdCQZ4jLcgf1O0n1HbCol1f-_VXlvipLTPqvE5XmDLL6rdM1cYAqz5hdgFQ0WstuyWk3GpW7AEOcMJsTeNYpBmKNtRhMU4DHAKzsSoiQ7PBSiF7lHVf3OgZ0nM6-Vpa0fVtRqC-Xsy_x4g-1Hwd4E709l"
              alt="Foto de Amaranta"
            />
            <ContactInfoForm />
            <AddressForm />
            <FormActions />
          </form>
        </div>
      </section>
    </div>
  );
};
