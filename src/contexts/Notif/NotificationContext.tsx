import { createContext, type SetStateAction } from "react";

export type MessageType = {
  h1: string;
  p: string;
};

export interface NotifType {
  message: MessageType;
  setMessage: React.Dispatch<SetStateAction<MessageType>>;
  status: "success" | "error" | null;
  setStatus: React.Dispatch<SetStateAction<"success" | "error" | null>>;
  display: boolean;
  setDisplay: React.Dispatch<SetStateAction<boolean>>;
}

export const NotifContext = createContext<NotifType | null>(null);
