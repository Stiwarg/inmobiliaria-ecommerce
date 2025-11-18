export const PropertyFeatures = () => {
  return (
    <div className="flex items-center gap-6 mb-6 pb-6 border-b border-gray-300">
      <div className="flex items-center gap-2">
        <span className="material-symbols-outlined text-primary">bed</span>
        <span className="text-gray-600 font-medium">4 Habitaciones</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="material-symbols-outlined text-primary ">bathtub</span>
        <span className="text-gray-600 font-medium">3 Baños</span>
      </div>
      <div>
        <span className="material-symbols-outlined text-primary">
          square_foot
        </span>
        <span className="text-gray-600 font-medium">250 m²</span>
      </div>
    </div>
  );
};
