import { useEffect, useState } from "react";
import useNotification from "../../hooks/useNotification.ts";
import "./notification.css";
import { MdError } from "react-icons/md";
import { MdInfoOutline } from "react-icons/md";
import { FaCircleCheck } from "react-icons/fa6";

function Notification() {
  const { message, status, display, setDisplay } = useNotification();
  const [isVisible, setIsVisible] = useState(display);

  useEffect(() => {
    if (!display) {
      setIsVisible(false);
      return;
    }

    setIsVisible(true);

    const timeout = setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => setDisplay(false), 300);
    }, 3000);

    return () => clearTimeout(timeout);
  }, [display, setDisplay]);

  if ((!display && !isVisible) || !message) {
    return null;
  }

  // Choose the visual treatment and icon from the notification status.
  return (
    <div
      className={`notification ${
        status === "success" ? "success" : status === "info" ? "info" : "error"
      } ${isVisible ? "visible" : "hidden"}`}
      role="status"
      aria-live="polite"
      onClick={() => {
        setIsVisible(false);
        setTimeout(() => setDisplay(false), 300);
      }}
    >
      {status === "error" ? (
        <MdError className="notif-icon" />
      ) : status === "info" ? (
        <MdInfoOutline className="notif-icon" />
      ) : (
        <FaCircleCheck className="notif-icon" />
      )}

      <div className="notif-container">
        <h1>{message.h1}</h1>
        <p>{message.p}</p>
      </div>
    </div>
  );
}

export default Notification;
