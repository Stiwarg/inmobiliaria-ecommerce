import type React from "react";

interface HeroImageProps {
  imageUrl: string;
  children: React.ReactNode;
}

export const HeroImage = ({ imageUrl, children }: HeroImageProps) => {
  return (
    <section className="relative">
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-black/10"></div>
      <div className="relative min-h-[600px] flex items-end">
        <img
          src={imageUrl}
          alt="Imagen de propiedad"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {children}
      </div>
    </section>
  );
};
