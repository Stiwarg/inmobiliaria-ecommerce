import { InputCheckbox } from "../ui/InputCheckbox";
import { TableCellManagenement } from "../ui/Th";
import { OptionsPropertiesManagement } from "./OptionsPropertiesManagement";

export type TPropertyManagement = {
  id: string;
  title: string;
  user: string;
  status: "Approved" | "Pending" | "Reject";
  updatedAt: string;
};

type TPropertyRowProps = {
  propertyUser: TPropertyManagement;
};

export const RowPropertyManagement = ({ propertyUser }: TPropertyRowProps) => {
  const statusStyles = {
    Approved: "bg-green-300 text-green-800",
    Pending: "bg-yellow-600 text-yellow-300",
    Reject: "bg-red-800/60 text-red-600",
  } as const;

  return (
    <tr className="hover:bg-gray-50">
      <TableCellManagenement as="td" className="w-14">
        <InputCheckbox />
      </TableCellManagenement>
      <TableCellManagenement
        as="td"
        className="w-[300px] text-center font-normal"
      >
        {propertyUser.title}
      </TableCellManagenement>
      <TableCellManagenement
        as="td"
        className="w-[180px] text-gray-600 text-center font-normal"
      >
        {propertyUser.user}
      </TableCellManagenement>
      <TableCellManagenement as="td" className="w-40 text-center">
        <span
          className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${statusStyles[propertyUser.status]}`}
        >
          {propertyUser.status}
        </span>
      </TableCellManagenement>
      <TableCellManagenement as="td" className="w-48 text-gray-600">
        {propertyUser.updatedAt}
      </TableCellManagenement>
      <TableCellManagenement as="td" className="w-40">
        <OptionsPropertiesManagement />
      </TableCellManagenement>
    </tr>
  );
};
