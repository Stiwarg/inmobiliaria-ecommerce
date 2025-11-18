interface IOptionsPropertiesProps {
  p: string;
  id: string;
}
export const OptionsProperties = ({ id, p }: IOptionsPropertiesProps) => {
  return (
    <div
      className={`flex h-8 cursor-pointer shrink-0 items-center justify-center gap-x-2 px-4 rounded-full ${id === "all" ? "bg-primary/20 text-primary" : "bg-gray-300 hover:bg-gray-200 text-gray-700 transition-colors"}  `}
    >
      <p className="text-sm font-bold leading-normal">{p}</p>
    </div>
  );
};
