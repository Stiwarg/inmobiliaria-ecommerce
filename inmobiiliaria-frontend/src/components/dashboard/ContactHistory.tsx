import {
  ContactHistoryItem,
  type PropsContactHistoryItem,
} from "./ContactHistoryItem";

const contactsHistory: PropsContactHistoryItem[] = [
  {
    icon: "real_estate_agent",
    title: "Contacted Agent for Downtown Apartment",
    date: "2023-08-15",
  },
  {
    icon: "other_houses",
    title: "Inquired about Suburbia House",
    date: "2023-07-22",
  },
];

export const ContactHistory = () => {
  return (
    <section>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact History</h2>
      <div className="bg-white rounded-lg shadow-sm divide-y divide-gray-200">
        {contactsHistory.map((contact, i) => (
          <ContactHistoryItem key={i} {...contact} />
        ))}
      </div>
    </section>
  );
};
