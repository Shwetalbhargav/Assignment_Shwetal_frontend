import axios, { AxiosError } from "axios";

const baseURL = import.meta.env.VITE_API_URL as string;

export const http = axios.create({
  baseURL,
  withCredentials: true, // ✅ send HttpOnly cookies
  headers: { "Content-Type": "application/json" },
});

// ---- Refresh handling (single-flight) ----
let isRefreshing = false;
let refreshQueue: Array<(ok: boolean) => void> = [];

function resolveQueue(ok: boolean) {
  refreshQueue.forEach((cb) => cb(ok));
  refreshQueue = [];
}

http.interceptors.response.use(
  (res) => res,
  async (err: AxiosError) => {
    const status = err.response?.status;
    const original = err.config as any;

    // If unauthorized, try refresh once
    if (status === 401 && !original?._retry) {
      original._retry = true;

      // If a refresh is already running, wait for it
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          refreshQueue.push((ok) => {
            if (!ok) return reject(err);
            resolve(http(original));
          });
        });
      }

      isRefreshing = true;

      try {
        // ✅ backend should set new access cookie
        await http.post("/auth/refresh");
        resolveQueue(true);
        return http(original);
      } catch (e) {
        resolveQueue(false);
        return Promise.reject(e);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(err);
  }
);
