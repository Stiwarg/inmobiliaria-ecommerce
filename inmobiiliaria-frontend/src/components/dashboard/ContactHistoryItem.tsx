export type PropsContactHistoryItem = {
  icon: string;
  title: string;
  date: string;
};

export const ContactHistoryItem = ({
  icon,
  title,
  date,
}: PropsContactHistoryItem) => {
  return (
    <div className="flex items-center gap-4 p-4 hover:bg-primary/5 transition-colors ">
      <div className="bg-primary/10 text-primary p-3 rounded-full">
        <span className="material-symbols-outlined">{icon}</span>
      </div>
      <div className="flex-grow">
        <p className="font-medium text-gray-800">{title}</p>
        <p className="text-sm text-gray-500">{date}</p>
      </div>
      <span className="material-symbols-outlined text-gray-400">
        chevron_right
      </span>
    </div>
  );
};
