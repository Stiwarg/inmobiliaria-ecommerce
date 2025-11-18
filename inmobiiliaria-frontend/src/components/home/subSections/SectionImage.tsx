import { useEffect, useState } from "react";
import { getHomeInfo } from "../../../api/get-home-info";
import { HeroImage } from "../sectionImage/HeroImage";
import { HeroText } from "../sectionImage/HeroText";
import { SearchBar } from "../sectionImage/SearchBar";
interface SectionImageProps {
  //title?: string;
  //subtitle?: string;
  //imageUrl?: string;
  onSearch?: (query: string) => void;
}

export const SectionImage = ({
  //title = '',
  //subtitle = "",
  //imageUrl = "",
  onSearch,
}: SectionImageProps) => {
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        const { title, subtitle, imageUrl } = await getHomeInfo();
        //console.log('Esa es la respuesta:', data );
        setTitle(title);
        setSubtitle(subtitle);
        setImageUrl(imageUrl);
      } catch (error) {
        console.error("Error cargando posts:", error);
      }
    }

    fetchData();
  }, []);

  if (!imageUrl) return null;

  return (
    <HeroImage imageUrl={imageUrl}>
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 pb-20 text-white text-center">
        <HeroText title={title} subtitle={subtitle} />
        <SearchBar onSearch={onSearch} />
      </div>
    </HeroImage>
  );
};
