import { useEffect } from "react";
import useNotification from "../../hooks/useNotification.ts";
import "./notification.css";

function Notification() {
  const { message, status, display, setDisplay } = useNotification();

  useEffect(() => {
    if (!display) {
      return;
    }

    const timeout = setTimeout(() => {
      setDisplay(false);
    }, 7000);

    return () => clearTimeout(timeout);
  }, [display, setDisplay]);

  if (!display || !message) {
    return null;
  }

  return (
    <div
      className={`notification ${status ?? "success"}`}
      role="status"
      aria-live="polite"
      onClick={() => setDisplay(false)}
    >
      <span>{message} papapapapap</span>
    </div>
  );
}

export default Notification;
