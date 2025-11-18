import { FormTexTarea } from "../ui/TexTarea";
import { FormInputContactAndAddress } from "../ui/TextInput";
import { SelectField, type SelectOption } from "../ui/SelectField";
import { RadioInputOption } from "../ui/RadioInputOption";
// Información Básica

export const propertyOptions: SelectOption[] = [
  { value: "House", label: "Apartamento" },
  { value: "Apartment", label: "Casa" },
  { value: "Commercial_Premises", label: "Chalet" },
  { value: "Villa", label: "Local Comercial" },
];

export const PropertyBasicInfoForm = () => {
  return (
    <section className="bg-white rounded-lg shadow-sm border border-surface-light p-6">
      <h2 className="text-xl font-bold leading-tight tracking-[-0.015em] mb-6">
        Información Básica
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2">
          <FormInputContactAndAddress
            id="add-title"
            type="text"
            label="Título del Anuncio"
            placeholder="Ej: Increíble apartamento con vistas al mar"
          />
        </div>
        <div className="md:col-span-2">
          <FormTexTarea
            id="add-description"
            label="Descripción Detallada"
            placeholder="Describe las características principales, ventajas y detalles únicos de tu propiedad..."
          />
        </div>
        <div>
          <SelectField
            id="select-property"
            label="Tipo de Propiedad"
            options={propertyOptions}
            placeholder="Seleccione una propiedad"
          />
        </div>
        <div>
          <p className="text-sm font-medium leading-normal pb-2">Estado</p>
          <div className="flex gap-4">
            <RadioInputOption
              id="add-status"
              label="En Venta"
              name="status"
              value="sale"
            />
            <RadioInputOption
              id="add-status"
              label="En Arriendo"
              name="status"
              value="rent"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
