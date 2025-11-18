export interface ClientCardProps {
  nameClient: string;
  imageUser?: {
    url: string;
    formats?: {
      thumbnail?: { url: string };
    };
  };
  testimonial: string;
  className?: string;
}

export const ClientCard = ({
  nameClient,
  imageUser,
  testimonial,
  className = "",
}: ClientCardProps) => {
  return (
    <div className="flex flex-col items-center text-center p-6 bg-surface-light rounded-lg">
      <img
        src={imageUser?.url}
        alt={nameClient}
        loading="lazy"
        className="w-24 h-24 rounded-full object-cover mb-4"
      />
      <p className="font-bold text-lg">{nameClient}</p>
      <p className="font-body text-muted-light mt-2">"{testimonial}"</p>
    </div>
  );
};

//https://lh3.googleusercontent.com/aida-public/AB6AXuDpoP1jPm2cQe0gplY-wvTHppAWQJUpr5gJ87sH4H0vEp5RklYmOYAWH5Wqwg5X8X3LCqLSOV5ElQT6G6EpAX-67KM_YS9hPTGd2NcmYXUsYYNApNr08sXe2zmH3awBx3yMllrrY4Fc4cNuoML0fU4piefJ2lSXGDrpiJS9mXwlRwbzs5587JKcOQJk5s8J7sHPJgoqW8dTToO0mmmr5DmE-mCWL80ptUW9-xkXcDswIp44hJUu9fez_o_dSaR5-vrQgOcee-2dM0KD
// Sarah Miller
//I found my dream home through Urban Nest. The process was smooth and the team was incredibly helpful.
