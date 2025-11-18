import { DashboardLayout } from "../../components/layouts/DashboardLayout";
import type { TProperty } from "../../components/properties/RowProperty";
import { OptionsProperties } from "../../components/ui/OptionsProperties";
import { Th } from "../../components/ui/Th";
import { RowProperty } from "../../components/properties/RowProperty";
import { Pagination } from "../../components/properties/Pagination";
const properties: TProperty[] = [
  {
    id: "1",
    title: "Apartamento en Laureles",
    status: "Publish",
    views: 302,
    updatedAt: "Ayer",
  },
  {
    id: "2",
    title: "Casa en Envigado",
    status: "Pending",
    views: 89,
    updatedAt: "Hace 3 horas",
  },
  {
    id: "3",
    title: "Lote en Rionegro",
    status: "Draft",
    views: 0,
    updatedAt: "Guardado hace 10 min",
  },
];

export const AllPropertiesPage = () => {
  return (
    <DashboardLayout>
      <header className="flex flex-wrap justify-between items-center gap-4 mb-6">
        <div className="flex flex-col">
          <h1 className="text-gray-900 text-3xl font-black leading-tight">
            Mis propiedades
          </h1>
          <p className="text-gray-500 text-base font-normal leading-normal mt-1">
            Gestiona todas tus propiedades en un solo lugar.
          </p>
        </div>
        <button className="flex items-center justify-center gap-2 min-w-[84px] cursor-pointer overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-colors">
          <span className="material-symbols-outlined">add</span>
          <span className="truncate">Añadir Nueva Propiedad</span>
        </button>
      </header>

      <div className="flex flex-wrap items-center gap-4 mb-6">
        <div className="flex grow">
          <label className="flex flex-col min-w-40 h-11 w-full max-w-md">
            <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
              <div className="text-gray-400 flex bg-white items-center justify-center pl-3.5 rounded-l-lg border-gray-300 border border-r-0">
                <span className="material-symbols-outlined">search</span>
              </div>
              <input
                className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-lg text-gray-900 focus:outline-0 focus:ring-2 focus:ring-primary shadow-sm border border-gray-300 bg-white h-full placeholder:text-gray-400 px-4 pl-2 text-sm font-normal leading-normal border-l-0"
                placeholder="Buscar por título de propiedad..."
              />
            </div>
          </label>
        </div>

        <div className="flex gap-2 flex-wrap">
          <OptionsProperties id="all" p="Todos" />
          <OptionsProperties id="published" p="Publicado" />
          <OptionsProperties id="draft" p="Borrador" />
          <OptionsProperties id="pending" p="Pendiente" />
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="inline-block min-w-full align-middle">
          <div className="overflow-hidden rounded-lg border border-gray-200">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <Th>Título</Th>
                  <Th>Estado</Th>
                  <Th>Vistas</Th>
                  <Th>Última Actualización</Th>
                  <Th>Acciones</Th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {properties.map((property) => (
                  <RowProperty key={property.id} property={property} />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <Pagination />
    </DashboardLayout>
  );
};
