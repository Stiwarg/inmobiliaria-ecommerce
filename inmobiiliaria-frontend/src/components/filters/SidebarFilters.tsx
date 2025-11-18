import { PriceRangeFilter } from "./PriceRangeFilter";
import { LocationFilter } from "./LocationFilter";
import { PropertyTypeFilter } from "./PropertyTypeFilter";
import { BedroomsFilter } from "./BedroomsFilter";
export const SidebarFilters = () => {
  return (
    <aside className="w-full lg:w-1/4 xl:w-1/5">
      <div className="sticky top-24 space-y-6">
        <h2 className="text-2xl font-bold">Filtros</h2>
        <div className="space-y-4">
          <PriceRangeFilter />
          <LocationFilter />
          <PropertyTypeFilter />
          <BedroomsFilter />
        </div>
      </div>
    </aside>
  );
};
