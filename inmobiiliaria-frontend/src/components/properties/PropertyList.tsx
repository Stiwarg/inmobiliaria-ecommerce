import { PropertyCard, type IPropertyCardProps } from "./PropertyCard";
import { PropertyCardSkeleton } from "./PropertyCardSkeleton";

interface IPropertyListProps {
  properties: IPropertyCardProps[];
  isLoading?: boolean;
}

export const PropertyList = ({
  properties,
  isLoading = false,
}: IPropertyListProps) => {
  if (isLoading) {
    return (
      <div className="w-full lg:w-3/4 xl:w-4/5">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, index) => (
            <PropertyCardSkeleton key={index} />
          ))}
        </div>
      </div>
    );
  }

  if (!isLoading && properties.length === 0) {
    <div className="w-full lg:w-3/4 xl:w-4/5">
      <p className="text-center text-muted-light py-12">
        No se encontraron propiedades.
      </p>
    </div>;
  }

  return (
    <div className="w-full lg:w-3/4 xl:w-4/5">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {properties.map((property) => (
          <PropertyCard key={property.id} {...property} />
        ))}
      </div>
    </div>
  );
};
