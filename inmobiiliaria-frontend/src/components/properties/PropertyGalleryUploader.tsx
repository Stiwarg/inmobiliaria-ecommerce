import { DetailProperty } from "../ui/DetailProperty";
export const PropertyGalleryUploader = () => {
  return (
    <section className="bg-white rounded-lg shadow-sm border border-surface-light p-6">
      <h2 className="text-xl font-bold leading-tight tracking-[-0.015em] mb-6">
        Galería de Imágenes
      </h2>
      <div className="flex flex-col gap-6">
        <div className="relative flex flex-col items-center justify-center w-full p-9 border-2 border-dashed border-border rounded-lg bg-background-light hover:border-primary transition-colors">
          <span className="material-symbols-outlined text-4xl text-muted-light2">
            upload_file
          </span>
          <p className="mt-2 text-sm text-gray-700">
            <span className="font-semibold text-primary">
              Haz clic para subir
            </span>{" "}
            o arrastra y suelta
          </p>
          <p className="text-xs text-muted-light2/80">
            SVG, PNG, JPG or GIF (MAX. 800x400px)
          </p>
          <input
            type="file"
            className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer"
          />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          <div className="relative group aspect-square">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHNICqeKqiIAkQb6reHPPpcG5kA6RIBM7Fb_0Ud4_qIuIy7zdKIueo-1yGAziFLmgqYBWah2UI93s8n5jh1dK8UF-aoYtdu3eFwrha4FvvKP9yOc4zUvfk5oanIS3UhisJF9rfi3QMVasAN_-CsoavTD4wox247KGOrejgB03QQZWVUKkmFNiSWCM3pIsnM7Jz7JUnLreS9M1KFKhK1K2i44iQYHJzFffx8AoAFZiL2UbwdPsxm47y31p_UZo0WevbFIMhc4R1W3aS"
              alt="preview"
              className="w-full h-full object-cover rounded-lg"
            />
            <button className="absolute top-1 right-1 size-6 bg-black/50 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="material-symbols-outlined text-sm">close</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
