import type { IUser } from "../../../types/auth.types";
import { STRAPI_URL } from "../../../utils/consts";
import { IconButtonHeader } from "../../ui/IconButton";
import { UserMenu } from "./UserMenu";

interface AuthUserActionsProps {
  user: IUser | null;
  onLogout: () => void;
}

export const AuthUserActions = ({ user, onLogout }: AuthUserActionsProps) => {
  return (
    <div className="flex items-center gap-4">
      <IconButtonHeader
        icon={<span className="material-symbols-outlined">favorite</span>}
        aria-label="favorite"
      />
      <IconButtonHeader
        icon={<span className="material-symbols-outlined">notifications</span>}
        aria-label="notifications"
      />

      <UserMenu
        userImage={
          user?.image_strapi?.url
            ? STRAPI_URL + user.image_strapi.url
            : user?.image_url || "/default-user.jpg"
        }
        onLogout={onLogout}
      />
    </div>
  );
};
