import { PropertyFeatures } from "./PropertyFeatures";
import { PropertyDescription } from "./PropertyDescription";
import { PropertyLocation } from "./PropertyLocation";
export const PropertyInfo = () => {
  return (
    <div className="bg-surface-light p-6 rounded-xl border border-border">
      <h1 className="text-3xl font-bold text-primary mb-2">
        Casa moderna con vistas al mar
      </h1>
      <p className="text-gray-600 text-md mb-4">
        Calle del Mar, 123, Ciudad Costera
      </p>

      <PropertyFeatures />
      <PropertyDescription />
      <PropertyLocation />
    </div>
  );
};
