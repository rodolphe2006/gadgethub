import { createContext } from "react";
import type { UserType } from "../../types/userType";
interface AuthContextType {
  user: UserType | null;
  loading: boolean | null;
}

export const AuthContext = createContext<AuthContextType | null>(null);
