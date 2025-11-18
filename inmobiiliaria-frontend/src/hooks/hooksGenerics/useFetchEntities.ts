import { useEffect, useState } from "react";

export function useFetchEntities<T>(
  fetchFunction: () => Promise<T[]>,
  entityName: string = "entidades",
) {
  const [items, setItems] = useState<T[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    async function fetchData() {
      try {
        setLoading(true);
        const data = await fetchFunction();
        console.log(`✅ ${entityName} cargadas:`, data);
        if (isMounted) setItems(data);
      } catch (err) {
        console.error(`Error cargando ${entityName}:`, err);
        if (isMounted) setError(`Error al cargar ${entityName}`);
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    fetchData();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleSelect = (value: number) => {
    setSelectedId(value);
  };

  useEffect(() => {
    if (selectedId) {
      console.log(`📌 ${entityName} seleccionada:`, selectedId);
    }
  }, [selectedId, entityName]);

  return { items, loading, error, selectedId, handleSelect };
}
