import { createContext, type SetStateAction } from "react";

export type MessageType = {
  h1: string;
  p: string;
};

// Info is used for guidance, such as redirecting a visitor to login.
export type NotificationStatus = "success" | "error" | "info" | null;

export interface NotifType {
  message: MessageType;
  setMessage: React.Dispatch<SetStateAction<MessageType>>;
  status: NotificationStatus;
  setStatus: React.Dispatch<SetStateAction<NotificationStatus>>;
  display: boolean;
  setDisplay: React.Dispatch<SetStateAction<boolean>>;
}

export const NotifContext = createContext<NotifType | null>(null);
