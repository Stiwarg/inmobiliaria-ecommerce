import type { ICategoryCard } from "../../../api/get-category-info";

export const CategoryCard = ({
  titleCategory,
  imageCategory,
}: ICategoryCard) => {
  return (
    <div className="relative rounded-lg overflow-hidden group">
      {/* Fondo imagen */}
      <div className="relative min-h-[300px] w-full">
        <img
          src={imageCategory}
          alt={titleCategory}
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
        {/* Capa negra */}
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors z-10"></div>
        {/* Texto */}
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <p className="text-white text-3xl font-bold">{titleCategory}</p>
        </div>
      </div>
    </div>
  );
};
