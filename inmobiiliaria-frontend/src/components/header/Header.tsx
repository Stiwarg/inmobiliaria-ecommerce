import React from "react";
import { AuthGuestActions } from "./subcomponents/AuthGuestActions";
import { AuthUserActions } from "./subcomponents/AuthUserActions";
import { Navbar } from "./subcomponents/Navbar";
import { Logo } from "../icons/icons";
import { useAuth } from "../../context";
import { useSidebar } from "../../hooks/useSidebar";
export const Header = () => {
  const { user, token, logout } = useAuth();
  const { toggleMobileMenu } = useSidebar();

  const isAuthenticated = Boolean(user && token);

  return (
    <header className="sticky top-0 z-50 w-full bg-background-light/80 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-17 items-center justify-between">
          <div className="flex items-center gap-72">
            <div className="flex items-center gap-2 text-primary">
              {/* Botón menú móvil */}
              <button
                className="p-2 lg:hidden rounded-full text-gray-600 hover:bg-primary/20 hover:text-primary transition-colors"
                onClick={toggleMobileMenu}
              >
                <span className="material-symbols-outlined">menu</span>
              </button>
              <Logo />
              <h2 className="text-2xl font-bold">Urban Nest</h2>
            </div>
            {/* Navbar */}
            <Navbar />
          </div>
          {isAuthenticated ? (
            <AuthUserActions user={user} onLogout={logout} />
          ) : (
            <AuthGuestActions />
          )}
        </div>
      </div>
    </header>
  );
};
