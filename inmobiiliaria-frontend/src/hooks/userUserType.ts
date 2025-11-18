import { useEffect, useState } from "react";

/**
 * Hook para gestionar el tipo de usuario (buyer o realtor).
 * @returns { userType: string | null, handleUserTypeChange: ( value: string ) => void }
 */

export const useUserType = () => {
  const [userType, setUserType] = useState<string | null>(null);

  const handleUserTypeChange = (value: string) => {
    setUserType(value);
  };

  useEffect(() => {
    if (userType) {
      console.log("UserType actualizado:", userType);
    }
  }, [userType]);

  return { userType, handleUserTypeChange };
};
