import { useState } from "react";
import { NotifContext } from "./NotificationContext";
import type { MessageType, NotificationStatus } from "./NotificationContext";

export default function NotificationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [message, setMessage] = useState<MessageType>({
    h1: "Test",
    p: "This is a test",
  });
  const [status, setStatus] = useState<NotificationStatus>("error");
  const [display, setDisplay] = useState(true);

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
