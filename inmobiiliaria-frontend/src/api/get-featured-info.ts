import { query } from "./strapi";

export interface FeaturedPropertiesResponse {
  id: number;
  title: string;
  price: number;
  description?: string;
  image: string;
}

interface StrapiResponse {
  data: Array<{
    id: number;
    property_id: {
      title: string;
      price: number;
      description?: string;
      property_images?: Array<{
        image?: Array<{
          url: string;
        }>;
      }>;
    };
  }>;
}

export interface FeaturedInfoResponse {
  title: string;
  subtitleInCaseThereAreNoProperties: string;
  nameSpan: string;
  descriptionIfThereAreNProperties: string;
}

export const getFeaturedProperties = async (): Promise<
  FeaturedPropertiesResponse[]
> => {
  const response = await query(
    `listings?filters[status_listing][$eq]=active&filters[property_id][is_featured][$eq]=true&pagination[limit]=6&populate[property_id][fields][0]=title&populate[property_id][fields][1]=price&populate[property_id][fields][2]=address&populate[property_id][fields][3]=description&populate[property_id][populate][property_images][populate][image][fields][0]=url&populate[property_id][populate][property_images][populate][image][fields][1]=alternativeText`,
  );
  console.log("paso 1:", response);
  const data = (response as StrapiResponse).data;

  return data.map(({ id, property_id }) => ({
    id,
    title: property_id.title,
    description: property_id.description,
    price: property_id.price,
    image:
      import.meta.env.VITE_STRAPI_HOST +
      (property_id.property_images?.[0]?.image?.[0]?.url ?? ""),
  }));
};

export const getFeaturedInfo = async (): Promise<FeaturedInfoResponse> => {
  const response = await query("home-featured-section");

  const data = response.data as FeaturedInfoResponse;

  return {
    title: data.title,
    subtitleInCaseThereAreNoProperties: data.subtitleInCaseThereAreNoProperties,
    nameSpan: data.nameSpan,
    descriptionIfThereAreNProperties: data.descriptionIfThereAreNProperties,
  };
};
