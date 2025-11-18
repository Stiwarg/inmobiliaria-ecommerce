export type PropsPropertyCard = {
  title: string;
  subtitle: string;
  price: string;
  status: "FOR SALE" | "FOR RENT";
  image: string;
};

export const SavedPropertyCard = ({
  title,
  subtitle,
  price,
  status,
  image,
}: PropsPropertyCard) => {
  return (
    <div className="bg-white w-full rounded-lg shadow-sm overflow-hidden group">
      <div className="relative">
        <div className="w-full h-48 relative overflow-hidden">
          <img
            src={image}
            alt="Imagen de propiedad"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        </div>
        <div className="absolute top-2 right-2 bg-primary/20 text-primary px-2 py-1 rounded text-xs font-bold">
          {status}
        </div>
      </div>

      <div className="p-4">
        <p className="font-bold text-lg text-gray-900">{title}</p>
        <p className="text-sm text-gray-500">{subtitle}</p>
        <p className="text-lg font-bold text-primary mt-2">{price}</p>
      </div>
    </div>
  );
};
