export const OptionsPropertiesField = () => {
  return (
    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
      <div className="flex items-center gap-4">
        <a href="" className="text-gray-400 hover:text-primary">
          <span className="material-symbols-outlined">visibility</span>
        </a>
        <a href="" className="text-gray-400 hover:text-primary">
          <span className="material-symbols-outlined">edit</span>
        </a>
        <a href="" className="text-gray-400 hover:text-red-500">
          <span className="material-symbols-outlined">delete</span>
        </a>
      </div>
    </td>
  );
};
