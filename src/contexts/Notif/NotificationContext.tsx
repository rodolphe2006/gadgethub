import { createContext, type SetStateAction } from "react";

export interface NotifType {
  message: string | null;
  setMessage: React.Dispatch<SetStateAction<string | null>>;
  status: "success" | "error" | null;
  setStatus: React.Dispatch<SetStateAction<"success" | "error" | null>>;
  display: boolean;
  setDisplay: React.Dispatch<SetStateAction<boolean>>;
}

export const NotifContext = createContext<NotifType | null>(null);
