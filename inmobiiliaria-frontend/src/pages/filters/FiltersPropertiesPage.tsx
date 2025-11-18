import { useEffect, useState } from "react";
import { SidebarFilters } from "../../components/filters/SidebarFilters";
import { PropertyList } from "../../components/properties/PropertyList";
export const FiltersPropertiesPage = () => {
  const [properties, setProperties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    // Simula carga desde API
    setTimeout(() => {
      setProperties([
        {
          id: "1",
          title: "Apartamento Moderno en el Centro",
          price: "$450,000",
          imageUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBV-XByhMqXA8Wc9IGX4LvLh3OtErskXI9UimhjOIvBQf3GFDV5iTDTAozI7KX-yPTG4N3bMWwSdxTutXJoEfzJzUVOqvqC5sfSI8EcICAGvl1MWKYRqxilu_54S4hFpg2tI0PHKggpM6RTFL5XehJNBHd4-2cBUxbXfD3hglw3EG2NGShLkuM4C7U0n4PDdWATWXiJP7QHoOl5RAF5N8K1D4xfJX8r2BlilNAtZzk5Vu-MiCWOry5t8DWxJ3tEtzPZiPQBWGTs_23l",
          location: "Sunnyvale, CA",
          bedrooms: 2,
          bathrooms: 2,
          status: "EN VENTA",
        },
      ]);
      setLoading(false);
    }, 1500);
  }, []);

  return (
    <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow">
      <div className="flex flex-col lg:flex-row gap-8">
        <SidebarFilters />
        <PropertyList properties={properties} isLoading={loading} />
      </div>
    </main>
  );
};
