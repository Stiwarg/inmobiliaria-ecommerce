export const OptionsPropertiesManagement = () => {
  return (
    <div className="flex items-center gap-2">
      <button className="p-1.5 rounded-lg hover:bg-gray-200">
        <span className="material-symbols-outlined text-lg">edit</span>
      </button>
      <button className="p-1.5 rounded-lg hover:bg-gray-200">
        <span className="material-symbols-outlined text-lg text-red-500">
          delete
        </span>
      </button>
      <button className="p-1.5 rounded-lg hover:bg-gray-200">
        <span className="material-symbols-outlined text-lg">mail</span>
      </button>
      <button className="p-1.5 rounded-lg hover:bg-gray-200">
        <span className="material-symbols-outlined text-lg">more_vert</span>
      </button>
    </div>
  );
};
