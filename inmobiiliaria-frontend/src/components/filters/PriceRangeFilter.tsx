export const PriceRangeFilter = () => (
  <div>
    <label
      htmlFor="price"
      className="block text-sm font-medium text-muted-light"
    >
      Rango de precios
    </label>
    <input
      type="range"
      className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer accent-primary"
      id="price"
      max="2000000"
      min="0"
      name="price"
    />
    <div className="flex justify-between text-sm text-muted-light mt-1">
      <span>$0</span>
      <span>$2,000,000+</span>
    </div>
  </div>
);
