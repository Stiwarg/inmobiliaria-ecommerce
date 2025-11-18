import { Sidebar } from "../sidebar/Sidebar";
interface IDashboardLayoutProps {
  title?: string;
  children: React.ReactNode;
}
export const DashboardLayout = ({ title, children }: IDashboardLayoutProps) => {
  return (
    <div className="flex flex-1 relative min-h-screen">
      <Sidebar />
      <main className="flex-grow transition-all container mx-auto px-4 lg:ml-0 p-4 lg:p-8">
        <div className="max-w-5xl mx-auto">
          {title && (
            <h1 className="text-3xl font-bold text-gray-900 mb-8">{title}</h1>
          )}
          {children}
        </div>
      </main>
    </div>
  );
};
