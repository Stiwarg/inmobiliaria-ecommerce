import { propertyOptions } from "../properties/PropertyBasicInfoForm";
import { SelectField } from "../ui/SelectField";

export const PropertyTypeFilter = () => (
  <div>
    <label
      htmlFor="property-type"
      className="block text-sm font-medium text-muted-light"
    >
      Tipo de inmueble
    </label>
    <SelectField
      id="select-property"
      label=""
      className="pl-3 pr-10 py-2 text-base sm:text-sm border-2"
      options={[{ value: "all", label: "Todos" }, ...propertyOptions]}
      placeholder="Seleccione una propiedad"
    />
  </div>
);
