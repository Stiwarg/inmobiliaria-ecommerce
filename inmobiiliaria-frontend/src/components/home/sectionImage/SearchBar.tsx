import { IconLocation } from "../../icons/icons";

interface SearchBarProps {
  icon?: React.ReactNode;
  onSearch?: (query: string) => void;
}

export const SearchBar = ({
  icon = <IconLocation />,
  onSearch,
}: SearchBarProps) => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Hablalo");
  };

  return (
    <div className="max-w-2xl mx-auto">
      <form
        className="flex w-full items-center rounded-lg bg-white/95 p-2 shadow-lg backdrop-blur-sm"
        onSubmit={handleSubmit}
      >
        <div className="flex shrink-0 pl-3">{icon}</div>
        <input
          type="text"
          className="w-full min-w-0 flex-1 resize-none appearance-none bg-transparent focus:outline-none focus:ring-0 border-none text-contrast-light placeholder:text-muted-light px-4 text-base"
          placeholder="Search by location, neighborhood, or address"
          name="search"
        />
        <button className="flex h-12 shrink-0 cursor-pointer items-center justify-center rounded-lg px-6 bg-primary text-white text-base font-bold transition-colors hover:bg-primary/90">
          <span>Search</span>
        </button>
      </form>
    </div>
  );
};
