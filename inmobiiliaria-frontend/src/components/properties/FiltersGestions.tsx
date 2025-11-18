export interface IFiltersGestions {
  paragraph: string;
}
export const FiltersGestions = ({ paragraph }: IFiltersGestions) => {
  return (
    <button className="flex h-10 w-full items-center justify-between gap-x-2 rounded-lg bg-gray-300 px-3">
      <p className="text-black text-sm font-medium leading-normal">
        {paragraph}
      </p>
      <span className="material-symbols-outlined text-black text-xl">
        expand_more
      </span>
    </button>
  );
};
