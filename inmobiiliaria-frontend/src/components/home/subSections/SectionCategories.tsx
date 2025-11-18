import { useEffect, useState } from "react";
import { IconBrowseCategory } from "../../icons/icons";
import { CategoryCard } from "../sectionCategory/CategoryCard";
import {
  getCategoryInfo,
  type SectionCategoriesResponse,
} from "../../../api/get-category-info";

export const SectionCategoies = () => {
  const [categories, setCategories] = useState<SectionCategoriesResponse>({
    title: "",
    descriptionIfThereAreNoCategories: "",
    subtitleIfThereAreNoCategories: "",
    categoryCard: [],
    id: 0,
  });

  useEffect(() => {
    const cached = localStorage.getItem("category-cache");
    if (cached) {
      const { categories } = JSON.parse(cached);
      setCategories(categories);
    }

    async function fetchData() {
      const start = performance.now();
      try {
        const data = await getCategoryInfo();
        setCategories(data);
        localStorage.setItem(
          "category-cache",
          JSON.stringify({
            categories: data,
          }),
        );
      } catch (error) {
        console.error("Error cargando datos:", error);
      } finally {
        const end = performance.now();
        console.log(
          `⏱️ Sección Categories cargó en ${(end - start).toFixed(2)}ms`,
        );
      }
    }

    fetchData();
  }, []);
  return (
    <section className="py-16 sm:py-24 bg-surface-light">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight text-center mb-12">
          {categories.title}
        </h2>
        {categories.categoryCard.length === 0 ? (
          <div className="flex flex-col items-center text-center p-8 bg-background-light rounded-lg">
            <IconBrowseCategory />
            <h3 className="text-2xl font-bold mb-2">
              {categories.subtitleIfThereAreNoCategories}
            </h3>
            <p className="font-family-body text-muted-light2 max-w-md mx-auto">
              {categories.descriptionIfThereAreNoCategories}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {categories.categoryCard.map((category) => (
              <CategoryCard key={category.titleCategory} {...category} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
