type ProfilePhotoProps = {
  photoUrl?: string;
  alt: string;
};

export const ProfilePhoto = ({ photoUrl, alt }: ProfilePhotoProps) => {
  return (
    <div>
      <h2 className="text-xl font-bold text-gray-900 mb-4">Profile Photo</h2>
      <div className="flex items-center gap-6">
        <div className="w-24 h-24 rounded-full flex-shrink-0 relative overflow-hidden">
          <img
            src={photoUrl}
            alt={alt}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        </div>

        {/* Esto es el primer boton que se muestra antes de cambiar de foto  */}
        {/*<div>
                    <button className="bg-primary/10 text-primary px-4 py-2 rounded-lg text-sm font-semibold hover:bg-primary/20 transition-colors" type="button">
                        Change Photo
                    </button>
                    <p className="text-xs text-gray-500 mt-2">JPG, GIF or PNG. 1MB max.</p>
                </div>*/}

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <label
            htmlFor="upload-photo"
            className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-base">upload</span>
            Upload New Photo
          </label>
          <input type="file" className="hidden" id="upload-photo" />
          <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-red-500 transition-colors">
            <span className="material-symbols-outlined text-base">delete</span>
            Delete Photo
          </button>
        </div>
      </div>
    </div>
  );
};
