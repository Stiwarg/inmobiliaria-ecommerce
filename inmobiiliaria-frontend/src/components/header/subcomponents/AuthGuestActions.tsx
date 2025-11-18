import { Link } from "react-router-dom";
import { IconHamburger } from "../../icons/icons";
import { ROUTES } from "../../../routes/routes";

export const AuthGuestActions = () => {
  return (
    <div className="flex items-center gap-4">
      <div className="hidden sm:flex items-center gap-2">
        <Link
          to={ROUTES.AUTH.LOGIN}
          className="flex h-10 items-center justify-center rounded-lg px-4 text-sm font-bold bg-primary text-white hover:bg-primary/90 transition-colors cursor-pointer"
        >
          <span>Sign in</span>
        </Link>
        <Link
          to={ROUTES.AUTH.REGISTER}
          className="flex h-10 items-center justify-center rounded-lg px-4 text-sm font-bold bg-gray-300 hover:bg-surface-light/80 transition-colors cursor-pointer"
        >
          <span className="text-black">Register</span>
        </Link>
      </div>
      <button className="md:hidden p-2 rounded-lg bg-surface-light dark:bg-surface-dark cursor-pointer">
        <IconHamburger />
      </button>
    </div>
  );
};
