export const ActionSidebar = () => {
  return (
    <aside className="lg:col-span-1">
      <div className="sticky top-28 flex flex-col gap-4 p-6 bg-white rounded-lg shadow-sm border border-border">
        <h3 className="text-lg font-bold">Acciones</h3>
        <div className="w-full h-1 bg-gray-200 rounded-full">
          <div className="w-3/4 h-1 bg-primary rounded-full"></div>
        </div>
        <p className="text-sm text-muted-light2">75% Completado</p>
        <div className="flex flex-col gap-3 mt-2">
          <button className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-primary hover:bg-primary/90 text-white text-base font-bold leading-normal tracking-[0.015em] transition-colors">
            <span>Publicar Propiedad</span>
          </button>
          <button className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-gray-200 text-surface-dark text-base font-bold leading-normal tracking-[0.015em] transition-colors hover:bg-gray-300">
            <span>Guardar Borrador</span>
          </button>
        </div>
      </div>
    </aside>
  );
};
