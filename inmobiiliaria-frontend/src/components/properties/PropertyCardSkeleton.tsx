export const PropertyCardSkeleton = () => {
  return (
    <div className="bg-gray-100/50 rounded-xl overflow-hidden shadow-sm animate-pulse">
      <div className="w-full h-56 bg-border" />
      <div className="p-4 space-y-3">
        <div className="h-5 bg-border rounded w-3/4"></div>
        <div className="h-4 bg-border rounded w-1/2"></div>
        <div className="flex space-x-4 mt-2">
          <div className="h-4 w-10 bg-border rounded"></div>
          <div className="h-4 w-10 bg-border rounded"></div>
        </div>
        <div className="h-4 bg-border rounded w-2/3"></div>
        <div className="h-8 bg-border rounded w-full mt-3"></div>
      </div>
    </div>
  );
};
