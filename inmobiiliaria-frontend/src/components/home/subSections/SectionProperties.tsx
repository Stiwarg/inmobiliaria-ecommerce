import { useEffect, useState } from "react";
import { PropertyCard } from "../sectionProperties/PropertyCard";
import {
  getFeaturedInfo,
  getFeaturedProperties,
  type FeaturedInfoResponse,
  type FeaturedPropertiesResponse,
} from "../../../api/get-featured-info";
import { IconFeaturedProperty } from "../../icons/icons";
import { Link } from "react-router-dom";
import { ROUTES } from "../../../routes/routes";

export const SectionPropeties = () => {
  const [featured, setFeatured] = useState<FeaturedPropertiesResponse[]>([]);
  const [info, setInfo] = useState<FeaturedInfoResponse>({
    title: "",
    nameSpan: "",
    subtitleInCaseThereAreNoProperties: "",
    descriptionIfThereAreNProperties: "",
  });

  useEffect(() => {
    const cached = localStorage.getItem("featured-cache");
    if (cached) {
      const { info, featured } = JSON.parse(cached);
      setInfo(info);
      setFeatured(featured);
    }

    async function fetchData() {
      const start = performance.now();
      try {
        const [infoData, propertiesData] = await Promise.all([
          getFeaturedInfo(),
          getFeaturedProperties(),
        ]);
        setInfo(infoData);
        setFeatured(propertiesData);
        localStorage.setItem(
          "featured-cache",
          JSON.stringify({
            info: infoData,
            featured: propertiesData,
          }),
        );
      } catch (error) {
        console.error("Error cargando datos:", error);
      } finally {
        const end = performance.now();
        console.log(
          `⏱️ Sección Featured cargó en ${(end - start).toFixed(2)}ms`,
        );
      }
    }

    // Si quiere solo se puede llamar la función fetchData();
    fetchData();
  }, []);
  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight text-center mb-12">
          {info.title}
        </h2>

        {featured.length === 0 ? (
          <div className="flex flex-col items-center text-center p-8 bg-surface-light rounded-lg">
            <IconFeaturedProperty />
            <h3 className="text-2xl font-bold mb-2">
              {info.subtitleInCaseThereAreNoProperties}
            </h3>
            <p className="font-body text-muted-light dark:text-muted-dark max-w-md mx-auto mb-6">
              {info.descriptionIfThereAreNProperties}
            </p>
            <button className="flex h-12 items-center justify-center rounded-lg px-6 bg-primary text-white text-base font-bold transition-colors hover:bg-primary/90">
              <span>{info.nameSpan}</span>
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {featured.map((item) => (
                <PropertyCard key={item.id} {...item} />
              ))}
            </div>
            <div className="mt-12 text-center">
              <Link to={ ROUTES.PUBLIC.FILTERS_PROPERTIES } className="inline-flex items-center justify-center h-12 px-8 font-bold text-white transition-colors rounded-lg bg-primary hover:bg-primary/90 cursor-pointer">
                Ver listado de todas las propiedades
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
};
