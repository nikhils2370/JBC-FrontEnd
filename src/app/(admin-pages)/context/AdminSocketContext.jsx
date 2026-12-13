
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { io } from "socket.io-client";
import { useAuth } from "@/app/(admin-pages)/context/AuthContext";

const AdminSocketContext = createContext(null);

export function AdminSocketProvider({ children }) {
  const { user, token, loading, isAdmin } = useAuth();

  const [socket, setSocket] = useState(null);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    if (loading || !user || !token || !isAdmin) {
      setConnected(false);
      setSocket(null);
      return;
    }

    const newSocket = io(process.env.NEXT_PUBLIC_SOCKET_URL, {
      autoConnect: false,
      withCredentials: true,
      transports: ["websocket", "polling"],
      auth: {
        token,
      },
    });

    const handleConnect = () => {
      console.log("Admin Socket Connected:", newSocket.id);
      setConnected(true);
    };

    const handleDisconnect = () => {
      setConnected(false);
    };

    const handleConnectError = (error) => {
      console.error("Socket Connection Error:", error.message);
      setConnected(false);
    };

    newSocket.on("connect", handleConnect);
    newSocket.on("disconnect", handleDisconnect);
    newSocket.on("connect_error", handleConnectError);

    newSocket.connect();
    setSocket(newSocket);

    return () => {
      newSocket.off("connect", handleConnect);
      newSocket.off("disconnect", handleDisconnect);
      newSocket.off("connect_error", handleConnectError);

      newSocket.disconnect();

      setSocket(null);
      setConnected(false);
    };
  }, [user, token, loading, isAdmin]);

  return (
    <AdminSocketContext.Provider value={{ socket, connected }}>
      {children}
    </AdminSocketContext.Provider>
  );
}

export function useAdminSocket() {
  return useContext(AdminSocketContext);
}
