import { useContext } from "react";
import { NotifContext } from "../contexts/Notif/NotificationContext";

export default function useNotification() {
  const context = useContext(NotifContext);

  if (!context) {
    throw new Error("useNotification must be used inside NotificationProvider");
  }

  return context;
}
