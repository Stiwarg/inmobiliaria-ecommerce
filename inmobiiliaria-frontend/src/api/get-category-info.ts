import { query } from "./strapi";

export interface ICategoryCard {
  id: number;
  titleCategory: string;
  imageCategory: string; // URL final lista para usar
}

export interface SectionCategoriesResponse {
  id: number;
  title: string;
  subtitleIfThereAreNoCategories: string;
  descriptionIfThereAreNoCategories: string;
  categoryCard: ICategoryCard[];
}

interface StrapiResponse {
  data: {
    id: number;
    title: string;
    subtitleIfThereAreNoCategories: string;
    descriptionIfThereAreNoCategories: string;
    categoryCard: Array<{
      id: number;
      titleCategory: string;
      imageCategory?: {
        url: string;
        formats?: {
          small?: { url: string };
        };
      };
    }>;
  } | null;
}

export const getCategoryInfo = async (): Promise<SectionCategoriesResponse> => {
  const response = await query(
    "home-browse-by-category-section?populate[categoryCard][populate]=imageCategory",
  );

  const data = (response as StrapiResponse).data;
  // Si por alguna razón el single type no está definido, devolvemos un fallback seguro
  if (!data) {
    return {
      id: 0,
      title: "",
      subtitleIfThereAreNoCategories: "",
      descriptionIfThereAreNoCategories: "",
      categoryCard: [],
    };
  }

  return {
    id: data.id,
    title: data.title,
    subtitleIfThereAreNoCategories: data.subtitleIfThereAreNoCategories ?? "",
    descriptionIfThereAreNoCategories:
      data.descriptionIfThereAreNoCategories ?? "",
    categoryCard: data.categoryCard.map((card) => ({
      id: card.id,
      titleCategory: card.titleCategory,
      imageCategory:
        import.meta.env.VITE_STRAPI_HOST +
        (card.imageCategory?.formats?.small?.url ?? ""),
    })),
  };
};
