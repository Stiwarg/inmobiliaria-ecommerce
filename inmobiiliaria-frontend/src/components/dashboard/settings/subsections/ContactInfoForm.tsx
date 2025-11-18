import { FormInputContactAndAddress } from "../../../ui/TextInput";
export const ContactInfoForm = () => {
  return (
    <section className="border-t border-gray-200 pt-8">
      <h2 className="text-xl font-bold text-gray-900 mb-4">
        Contact Information
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormInputContactAndAddress
          id="first-name"
          label="First Name"
          type="text"
          defaultValue="Sophia"
        />
        <FormInputContactAndAddress
          id="last-name"
          label="Last Name"
          type="text"
          defaultValue="Carter"
        />
      </div>

      <div className="mt-6">
        <FormInputContactAndAddress
          id="email"
          label="Email Address"
          type="email"
          defaultValue="sophia.carter@email.com"
        />
      </div>

      <div className="mt-6">
        <FormInputContactAndAddress
          id="phone"
          label="Phone Number"
          type="tel"
          defaultValue="+1 (555) 123-4567"
        />
      </div>
    </section>
  );
};
