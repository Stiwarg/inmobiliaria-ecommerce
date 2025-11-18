const { VITE_STRAPI_HOST, VITE_STRAPI_TOKEN } = import.meta.env;

export const query = async (url: string) => {
  const res = await fetch(`${VITE_STRAPI_HOST}/api/${url}`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${VITE_STRAPI_TOKEN}`,
    },
  });

  if (!res.ok) {
    throw new Error(`Error ${res.status}: ${res.statusText}`);
  }
  return await res.json();
};
