import { DashboardLayout } from "../../components/layouts/DashboardLayout";
import { PropertyBasicInfoForm } from "../../components/properties/PropertyBasicInfoForm";
import { PropertyDetailsForm } from "../../components/properties/PropertyDetailsForm";
import { PropertyGalleryUploader } from "../../components/properties/PropertyGalleryUploader";
import { PropertyLocationForm } from "../../components/properties/PropertyLocationForm";
import { ActionSidebar } from "../../components/properties/ActionsSidebar";

export const NewPropertyPage = () => {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-5">
        <div className="flex flex-wrap justify-between gap-5 items-start">
          <div className="flex flex-col gap-2">
            <h1 className="text-4xl font-black leading-tight tracking-[-0.033em]">
              Añadir Nueva Propiedad
            </h1>
            <p className="text-muted-light2 text-base font-normal leading-normal">
              Completa la información a continuación para publicar tu propiedad
              en nuestro portal.
            </p>
          </div>
        </div>
        <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 flex flex-col gap-8">
            <PropertyBasicInfoForm />
            <PropertyDetailsForm />
            <PropertyLocationForm />
            <PropertyGalleryUploader />
          </div>
          <ActionSidebar />
        </div>
      </div>
    </DashboardLayout>
  );
};
