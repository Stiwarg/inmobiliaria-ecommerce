export interface IPropertyCardProps {
  id: string;
  title: string;
  price: string;
  imageUrl: string;
  location: string;
  bedrooms: number;
  bathrooms: number;
  status: "EN VENTA" | "EN ALQUILER";
}

export const PropertyCard = ({
  title,
  price,
  imageUrl,
  location,
  bedrooms,
  bathrooms,
  status,
}: IPropertyCardProps) => {
  const statusColor = status === "EN VENTA" ? "bg-secondary" : "bg-primary";
  return (
    <div className="bg-gray-100/50  rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 group">
      <div className="relative">
        <img src={imageUrl} alt={title} className="w-full h-56 object-cover" />
        <div
          className={`absolute top-2 right-2 ${statusColor} text-white text-xs font-bold px-2 py-1 rounded-full`}
        >
          {status}
        </div>
        <div className="p-4 space-y-3">
          <h3 className="text-lg font-bold text-shadow-foreground truncate">
            {title}
          </h3>
          <p className="text-primary font-semibold text-xl">{price}</p>
          <div className="flex items-center text-muted-light text-sm space-x-4">
            <div className="flex items-center space-x-1">
              <span className="material-symbols-outlined text-base">bed</span>
              <span>{bedrooms} habs</span>
            </div>
            <div className="flex items-center space-x-1">
              <span className="material-symbols-outlined text-base">
                bathtub
              </span>
              <span>{bathrooms} baños</span>
            </div>
          </div>
          <p className="text-sm text-muted-light">
            <span className="material-symbols-outlined text-base align-middle">
              location_on
            </span>{" "}
            {location}
          </p>
          <button className="w-full mt-2 px-4 py-2 text-sm font-medium rounded-lg text-white bg-primary hover:bg-primary/90 transition-colors">
            Ver más
          </button>
        </div>
      </div>
    </div>
  );
};
