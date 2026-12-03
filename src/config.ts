// Centralized for an easy future FastAPI connection. This demo performs no network requests.
export const API_CONFIG = {
  baseUrl: import.meta.env.VITE_API_URL || "",
  enabled: false,
};
