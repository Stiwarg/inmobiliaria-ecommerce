export const BedroomsFilter = () => (
  <div>
    <label
      htmlFor="bedrooms"
      className="block text-sm font-medium text-muted-light"
    >
      Habitaciones
    </label>
    <div className="flex space-x-2 mt-1">
      <button className="flex-1 py-2 text-sm border border-border rounded-lg bg-primary text-white">
        Cualquiera
      </button>
      <button className="flex-1 py-2 text-sm border border-border rounded-lg hover:bg-gray-100/15 bg-gray-200">
        1
      </button>
      <button className="flex-1 py-2 text-sm border border-border rounded-lg hover:bg-gray-100/15 bg-gray-200">
        2
      </button>
      <button className="flex-1 py-2 text-sm border border-border rounded-lg hover:bg-gray-100/15 bg-gray-200">
        3
      </button>
      <button className="flex-1 py-2 text-sm border border-border rounded-lg hover:bg-gray-100/15 bg-gray-200">
        4+
      </button>
    </div>
  </div>
);
