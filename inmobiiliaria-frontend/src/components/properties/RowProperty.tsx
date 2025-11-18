import { OptionsPropertiesField } from "./OptionsPropertiesField";
export type TProperty = {
  id: string;
  title: string;
  status: "Publish" | "Pending" | "Draft";
  views: number;
  updatedAt: string;
};

type TPropertyRowProps = {
  property: TProperty;
};

export const RowProperty = ({ property }: TPropertyRowProps) => {
  const statusStyles = {
    Publish: "bg-green-300 text-green-800",
    Pending: "bg-yellow-600 text-yellow-300",
    Draft: "bg-gray-700/50 text-gray-100",
  } as const;

  return (
    <tr className="hover:bg-gray-50 transition-colors">
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
        {property.title}
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${statusStyles[property.status]}`}
        >
          {property.status}
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {property.views.toLocaleString()}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {property.updatedAt}
      </td>
      <OptionsPropertiesField />
    </tr>
  );
};
