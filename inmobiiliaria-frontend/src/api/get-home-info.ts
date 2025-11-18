import { query } from "./strapi";

interface HomeApiResponse {
  data: {
    title: string;
    subtitle: string;
    imageUrl: {
      url: string;
    };
  };
}

export const getHomeInfo = async () => {
  const response = await query("home?populate=imageUrl");

  const data = (response as HomeApiResponse).data;

  //console.log('Datos de home obtenidos:',res);
  return {
    title: data.title,
    subtitle: data.subtitle,
    imageUrl: import.meta.env.VITE_STRAPI_HOST + data.imageUrl.url,
  };
};
