interface ProfileCardProps {
  name: string;
  email: string;
  avataUrl: string;
  onEdit?: () => void;
}

export const ProfileCard = ({
  name,
  email,
  avataUrl,
  onEdit,
}: ProfileCardProps) => {
  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Profile</h2>
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="w-24 h-24 rounded-full flex-shrink-0 relative overflow-hidden">
            <img
              src={avataUrl}
              alt={`${name} avatar`}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          </div>
          <div className="text-center sm:text-left">
            <p className="text-xl font-bold text-gray-900">{name}</p>
            <p className="text-sm text-gray-500">{email}</p>
            <button
              onClick={onEdit}
              className="mt-4 bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-primary/90 transition-colors cursor-pointer"
            >
              Edit Profile
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
