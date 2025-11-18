import { SectionCategoies } from "./subSections/SectionCategories";
import { SectionImage } from "./subSections/SectionImage";
import { SectionPropeties } from "./subSections/SectionProperties";
import { SectionClients } from "./subSections/SectionClients";

export const MainPrimary = () => {
  return (
    <main className="flex-1">
      <SectionImage />
      <SectionPropeties />
      <SectionCategoies />
      <SectionClients />
    </main>
  );
};
