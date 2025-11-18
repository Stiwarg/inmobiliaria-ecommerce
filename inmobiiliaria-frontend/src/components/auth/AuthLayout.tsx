import type { ReactNode } from "react";
import { Footer } from "./Footer";

interface AuthLayoutProps {
  title: string;
  subtitle: ReactNode;
  children: ReactNode;
}

export const AuthLayout = ({ title, subtitle, children }: AuthLayoutProps) => {
  return (
    <>
      <main className="flex grow items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md space-y-8">
          <div>
            <h2 className="mt-6 text-center text-3xl font-extrabold font-family-body">
              {title}
            </h2>
            <p className="mt-2 text-center text-sm text-muted-light">
              {subtitle}
            </p>
          </div>
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
};
