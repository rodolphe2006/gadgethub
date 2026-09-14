import { useState } from "react";
import { NotifContext } from "./NotificationContext";

export default function NotificationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [message, setMessage] = useState<string | null>(null);
  const [status, setStatus] = useState<"success" | "error" | null>(null);
  const [display, setDisplay] = useState(false);

  return (
    <NotifContext.Provider
      value={{
        message,
        setMessage,
        status,
        setStatus,
        display,
        setDisplay,
      }}
    >
      {children}
    </NotifContext.Provider>
  );
}
