interface Props {
  userImage: string;
  onLogout: () => void;
}

export const UserMenu = ({ userImage, onLogout }: Props) => {
  return (
    <div className="relative group">
      <div className="w-10 h-10 rounded-full flex-shrink-0 relative overflow-hidden cursor-pointer">
        <img
          src={userImage}
          alt="User"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      </div>
      <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 hidden group-hover:block ring-1 ring-black/5">
        <a
          href="#"
          className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary/10 hover:text-primary"
        >
          My Dashboard
        </a>
        <button
          onClick={onLogout}
          className="block px-4 py-2 text-sm text-red-600 hover:bg-red-500/10"
        >
          Logout
        </button>
      </div>
    </div>
  );
};
