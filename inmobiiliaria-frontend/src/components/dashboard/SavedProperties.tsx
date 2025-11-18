import { SavedPropertyCard, type PropsPropertyCard } from "./SavedPropertyCard";

const savedProperties: PropsPropertyCard[] = [
  {
    title: "Modern Apartment in Downtown",
    subtitle: "2 beds · 2 baths · 1,200 sq ft",
    price: "$550,000",
    status: "FOR SALE",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDpkwgeDj1veELiSNgeT0YR5NXuWBQsgBl5icwJaqwU7_qfcGSd7_OIxXF6Hu3AnmUBzXC6chwpSUkWvUYsZ3UT0K6-n3V0YtOSwkf7n6fFJxDIwAB-AQjUI3MfAenFiT3uILM4ZpT-XhaF9wJoAkacQUdTK_35LiY6FJWW_Fm_nC_akIXN4h5DmJDjMub0EvYYOD5aQtodJUk5q1VkPnbai5HTmsUZcMA6ls18rQNTJBhPIINT5u7FBJTzL0zUOnwiF20R8hnWlzMF",
  },
  {
    title: "Cozy House in Suburbia",
    subtitle: "3 beds · 2 baths · 1,800 sq ft",
    price: "$2,800 / month",
    status: "FOR RENT",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDW-JtHLCLzRqFvt_EQrE5MjucumdjQ4A4GuvjUOhyr--mmhAykQ97EB0_J0SHX9kynNgI-hsyCuGbZQRyElJB6MRbEbeKNCbqhsHMITYOxeYpzro9Yop-7aFyn8OQ7nSownZE5fsBSBYZnVWht-CKv1iRZLzZna8iDzJp5sZ-kPea2NuTbUDRyHa6oR_bX3-a4tiAQmgMe9yrwqAvBEAreF49E_rhfGnTJ851MIAITn-2283_IC7qh7Z08mhEq3YHA3NfpEhzqF_eo",
  },
];

export const SaverdProperties = () => {
  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Saved Properties
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {savedProperties.map((property, i) => (
          <SavedPropertyCard key={i} {...property} />
        ))}
      </div>
    </section>
  );
};
