import { query } from "./strapi";

interface IClientCard {
  id: number;
  nameClient: string;
  testimonial: string;
  imageUser?: {
    url: string;
    formats?: {
      thumbnail?: { url: string };
    };
  };
}

export interface IHomeClientsSection {
  titleClient: string;
  subtitleIfThereAreNoClients: string;
  descriptionIfThereAreNoClients: string;
  clientCards: IClientCard[];
}

export const getClientInfo = async (): Promise<IHomeClientsSection> => {
  const response = await query(
    "home-clients-section?filters[is_featured][$eq]=true&populate[clientCards][populate]=imageUser",
  );

  const data = response.data as IHomeClientsSection;

  const clientCards: IClientCard[] = (data.clientCards ?? [])
    .slice(0, 3)
    .map((card) => ({
      id: card.id,
      nameClient: card.nameClient,
      testimonial: card.testimonial,
      imageUser: {
        url: import.meta.env.VITE_STRAPI_HOST + (card.imageUser?.url ?? ""),
      },
    }));

  return {
    titleClient: data.titleClient,
    subtitleIfThereAreNoClients: data.subtitleIfThereAreNoClients,
    descriptionIfThereAreNoClients: data.descriptionIfThereAreNoClients,
    clientCards,
  };
};
