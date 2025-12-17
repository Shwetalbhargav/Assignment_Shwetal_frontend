import { io, type Socket } from "socket.io-client";

let socket: Socket | null = null;

export function getSocket() {
  if (socket) return socket;

  const url = import.meta.env.VITE_SOCKET_URL; // same as backend socket origin
  socket = io(url, {
    withCredentials: true, // important if you auth with HttpOnly cookies
    transports: ["websocket"],
  });

  return socket;
}

export function disconnectSocket() {
  socket?.disconnect();
  socket = null;
}
