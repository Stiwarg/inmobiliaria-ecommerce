export const LocationFilter = () => (
  <div>
    <label
      htmlFor="location"
      className="block text-sm font-medium text-muted-light"
    >
      Ubicación
    </label>
    <div className="relative">
      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-muted-light">
        location_on
      </span>
      <input
        type="text"
        placeholder="Ciudad, barrio..."
        id="location"
        className="w-full pl-10 pr-4 py-2 rounded-lg border-2 border-border bg-background-light focus:ring-primary focus:border-primary focus:z-10 focus:outline-none"
      />
    </div>
  </div>
);
