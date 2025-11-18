export const Pagination = () => {
  return (
    <div className="flex items-center justify-between mt-6">
      <button className="flex items-center justify-center gap-2 text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded-lg px-4 h-9 hover:bg-gray-200 transition-colors disabled:cursor-not-allowed">
        <span className="material-symbols-outlined text-base">arrow_back</span>
        Anterior
      </button>
      <div className="hidden md:flex items-center gap-2">
        <a
          href="#"
          className="flex items-center justify-center w-9 h-9 text-sm font-medium text-white rounded-lg transition-colors bg-primary"
        >
          1
        </a>
        <a
          href="#"
          className="flex items-center justify-center w-9 h-9 text-sm font-medium text-gray-600 hover:bg-gray-300 rounded-lg transition-colors"
        >
          2
        </a>
        <a
          href="#"
          className="flex items-center justify-center w-9 h-9 text-sm font-medium text-gray-600 hover:bg-gray-300 rounded-lg transition-colors"
        >
          3
        </a>
        <span className="text-gray-500">...</span>
        <a
          href="#"
          className="flex items-center justify-center w-9 h-9 text-sm font-medium text-gray-600 hover:bg-gray-300 rounded-lg transition-colors"
        >
          10
        </a>
      </div>
      <button className="flex items-center justify-center gap-2 text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded-lg px-4 h-9 hover:bg-gray-200 transition-colors disabled:cursor-not-allowed">
        Siguiente
        <span className="material-symbols-outlined text-base">
          arrow_forward
        </span>
      </button>
    </div>
  );
};
