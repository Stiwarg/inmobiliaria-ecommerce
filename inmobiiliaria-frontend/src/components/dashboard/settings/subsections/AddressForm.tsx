import { FormInputContactAndAddress } from "../../../ui/TextInput";
import { SelectField, type SelectOption } from "../../../ui/SelectField";

const countryOptions: SelectOption[] = [
  { value: "USA", label: "United States" },
  { value: "CAN", label: "Canada" },
  { value: "MEX", label: "Mexico" },
  { value: "GBR", label: "United Kingdom" },
];

export const AddressForm = () => {
  return (
    <section className="border-t border-gray-200 pt-8">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Address</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2">
          <FormInputContactAndAddress
            id="street"
            label="Street"
            name="street"
            type="text"
            placeholder="e.g., 123 Main St"
          />
        </div>
        <div>
          <FormInputContactAndAddress
            id="city"
            label="City"
            name="city"
            type="text"
            placeholder="e.g., Miami"
          />
        </div>
        <div>
          <FormInputContactAndAddress
            id="state"
            label="State / Province"
            type="text"
            name="state"
            placeholder="e.g., Florida"
          />
        </div>

        <div>
          <FormInputContactAndAddress
            id="zip"
            label="Zip / Postal Code"
            type="text"
            name="zip"
            placeholder="e.g., 33101"
          />
        </div>

        <div>
          <SelectField
            id="country-select"
            label="Seleccione su País"
            options={countryOptions}
            placeholder="Seleccione un pais"
          />
        </div>
      </div>
    </section>
  );
};
