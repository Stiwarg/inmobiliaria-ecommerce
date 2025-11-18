interface IPropertyGalleryProps {
  images: string[];
}

export const PropertyGallery = ({ images }: IPropertyGalleryProps) => {
  if (images.length === 0) return null;

  const [main, ...rest] = images;
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-8 rounded-xl overflow-hidden">
      <div className="col-span-2 row-span-2">
        <img
          src={main}
          alt="Main view"
          className="h-full w-full object-cover cursor-pointer hover:opacity-90 transition-colors"
        />
      </div>
      {rest.map((img, idx) => (
        <img
          src={img}
          key={idx}
          alt={`Property ${idx}`}
          className="h-full w-full object-cover cursor-pointer hover:opacity-90 transition-colors"
        />
      ))}
    </div>
  );
};
