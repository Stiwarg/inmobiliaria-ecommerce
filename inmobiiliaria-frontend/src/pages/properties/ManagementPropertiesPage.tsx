import { DashboardLayout } from "../../components/layouts/DashboardLayout";
import { FiltersGestions } from "../../components/properties/FiltersGestions";
import {
  RowPropertyManagement,
  type TPropertyManagement,
} from "../../components/properties/RowPropertyManagement";
import { InputCheckbox } from "../../components/ui/InputCheckbox";
import { TableCellManagenement } from "../../components/ui/Th";

const propertiesUsers: TPropertyManagement[] = [
  {
    id: "1",
    title: "Apartamento de lujo en el centro",
    user: "Juan Pérez",
    status: "Approved",
    updatedAt: "2024-10-26",
  },
  {
    id: "2",
    title: "Casa con jardín y piscina",
    user: "María Gómez",
    status: "Pending",
    updatedAt: "2024-10-25",
  },
  {
    id: "3",
    title: "Terreno edificable con vistas",
    user: "Carlos Ruiz",
    status: "Reject",
    updatedAt: "2024-10-24",
  },
  {
    id: "4",
    title: "Oficina moderna en distrito financiero",
    user: "Ana Torres",
    status: "Reject",
    updatedAt: "2024-10-23",
  },
  {
    id: "5",
    title: "Piso reformado cerca del parque",
    user: "Luis Fernández",
    status: "Approved",
    updatedAt: "2024-10-22",
  },
];

export const ManagementPropertiesPage = () => {
  return (
    <DashboardLayout>
      <div className="flex flex-wrap justify-between gap-4 py-8">
        <div className="flex min-w-72 flex-col gap-2">
          <p className="text-black text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">
            Gestión de Propiedades
          </p>
          <p className="text-gray-600 text-base font-normal leading-normal">
            Visualiza, filtra y modera todas las propiedades publicadas por los
            usuarios.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-4 border border-gray-200 rounded-xl p-4 sm:p-6 mb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <FiltersGestions paragraph="Filtrar por Usuario" />
          <FiltersGestions paragraph="Estado: Pendiente" />
          <FiltersGestions paragraph="Tipo: Todos" />
          <FiltersGestions paragraph="Ubicación" />
        </div>

        <div className="flex flex-1 gap-3 flex-wrap justify-start">
          <button className="bg-primary hover:bg-primary/90 flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 text-white text-sm font-bold leading-normal tracking-[0.015em]">
            <span className="truncate">Aplicar Filtros</span>
          </button>
          <button className="bg-gray-200 hover:bg-gray-100  flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 text-black text-sm font-bold leading-normal tracking-[0.015em]">
            <span className="truncate">Limpiar</span>
          </button>
        </div>
      </div>

      <div className="w-full @container">
        <div className="flex overflow-hidden rounded-xl border border-gray-200 bg-transparent">
          <div className="overflow-x-auto w-full">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <TableCellManagenement as="th" className="w-14">
                    <InputCheckbox />
                  </TableCellManagenement>
                  <TableCellManagenement as="th" className="w-[300px]">
                    Título de la propiedad
                  </TableCellManagenement>
                  <TableCellManagenement as="th" className="w-[180px]">
                    Usuario
                  </TableCellManagenement>

                  <TableCellManagenement as="th" className="w-40">
                    Estado
                  </TableCellManagenement>

                  <TableCellManagenement as="th" className="w-48">
                    Fecha de Publicación
                  </TableCellManagenement>

                  <TableCellManagenement as="th" className="w-48">
                    Acciones
                  </TableCellManagenement>
                </tr>
              </thead>
              <tbody>
                {propertiesUsers.map((propertyUser) => (
                  <RowPropertyManagement
                    key={propertyUser.id}
                    propertyUser={propertyUser}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between py-4">
        <p className="text-sm text-gray-600">Mostrando 1-5 de 25 resultados</p>
        <div className="flex items-center gap-2">
          <button className="flex items-center justify-center h-9 w-9 rounded-lg border border-gray-300 text-black hover:bg-gray-200 disabled:opacity-50">
            <span className="material-symbols-outlined text-xl">
              chevron_left
            </span>
          </button>
          <button className="flex items-center justify-center h-9 w-9 rounded-lg border border-gray-300 text-black bg-gray-200">
            1
          </button>
          <button className="flex items-center justify-center h-9 w-9 rounded-lg border border-gray-300 text-black hover:bg-gray-200">
            2
          </button>
          <button className="flex items-center justify-center h-9 w-9 rounded-lg border border-gray-300 text-black hover:bg-gray-200">
            3
          </button>
          <span className="text-gray-500">...</span>
          <button className="flex items-center justify-center h-9 w-9 rounded-lg border border-gray-300 text-black hover:bg-gray-200">
            5
          </button>
          <button className="flex items-center justify-center h-9 w-9 rounded-lg border border-gray-300 text-black hover:bg-gray-200 disabled:opacity-50">
            <span className="material-symbols-outlined text-xl">
              chevron_right
            </span>
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
};
