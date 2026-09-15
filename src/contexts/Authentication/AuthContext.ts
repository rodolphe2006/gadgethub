import type { User } from "firebase/auth";
import { createContext } from "react";
interface AuthContextType {
  user: User | null;
  loading: boolean | null;
}

export const AuthContext = createContext<AuthContextType | null>(null);
