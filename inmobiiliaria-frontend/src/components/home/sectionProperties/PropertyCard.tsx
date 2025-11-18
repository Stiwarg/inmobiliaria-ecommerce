import { Link } from "react-router-dom";
import { ROUTES } from "../../../routes/routes";

export interface PropertyCardProps {
  image: string;
  title: string;
  description?: string;
  price: number;
}

export const PropertyCard = ({
  image,
  title,
  description,
  price,
}: PropertyCardProps) => {
  return (
    <Link to={ ROUTES.PUBLIC.DETAILS_PROPERTY }>
      <div className="flex flex-col gap-4 rounded-lg overflow-hidden bg-surface-light shadow-sm transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-lg cursor-pointer">
        <div className="w-full aspect-video relative">
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        </div>
        <div className="p-5">
          <p className="font-bold text-lg">{title}</p>
          <p className="font-family-body text-muted-light">{description}</p>
          <p className="text-primary font-bold text-xl mt-2">{price}</p>
        </div>
      </div>
    </Link>
  );
};
