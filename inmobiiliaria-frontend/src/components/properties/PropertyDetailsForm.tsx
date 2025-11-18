import { DetailProperty } from "../ui/DetailProperty";
export const PropertyDetailsForm = () => {
  return (
    <section className="bg-white rounded-lg shadow-sm border border-surface-light p-6">
      <h2 className="text-xl font-bold leading-tight tracking-[-0.015em] mb-6">
        Detalles de la propiedad
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <DetailProperty
          id=""
          label="Precio ($)"
          placeholder="350,000"
          type="number"
        />
        <DetailProperty
          id=""
          label="Habitaciones"
          placeholder="3"
          type="number"
        />
        <DetailProperty id="" label="Baños" placeholder="2" type="number" />
        <DetailProperty
          id=""
          label="Superficie (m²)"
          placeholder="120"
          type="number"
        />
      </div>
    </section>
  );
};
