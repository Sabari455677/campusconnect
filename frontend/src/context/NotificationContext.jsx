import { createContext, useContext, useEffect, useState } from "react";
import { io } from "socket.io-client";
import api, { API_URL } from "../services/api";
import { useAuth } from "./AuthContext";

const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    if (!user) {
      setNotifications([]);
      return;
    }

    api
      .get("/notifications")
      .then((res) => setNotifications(res.data))
      .catch(() => {});

    const socket = io(API_URL.replace("/api", ""), { transports: ["websocket"] });
    socket.emit("identify", user._id);
    socket.on("notification", (n) => {
      setNotifications((prev) => [n, ...prev]);
    });

    return () => socket.disconnect();
  }, [user]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = async () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    try {
      await api.put("/notifications/read-all");
    } catch {
      /* best-effort */
    }
  };

  return (
    <NotificationContext.Provider value={{ notifications, unreadCount, markAllRead }}>
      {children}
    </NotificationContext.Provider>
  );
}

export const useNotifications = () => useContext(NotificationContext);
